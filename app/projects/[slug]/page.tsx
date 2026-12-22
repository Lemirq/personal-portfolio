import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { allProjects, getProject } from "@/content/projects";
import { ProjectGalleryCarousel } from "@/components/ProjectGalleryCarousel";
import { TrackedProjectLink } from "@/components/TrackedProjectLink";
import { pageMetadata } from "@/lib/seo";
import styles from "./ProjectDetail.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

function RichText({ value }: { value: ReactNode }) {
  return (
    <div className={styles.richText}>
      {value}
    </div>
  );
}

export function generateStaticParams() {
  return allProjects.flatMap(({ slug }) => (slug ? [{ slug }] : []));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} — Vihaan Sharma`,
    description:
      project.description ?? `${project.title}, a project by Vihaan Sharma.`,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <div className={styles.navLinks}>
          <Link href="/projects" aria-current="page">Projects</Link>
          <Link href="/">Home</Link>
          <a href="mailto:sharmavihaan190@gmail.com">Contact</a>
        </div>
        <Link className={styles.brandLogo} href="/" aria-label="Vihaan Sharma — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/logo-white.svg" alt="" />
        </Link>
      </nav>

      <article className={styles.article}>
        <header className={styles.hero}>
          <Link className={styles.backLink} href="/projects">
            <span aria-hidden="true">←</span> All projects
          </Link>
          <p className={styles.eyebrow}>Selected project</p>
          <h1>{project.title}</h1>
          {(project.headline || project.description) && (
            <p className={styles.lead}>
              {project.headline || project.description}
            </p>
          )}

          {(project.tech?.length || project.url) && (
            <div className={styles.meta}>
              <div className={styles.techList} aria-label="Technologies used">
                {project.tech?.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              {project.url && (
                <TrackedProjectLink
                  className={styles.siteLink}
                  url={project.url}
                  projectTitle={project.title}
                />
              )}
            </div>
          )}
        </header>

        {project.gallery && project.gallery.length > 0 && (
          <section className={styles.gallery} aria-label={`${project.title} gallery`}>
            <ProjectGalleryCarousel
              gallery={project.gallery}
              projectTitle={project.title}
            />
          </section>
        )}

        <div className={styles.details}>
          {project.overview && (
            <section className={styles.section}>
              <h2>Overview</h2>
              <RichText value={project.overview} />
            </section>
          )}

          {project.problemStatement && (
            <section className={styles.section}>
              <h2>The problem</h2>
              <RichText value={project.problemStatement} />
            </section>
          )}

          {project.solution && (
            <section className={styles.section}>
              <h2>The solution</h2>
              <RichText value={project.solution} />
            </section>
          )}

          {project.features && project.features.length > 0 && (
            <section className={styles.section}>
              <h2>Key features</h2>
              <div className={styles.entries}>
                {project.features.map((feature, index) => (
                  <article className={styles.entry} key={`${feature.title}-${index}`}>
                    <span className={styles.entryIndex} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{feature.title}</h3>
                      {feature.description && <RichText value={feature.description} />}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {project.results && project.results.length > 0 && (
            <section className={styles.section}>
              <h2>Results &amp; impact</h2>
              <div className={styles.entries}>
                {project.results.map((result, index) => (
                  <article className={styles.entry} key={`${result.title}-${index}`}>
                    <span className={styles.entryIndex} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{result.title}</h3>
                      {result.description && <RichText value={result.description} />}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        <footer className={styles.footer}>
          <Link href="/projects"><span aria-hidden="true">←</span> Back to all projects</Link>
        </footer>
      </article>
    </main>
  );
}
