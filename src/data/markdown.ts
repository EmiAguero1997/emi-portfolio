import { experience, profile, projects, siteUrl } from "./profile";
import { stack } from "./stack";

const links = [
  `Website: ${siteUrl}`,
  ...(profile.email ? [`Email: ${profile.email}`] : []),
  `LinkedIn: ${profile.linkedin}`,
  `CV: ${siteUrl}${profile.cv}`,
];

/** Plain-text profile, served at /llms.txt and copied by the "Copy for AI" button. */
export const profileMarkdown = `# ${profile.name}

> ${profile.headline}

${profile.about.join("\n\n")}

## Experience

${experience.map((job) => `- ${job.role}, ${job.company} (${job.dates})`).join("\n")}

## Projects

${projects.map((p) => `- ${p.demo ? `[${p.name}](${p.demo})` : p.name}: ${p.description}`).join("\n")}

## Stack

${stack.map((item) => item.name).join(", ")}

## Links

${links.map((link) => `- ${link}`).join("\n")}
`;
