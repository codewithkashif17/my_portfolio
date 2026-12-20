import { useCallback, useEffect, useRef, useState } from "react";

import {
  getGitHubProfile,
  getRepositories,
  getCommitActivity,
} from "../features/home/services/githubService";

const CACHE_KEY = "portfolio-github-dashboard-cache";
const RATE_LIMIT_KEY = "portfolio-github-dashboard-retry-at";
const CACHE_TTL_MS = 30 * 60_000;
const POLL_INTERVAL_MS = CACHE_TTL_MS;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getWeekStart() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // Monday
  return start;
}

function getWeeklyActivity(commits = [], weekStart) {
  const counts = DAYS.map((day) => ({ day, count: 0 }));
  const now = new Date();

  commits.forEach((commit) => {
    const date = new Date(commit.date);
    if (Number.isNaN(date) || date < weekStart || date > now) return;
    counts[(date.getDay() + 6) % 7].count += 1;
  });

  return counts;
}

const INITIAL = {
  stats: { repositories: 0, commits: 0, technologies: 0 },
  dailyActivity: [],
  technologies: [],
  profile: null,
};

function readDashboardCache() {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;

    const cache = JSON.parse(raw);
    const updatedAt = Date.parse(cache.updatedAt);
    if (
      !cache.data?.profile ||
      !Number.isFinite(updatedAt) ||
      !Array.isArray(cache.data.dailyActivity)
    ) {
      return null;
    }

    return { data: cache.data, updatedAt };
  } catch (error) {
    console.warn("Unable to read cached GitHub dashboard data.", error);
    return null;
  }
}

function writeDashboardCache(data, updatedAt) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ data, updatedAt: updatedAt.toISOString() }),
    );
  } catch (error) {
    console.warn("Unable to cache GitHub dashboard data.", error);
  }
}

function readRateLimitUntil() {
  try {
    const retryAt = Number(window.localStorage.getItem(RATE_LIMIT_KEY));
    return Number.isFinite(retryAt) && retryAt > 0 ? retryAt : null;
  } catch (error) {
    console.warn("Unable to read GitHub API retry time.", error);
    return null;
  }
}

function writeRateLimitUntil(retryAt) {
  try {
    window.localStorage.setItem(RATE_LIMIT_KEY, String(retryAt));
  } catch (error) {
    console.warn("Unable to save GitHub API retry time.", error);
  }
}

function clearRateLimitUntil() {
  try {
    window.localStorage.removeItem(RATE_LIMIT_KEY);
  } catch (error) {
    console.warn("Unable to clear GitHub API retry time.", error);
  }
}

export default function useGitHubDashboard() {
  const [initialCache] = useState(readDashboardCache);
  const [data, setData] = useState(() => initialCache?.data ?? INITIAL);
  const [loading, setLoading] = useState(() => !initialCache);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(() =>
    initialCache ? new Date(initialCache.updatedAt) : null,
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  const mounted = useRef(true);
  const inFlight = useRef(false);
  const hasData = useRef(Boolean(initialCache));

  const load = useCallback(async ({ silent = false } = {}) => {
    if (inFlight.current) return;
    inFlight.current = true;

    try {
      const cached = readDashboardCache();
      if (cached) {
        hasData.current = true;
        setData(cached.data);
        setLastUpdated(new Date(cached.updatedAt));

        if (Date.now() - cached.updatedAt < CACHE_TTL_MS) {
          setError("");
          setLoading(false);
          setIsRefreshing(false);
          return;
        }
      }

      const retryAt = readRateLimitUntil();
      if (retryAt && retryAt > Date.now()) {
        const retryTime = new Date(retryAt).toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        });
        setError(
          `GitHub API rate limit reached. ${
            hasData.current ? "Showing saved data. " : ""
          }Try again after ${retryTime}.`,
        );
        setLoading(false);
        setIsRefreshing(false);
        return;
      }
      if (retryAt) clearRateLimitUntil();

      if (silent) setIsRefreshing(true);
      else setLoading(true);

      const weekStart = getWeekStart();

      const [profile, repositories] = await Promise.all([
        getGitHubProfile(),
        getRepositories(),
      ]);

      const commits = await getCommitActivity(
        repositories,
        weekStart.toISOString(),
      );

      if (!mounted.current) return;

      const technologies = [
        ...new Set(repositories.map((r) => r.language).filter(Boolean)),
      ];

      const nextData = {
        profile,
        stats: {
          repositories: profile.publicRepos,
          commits: commits.length, // commits this week
          technologies: technologies.length,
        },
        dailyActivity: getWeeklyActivity(commits, weekStart),
        technologies,
      };
      const updatedAt = new Date();

      setData(nextData);
      hasData.current = true;
      writeDashboardCache(nextData, updatedAt);
      clearRateLimitUntil();
      setError("");
      setLastUpdated(updatedAt);
    } catch (err) {
      if (mounted.current) {
        if (err.code === "GITHUB_RATE_LIMITED" && err.retryAt) {
          writeRateLimitUntil(err.retryAt);
        }

        const retryAt = err.retryAt ?? readRateLimitUntil();
        const retryMessage = retryAt
          ? ` Try again after ${new Date(retryAt).toLocaleTimeString([], {
              hour: "numeric",
              minute: "2-digit",
            })}.`
          : "";
        const savedDataMessage = hasData.current ? " Showing saved data." : "";
        setError(
          `${err.message || "Unable to load GitHub data."}${savedDataMessage}${retryMessage}`,
        );
      }
    } finally {
      inFlight.current = false;
      if (mounted.current) {
        setLoading(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    const initialLoad = window.setTimeout(
      () => load({ silent: Boolean(initialCache) }),
      0,
    );

    const timer = setInterval(() => {
      if (!document.hidden) load({ silent: true });
    }, POLL_INTERVAL_MS);

    const onVisible = () => {
      if (!document.hidden) load({ silent: true });
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);

    return () => {
      mounted.current = false;
      clearTimeout(initialLoad);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [initialCache, load]);

  const refresh = useCallback(() => load({ silent: true }), [load]);

  return { ...data, loading, error, lastUpdated, isRefreshing, refresh };
}