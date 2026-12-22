import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import styles from "./Projects.module.css";

export const metadata: Metadata = {
  title: "Projects — Vihaan Sharma",
  description:
    "Products, experiments, and client work by Vihaan Sharma across AI engineering and software.",
};

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <Link href="/">Home</Link>
        <Link href="/projects" aria-current="page">Projects</Link>
        <a href="mailto:sharmavihaan190@gmail.com">Contact</a>
      </nav>

      <section className={styles.content} aria-labelledby="projects-heading">
        <header className={styles.intro}>
          <h1 id="projects-heading">Blast from the Past</h1>
          <p>
            Products, experiments, and client work across AI engineering,
            developer tools, and software built for real people.
          </p>
        </header>

        <ol className={styles.list}>
          {projects.map((project, index) => {
            const href = project.slug
              ? `/projects/${project.slug}`
              : project.url || "#";
            const isExternal = !project.slug && Boolean(project.url);

            return (
              <li key={project.title}>
                <Link
                  className={styles.project}
                  href={href}
                  {...(isExternal
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className={styles.projectCopy}>
                    <span className={styles.title}>{project.title}</span>
                    <span className={styles.description}>
                      {project.headline || project.description}
                    </span>
                  </span>
                  <span className={styles.index} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
