import axios from "axios";

const GITHUB_API = "https://api.github.com";
const GITHUB_USERNAME = "codewithkashif17";

const githubClient = axios.create({
  baseURL: GITHUB_API,
  headers: { Accept: "application/vnd.github+json" },
  timeout: 10000,
});

/**
 * GET with ETag support. If nothing changed GitHub answers 304, which does
 * NOT count against the unauthenticated rate limit (60 req/hour).
 */
const etags = new Map();
const bodies = new Map();

async function cachedGet(url, params) {
  const key = `${url}?${JSON.stringify(params ?? {})}`;
  const headers = {};
  if (etags.has(key)) headers["If-None-Match"] = etags.get(key);

  const res = await githubClient.get(url, {
    params,
    headers,
    validateStatus: (s) => (s >= 200 && s < 300) || s === 304,
  });

  if (res.status === 304 && bodies.has(key)) return bodies.get(key);

  if (res.headers?.etag) etags.set(key, res.headers.etag);
  bodies.set(key, res.data);
  return res.data;
}

function getResponseHeader(headers, name) {
  return headers?.get?.(name) ?? headers?.[name.toLowerCase()];
}

function isRateLimitResponse(response) {
  const message = response?.data?.message ?? "";
  const remaining = getResponseHeader(response?.headers, "x-ratelimit-remaining");
  const retryAfter = getResponseHeader(response?.headers, "retry-after");

  return (
    response?.status === 429 ||
    (response?.status === 403 &&
      (/rate limit/i.test(message) || remaining === "0" || retryAfter !== undefined))
  );
}

function toError(error, fallback) {
  const response = error.response;
  const headers = response?.headers;
  const getHeader = (name) =>
    getResponseHeader(headers, name);
  const message = response?.data?.message ?? "";
  const rateLimited = isRateLimitResponse(response);

  const retryAfter = getHeader("retry-after");
  const retryAfterSeconds = Number(retryAfter);
  const retryAfterDate = Date.parse(retryAfter);
  const resetSeconds = Number(getHeader("x-ratelimit-reset"));
  const retryAt = rateLimited
    ? Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0
      ? Date.now() + retryAfterSeconds * 1000
      : Number.isFinite(retryAfterDate)
        ? retryAfterDate
        : Number.isFinite(resetSeconds) && resetSeconds > 0
          ? resetSeconds * 1000
          : Date.now() + 15 * 60 * 1000
    : null;

  const result = new Error(
    rateLimited
      ? "GitHub API rate limit reached."
      : message || fallback,
  );
  result.code = rateLimited ? "GITHUB_RATE_LIMITED" : "GITHUB_API_ERROR";
  result.retryAt = retryAt;
  return result;
}

export async function getRepositories() {
  try {
    const data = await cachedGet(`/users/${GITHUB_USERNAME}/repos`, {
      sort: "updated",
      per_page: 100,
      type: "owner",
    });

    return data.map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      updatedAt: repo.updated_at,
      pushedAt: repo.pushed_at,
      isPrivate: repo.private,
    }));
  } catch (error) {
    throw toError(error, "Unable to load GitHub repositories.");
  }
}

export async function getRecentActivity() {
  try {
    const data = await cachedGet(`/users/${GITHUB_USERNAME}/events/public`, {
      per_page: 100,
    });

    return data.map((event) => ({
      id: event.id,
      type: event.type,
      repo: event.repo?.name ?? "",
      createdAt: event.created_at,
      payload: event.payload,
    }));
  } catch (error) {
    throw toError(error, "Unable to load recent GitHub activity.");
  }
}

export async function getGitHubProfile() {
  try {
    const data = await cachedGet(`/users/${GITHUB_USERNAME}`);

    return {
      username: data.login,
      name: data.name,
      avatar: data.avatar_url,
      profileUrl: data.html_url,
      publicRepos: data.public_repos,
      followers: data.followers,
      following: data.following,
    };
  } catch (error) {
    throw toError(error, "Unable to load GitHub profile.");
  }
}

/**
 * Real commits since `sinceISO`, read straight from each repo's commit list.
 * (The Events API no longer includes commit data in PushEvent payloads.)
 * Individual non-rate-limit failures (empty repo, 409, etc.) are skipped.
 */
export async function getCommitActivity(repositories, sinceISO) {
  const active = repositories
    .filter((repo) => repo.pushedAt && repo.pushedAt >= sinceISO)
    .sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt))
    .slice(0, 3);

  const results = await Promise.allSettled(
    active.map((repo) =>
      cachedGet(`/repos/${GITHUB_USERNAME}/${repo.name}/commits`, {
        author: GITHUB_USERNAME,
        since: sinceISO,
        per_page: 30,
      }),
    ),
  );

  const rateLimitFailure = results.find(
    (result) =>
      result.status === "rejected" &&
      isRateLimitResponse(result.reason.response),
  );
  if (rateLimitFailure) {
    throw toError(
      rateLimitFailure.reason,
      "Unable to load GitHub commit activity.",
    );
  }

  const seen = new Set();
  const commits = [];

  results.forEach((result, i) => {
    if (result.status !== "fulfilled" || !Array.isArray(result.value)) return;

    result.value.forEach((item) => {
      if (seen.has(item.sha)) return;
      seen.add(item.sha);

      commits.push({
        sha: item.sha,
        repo: active[i].name,
        message: item.commit?.message?.split("\n")[0] ?? "",
        date: item.commit?.author?.date ?? item.commit?.committer?.date,
      });
    });
  });

  return commits;
}