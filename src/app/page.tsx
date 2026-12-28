import Image from "next/image";
import CopyForAi from "./components/copy-for-ai";
import Icon from "./components/svg-icon";
import Reveal from "./components/reveal";
import Section from "./components/section";
import { profileMarkdown } from "@/data/markdown";
import { education, experience, profile, projects, siteUrl, skills } from "@/data/profile";
import { stack } from "@/data/stack";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.jobTitle,
  url: siteUrl,
  image: `${siteUrl}/profile.png`,
  sameAs: [profile.linkedin],
  knowsAbout: stack.map((item) => item.name),
  alumniOf: { "@type": "EducationalOrganization", name: education.school },
};

function ContactLinks() {
  return (
    <ul className="links">
      {profile.email && (
        <li>
          <a className="link" href={`mailto:${profile.email}`}>
            <Icon name="email" /><span className="link__text">{profile.email}</span>
          </a>
        </li>
      )}
      <li>
        <a className="link" href={profile.linkedin} rel="me noopener">
          <Icon name="linkedin" /><span className="link__text">{profile.linkedin.replace("https://www.", "")}</span>
        </a>
      </li>
    </ul>
  );
}

function DownloadCv() {
  return (
    <a className="button" href={profile.cv} download="Emiliano-Aguero-CV.pdf">
      <Icon name="download" /><span>Download CV</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="hero" aria-labelledby="hero-name">
        <div className="container">
          <Reveal>
            <div className="hero__inner">
              <Image className="avatar" src="/profile.png" alt={profile.name} width={320} height={320} priority />
              <div>
                <p className="eyebrow hero__eyebrow">{profile.eyebrow}</p>
                <h1 className="hero__name" id="hero-name">{profile.name}</h1>
                <p className="hero__title">{profile.headline}</p>
                <ContactLinks />
                <div className="hero__actions">
                  <DownloadCv />
                  <CopyForAi text={profileMarkdown} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section title="About">
        <div className="prose">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Section>

      <Section title="Experience">
        <div className="xp">
          {experience.map((job) => (
            <article className="xp__item" key={job.company}>
              <h3 className="xp__company">{job.company}</h3>
              <div className="xp__roles">
                <div>
                  <div className="role__head">
                    <h4 className="role__title">{job.role}</h4>
                    <p className="role__dates">{job.dates}</p>
                  </div>
                  <ul className="role__bullets">
                    {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <ul className="projects">
          {projects.map((project) => (
            <li key={project.name}>
              <article className="project__card">
                <h3 className="project__name">{project.name}</h3>
                <p className="project__desc">{project.description}</p>
                <ul className="tags">
                  {project.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
                </ul>
                {project.demo && (
                  <p className="project__links">
                    <a className="project__link" href={project.demo} rel="noopener">
                      Demo<Icon name="external" /><span className="visually-hidden"> {project.name}</span>
                    </a>
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Stack">
        <ul className="stack">
          {stack.map((item) => (
            <li className="stack__item" key={item.name}>
              <span className="stack__logo">
                <svg aria-hidden="true" focusable="false" fill="currentColor" viewBox="0 0 24 24"><path d={item.path} /></svg>
              </span>
              <span className="stack__name">{item.name}</span>
            </li>
          ))}
        </ul>
        <dl className="skills">
          {skills.map((skill) => (
            <div className="skills__group" key={skill.group}>
              <dt>{skill.group}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        <div className="edu__head">
          <h3 className="edu__title">{education.title}</h3>
          <p className="edu__dates">{education.dates}</p>
        </div>
        <p className="edu__school">{education.school}</p>
        <p className="edu__detail">{education.place}</p>
      </Section>

      <Section title="Contact">
        <div className="contact">
          <p className="contact__lead">Let&apos;s talk. Reach me on any of these channels.</p>
          {profile.email && <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>}
          <ContactLinks />
          <div className="contact__actions"><DownloadCv /></div>
        </div>
      </Section>
    </>
  );
}
