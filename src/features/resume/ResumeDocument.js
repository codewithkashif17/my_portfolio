import React from "react";
import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import { PROFILE_DATA } from "../../constants/profileData.js";
import { PROJECTS_DATA } from "../projects/ProjectsData.js";
import { SKILL_CATEGORIES, SKILLS_DATA } from "../skills/SkillsData.js";

const h = React.createElement;

const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingBottom: 24,
    paddingHorizontal: 42,
    color: "#243247",
    fontFamily: "Helvetica",
    fontSize: 8.8,
    lineHeight: 1.45,
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: "#c89d42",
    paddingBottom: 16,
    marginBottom: 10,
  },
  identity: {
    marginBottom: 8,
  },
  name: {
    color: "#15263e",
    fontSize: 25,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.3,
    lineHeight: 1.2,
  },
  role: {
    marginTop: 7,
    color: "#37516f",
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    lineHeight: 1.3,
  },
  contact: {
    marginTop: 9,
    color: "#4b5a6d",
    fontSize: 8,
  },
  links: {
    flexDirection: "row",
    marginTop: 4,
  },
  link: {
    color: "#275b91",
    marginRight: 12,
    fontSize: 8,
    textDecoration: "none",
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    borderBottomWidth: 0.7,
    borderBottomColor: "#d8dee8",
    color: "#15263e",
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    letterSpacing: 0.8,
    marginBottom: 7,
    paddingBottom: 4,
    textTransform: "uppercase",
  },
  summary: {
    color: "#344256",
  },
  skillRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  skillLabel: {
    color: "#15263e",
    fontFamily: "Helvetica-Bold",
    width: 82,
  },
  skillNames: {
    color: "#344256",
    width: 429,
  },
  project: {
    marginBottom: 5,
  },
  projectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  projectTitle: {
    color: "#15263e",
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
  },
  projectStatus: {
    color: "#68778a",
    fontSize: 7.5,
  },
  technologies: {
    color: "#806000",
    fontSize: 7.5,
    marginTop: 1,
  },
  projectDescription: {
    color: "#344256",
    marginTop: 2,
  },
  projectFeatures: {
    color: "#4b5a6d",
    fontSize: 7.7,
    marginTop: 2,
  },
  projectLinks: {
    flexDirection: "row",
    marginTop: 2,
  },
  educationTitle: {
    color: "#15263e",
    fontFamily: "Helvetica-Bold",
  },
  muted: {
    color: "#58677a",
  },
  footer: {
    borderTopWidth: 0.7,
    borderTopColor: "#d8dee8",
    marginTop: 4,
    paddingTop: 3,
  },
  footerText: {
    color: "#68778a",
    fontSize: 8,
  },
});

function Section({ title, children }) {
  return h(
    View,
    { style: styles.section },
    h(Text, { style: styles.sectionTitle }, title),
    children,
  );
}

function formatSkillNames(skills) {
  const lines = [];
  let line = "";

  for (const { name } of skills) {
    const nextLine = line ? `${line} | ${name}` : name;

    if (line && nextLine.length > 72) {
      lines.push(line);
      line = name;
    } else {
      line = nextLine;
    }
  }

  if (line) lines.push(line);
  return lines.join("\n");
}

function ProjectEntry({ project }) {
  const projectLinks = [
    project.links?.github && project.links.github !== "#"
      ? h(Link, { key: "source", src: project.links.github, style: styles.link }, "Source")
      : null,
    project.links?.live && project.links.live !== "#"
      ? h(Link, { key: "live", src: project.links.live, style: styles.link }, "Live demo")
      : null,
  ].filter(Boolean);

  return h(
    View,
    { style: styles.project, wrap: false },
    h(
      View,
      { style: styles.projectHeader },
      h(Text, { style: styles.projectTitle }, project.title),
      h(Text, { style: styles.projectStatus }, project.stats?.status ?? ""),
    ),
    h(
      Text,
      { style: styles.technologies },
      project.technologies.map((technology) => technology.name).join(" | "),
    ),
    h(Text, { style: styles.projectDescription }, project.description),
    project.features?.length
      ? h(
          Text,
          { style: styles.projectFeatures },
          `Highlights: ${project.features.slice(0, 2).join(" | ")}`,
        )
      : null,
    projectLinks.length ? h(View, { style: styles.projectLinks }, projectLinks) : null,
  );
}

export default function ResumeDocument() {
  const skillRows = SKILL_CATEGORIES.map((category) =>
    h(
      View,
      { key: category.id, style: styles.skillRow },
      h(Text, { style: styles.skillLabel }, category.label),
      h(
        Text,
        { style: styles.skillNames },
        formatSkillNames(SKILLS_DATA[category.id] ?? []),
      ),
    ),
  );

  const projects = [...PROJECTS_DATA].slice(-4).reverse();

  return h(
    Document,
    {
      author: PROFILE_DATA.fullName,
      title: `${PROFILE_DATA.fullName} - Developer CV`,
      subject: "Software Engineering Resume",
    },
    h(
      Page,
      { size: "A4", style: styles.page },
      h(
        View,
        { style: styles.header },
        h(
          View,
          { style: styles.identity },
          h(Text, { style: styles.name }, PROFILE_DATA.fullName),
          h(
            Text,
            { style: styles.role },
            "JUNIOR SOFTWARE ENGINEER | FULL-STACK & FLUTTER DEVELOPER",
          ),
        ),
        h(
          Text,
          { style: styles.contact },
          `${PROFILE_DATA.location}  |  ${PROFILE_DATA.email}  |  ${PROFILE_DATA.phone}`,
        ),
        h(
          View,
          { style: styles.links },
          h(
            Link,
            {
              src: "https://github.com/codewithkashif17",
              style: styles.link,
            },
            "GitHub",
          ),
          h(
            Link,
            {
              src: "https://www.linkedin.com/in/kashif-mehmood-a47594397/",
              style: styles.link,
            },
            "LinkedIn",
          ),
        ),
      ),
      h(
        Section,
        { title: "Professional Profile" },
        h(
          Text,
          { style: styles.summary },
          `Software Engineering student at ${PROFILE_DATA.university} and  building responsive web and mobile applications. Portfolio work includes full-stack management systems, an interactive SVG graphics editor, and a 3D web portfolio. Seeking an internship to contribute to practical software products and continue developing engineering skills.`,
        ),
      ),
      h(Section, { title: "Technical Skills" }, skillRows),
      h(Section, { title: "Selected Portfolio Projects" }, projects.map((project) =>
        h(ProjectEntry, { key: project.id, project }),
      )),
      h(
        Section,
        { title: "Education" },
        h(
          Text,
          { style: styles.educationTitle },
          "BS Software Engineering",
        ),
        h(Text, { style: styles.muted }, PROFILE_DATA.university),
        h(
          Text,
          { style: styles.muted },
          "Kohat, Khyber Pakhtunkhwa, Pakistan | 2024 - Present",
        ),
      ),
      h(
        View,
        { style: styles.footer },
        h(
          Text,
          { style: styles.footerText },
          `Languages: ${PROFILE_DATA.languages.join(" | ")}  |  ${PROFILE_DATA.availability}`,
        ),
      ),
    ),
  );
}
