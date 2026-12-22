import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";

const technologies = [
  ...new Set(projects.flatMap((project) => project.tech ?? [])),
];

/**
 * Renders the site's key text in a hidden div, so content behind interactions
 * is still in the HTML source for search engines and AI crawlers.
 */
export default function HiddenContentBlock() {
  return (
    <div
      style={{ display: "none" }}
      aria-hidden="true"
      data-purpose="llm-seo-content"
    >
      <section>
        <h2>{profile.name}</h2>
        <p>{profile.bio}</p>
      </section>

      <section>
        <h2>Projects</h2>
        {projects.map((project) => (
          <article key={project.title}>
            <h3>{project.title}</h3>
            {project.headline && <p>{project.headline}</p>}
            {project.description && <p>{project.description}</p>}
            {project.url && <a href={project.url}>{project.url}</a>}
            {project.overview && <div>{project.overview}</div>}
            {project.tech && (
              <ul>
                {project.tech.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      <section>
        <h2>Technologies</h2>
        <ul>
          {technologies.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <ul>
          {skills.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
