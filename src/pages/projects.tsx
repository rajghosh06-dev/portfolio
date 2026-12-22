import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import Button from "@/components/Button";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";
import SectionHeader from "@/components/editorial/SectionHeader";
import Team03ComponentMap from "@/components/editorial/Team03ComponentMap";
import {
  projectTimelineBands,
  projects,
  type Project,
  type ProjectCategory,
  type ProjectTimelineGroup,
} from "@/data/projects";
import { siteConfig } from "@/utils/siteConfig";

type FilterValue = "All" | ProjectCategory;

const filterOptions: FilterValue[] = [
  "All",
  "Software Engineering",
  "AI & Machine Learning",
  "Data & Analytics",
  "Academic Systems",
  "Open Source",
  "Developer Tooling",
];

function ProjectActionLinks({ project }: { project: Project }) {
  const hasAny =
    project.caseStudyAvailable ||
    Boolean(project.repository) ||
    Boolean(project.demo) ||
    Boolean(project.relatedLinks?.length);

  if (!hasAny) {
    return <span className="editorial-project-muted">No public repository</span>;
  }

  return (
    <div className="editorial-project-links">
      {project.caseStudyAvailable ? (
        <Link
          href={`/projects/${project.slug}`}
          className="editorial-inline-link editorial-inline-link--strong"
        >
          View project details
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      ) : null}

      {project.repository ? (
        <a
          href={project.repository}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-inline-link"
        >
          {project.slug === "oss-club-timeline" ? "Fork branch" : "Source repository"}
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      ) : null}

      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-inline-link"
        >
          {project.timelineGroup === "supporting"
            ? "Live index"
            : project.slug === "urban-air-quality-analysis"
              ? "Live site"
              : project.slug === "smart-visualization-agent"
                ? "Demo video"
                : "Live demo"}
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      ) : null}

      {project.relatedLinks?.map((rel) =>
        rel.internal ? (
          <Link key={rel.url} href={rel.url} className="editorial-inline-link">
            {rel.label}
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        ) : (
          <a
            key={rel.url}
            href={rel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-inline-link"
          >
            {rel.label}
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        )
      )}
    </div>
  );
}

function CurrentlyBuildingCard({ project }: { project: Project }) {
  return (
    <article
      id={project.anchorId}
      className="editorial-active-build editorial-anchor-target"
      aria-labelledby={`${project.anchorId}-title`}
    >
      <div className="editorial-active-build__top">
        <div className="editorial-active-build__badges">
          <span className="editorial-status-tag editorial-status-tag--current">
            {project.status}
          </span>
          <span className="editorial-project-classification">{project.classification}</span>
        </div>
        <p className="editorial-project-time">{project.period}</p>
      </div>

      <h3 id={`${project.anchorId}-title`} className="editorial-active-build__title">
        {project.title}
      </h3>
      <p className="editorial-active-build__role">{project.role}</p>
      <p className="editorial-active-build__summary">{project.summary}</p>
      <p className="editorial-active-build__desc">{project.description}</p>

      <ul className="editorial-active-build__highlights">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="editorial-active-build__footer">
        <p className="editorial-project-stack">{project.stack.join(" · ")}</p>
        <ProjectActionLinks project={project} />
      </div>
    </article>
  );
}

function TimelineProjectRow({ project }: { project: Project }) {
  return (
    <li
      id={project.anchorId}
      className="editorial-timeline-project editorial-anchor-target"
    >
      <div className="editorial-timeline-project__meta">
        <p className="editorial-project-time">{project.period}</p>
        <p className="editorial-project-classification">{project.classification}</p>
        <span
          className={`editorial-status-tag ${
            project.status.toLowerCase().includes("paused")
              ? "editorial-status-tag--paused"
              : project.caseStudyAvailable
                ? "editorial-status-tag--current"
                : ""
          }`.trim()}
        >
          {project.status}
        </span>
      </div>

      <div className="editorial-timeline-project__body">
        <h3 className="editorial-timeline-project__title">{project.title}</h3>
        {project.subtitle ? (
          <p className="editorial-timeline-project__subtitle">{project.subtitle}</p>
        ) : null}
        <p className="editorial-timeline-project__role">{project.role}</p>
        <p className="editorial-timeline-project__desc">{project.description}</p>

        {project.highlights.length > 0 ? (
          <ul className="editorial-timeline-project__highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        {project.hasComponentMap ? (
          <details className="editorial-curriculum-details editorial-sciml-disclosure">
            <summary>Inspect collaborative component map (5 components)</summary>
            <div className="editorial-sciml-disclosure__inner">
              <Team03ComponentMap />
            </div>
          </details>
        ) : null}

        <div className="editorial-timeline-project__footer">
          <p className="editorial-project-stack">{project.stack.join(" · ")}</p>
          <ProjectActionLinks project={project} />
        </div>
      </div>
    </li>
  );
}

function MsElevateSuite({ items }: { items: Project[] }) {
  return (
    <div id="microsoft-elevate-suite" className="editorial-suite editorial-anchor-target">
      <div className="editorial-suite__head">
        <div>
          <p className="editorial-suite__eyebrow">Unified Internship Suite · Dec 2025 – Jan 2026</p>
          <h3 className="editorial-suite__title">Microsoft Elevate &amp; AICTE — Emerging Technologies</h3>
          <p className="editorial-suite__summary">
            Three separate repository outputs delivered under one internship programme. Each entry
            keeps its own implementation scope and repository link without claiming unimplemented
            cloud or automation integrations.
          </p>
        </div>
        <Link
          href="/achievements#microsoft-elevate-2025-26"
          className="editorial-inline-link editorial-suite__link"
        >
          Internship record
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>

      <ul className="editorial-suite__grid">
        {items.map((project) => (
          <li
            key={project.slug}
            id={project.anchorId}
            className="editorial-suite-card editorial-anchor-target"
          >
            <div className="editorial-suite-card__top">
              <span className="editorial-project-cat">{project.category}</span>
              <span className="editorial-status-tag">{project.status}</span>
            </div>
            <h4 className="editorial-suite-card__title">{project.title}</h4>
            <p className="editorial-suite-card__desc">{project.description}</p>
            <p className="editorial-project-stack">{project.stack.join(" · ")}</p>
            <div className="editorial-suite-card__links">
              <ProjectActionLinks project={project} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const canonicalUrl = `${siteConfig.url}projects/`;

  const groupedFiltered = useMemo(() => {
    const map = new Map<ProjectTimelineGroup, Project[]>();
    for (const band of projectTimelineBands) {
      map.set(band.id, []);
    }

    const matching =
      activeFilter === "All"
        ? projects
        : projects.filter((project) => project.category === activeFilter);

    for (const project of matching) {
      map.get(project.timelineGroup)?.push(project);
    }

    for (const [, list] of map) {
      list.sort((a, b) => a.sortOrder - b.sortOrder);
    }

    return map;
  }, [activeFilter]);

  const visibleBands = projectTimelineBands.filter(
    (band) => (groupedFiltered.get(band.id)?.length ?? 0) > 0
  );

  const visibleCount = visibleBands.reduce(
    (total, band) => total + (groupedFiltered.get(band.id)?.length ?? 0),
    0
  );

  return (
    <>
      <SeoHead
        title="Projects — Rishit Ghosh"
        description="Project archive covering AXORA Desktop, AetherDesk Mobile, hackathon and AI/ML projects, internships, collaborative academic systems, foundational coursework, and developer tooling."
        canonicalUrl={canonicalUrl}
        ogType="website"
      />

      <MainLayout>
        <div className="editorial-page editorial-projects-page">
          {/* Page Intro */}
          <section className="editorial-page__intro" aria-labelledby="projects-title">
            <PageIntro
              index="—"
              label="Project Archive"
              title="Projects"
              titleId="projects-title"
              lead={`A structured archive of ${projects.length} projects spanning active builds, personal software, 2026 hackathon and academic work, internships, foundational programming exercises, historical concepts, and supporting tooling.`}
            />

            <p className="editorial-archive-disclosure">
              AI coding assistants have supported development across most projects in this archive.
              Their role varies by project, from exploration and implementation assistance to
              debugging and documentation. Project descriptions focus on the actual engineering
              work, technologies, and outcomes.
            </p>

            <div className="editorial-filters" role="group" aria-label="Filter projects by category">
              {filterOptions.map((option) => {
                const isSelected = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={isSelected}
                    className={`editorial-filter-btn ${
                      isSelected ? "editorial-filter-btn--active" : ""
                    }`.trim()}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="editorial-filter-status" aria-live="polite">
              {activeFilter === "All" ? (
                <p>
                  Showing <strong>{visibleCount}</strong> of <strong>{projects.length}</strong>{" "}
                  projects across <strong>{visibleBands.length}</strong> archive groups.
                </p>
              ) : (
                <>
                  <p>
                    Showing <strong>{visibleCount}</strong>{" "}
                    {visibleCount === 1 ? "project" : "projects"} in{" "}
                    <strong>{activeFilter}</strong> (chronological order preserved).
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("All")}
                    className="editorial-inline-link editorial-filter-reset"
                  >
                    Reset filter
                  </button>
                </>
              )}
            </div>
          </section>

          {visibleBands.map((band) => {
            const bandProjects = groupedFiltered.get(band.id) ?? [];

            return (
              <div key={band.id}>
                <hr className="editorial-page__rule" />
                <section
                  className="editorial-page__section"
                  aria-labelledby={`band-${band.id}-heading`}
                >
                  <SectionHeader
                    index={band.index}
                    label={band.label}
                    title={band.title}
                    headingId={`band-${band.id}-heading`}
                  />

                  {band.description ? (
                    <p className="editorial-about__prose">{band.description}</p>
                  ) : null}

                  {band.id === "currently-building" ? (
                    bandProjects.map((project) => (
                      <CurrentlyBuildingCard key={project.slug} project={project} />
                    ))
                  ) : band.id === "2025-26" ? (
                    <MsElevateSuite items={bandProjects} />
                  ) : band.id === "2026" ? (
                    (() => {
                      const main2026Projects = bandProjects.filter(
                        (project) => project.suiteGroup !== "code-crew-nexus-2026"
                      );
                      const ccn2026Projects = bandProjects.filter(
                        (project) => project.suiteGroup === "code-crew-nexus-2026"
                      );
                      return (
                        <>
                          {main2026Projects.length > 0 ? (
                            <ul className="editorial-timeline-list">
                              {main2026Projects.map((project) => (
                                <TimelineProjectRow key={project.slug} project={project} />
                              ))}
                            </ul>
                          ) : null}
                          {ccn2026Projects.length > 0 ? (
                            <div
                              id="code-crew-nexus-projects"
                              className="editorial-subsection editorial-anchor-target"
                              aria-labelledby="ccn-2026-heading"
                            >
                              <div className="editorial-subsection__head">
                                <div>
                                  <p className="editorial-suite__eyebrow">
                                    Collaborative Organization · Code-Crew-Nexus
                                  </p>
                                  <h3 id="ccn-2026-heading" className="editorial-suite__title">
                                    Code-Crew-Nexus Collaborative Projects
                                  </h3>
                                  <p className="editorial-suite__summary">
                                    Six collaborative academic group projects hosted under
                                    Code-Crew-Nexus across coursework and PBL modules. Urban Air
                                    Quality Index &amp; Pollutant Drift Analysis is also part of
                                    this organization and remains in the main 2026 list above.
                                  </p>
                                </div>
                                <a
                                  href="https://github.com/Code-Crew-Nexus"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="editorial-inline-link editorial-suite__link"
                                >
                                  Organization profile
                                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                                </a>
                              </div>
                              <ul className="editorial-timeline-list">
                                {ccn2026Projects.map((project) => (
                                  <TimelineProjectRow key={project.slug} project={project} />
                                ))}
                              </ul>
                            </div>
                          ) : null}
                        </>
                      );
                    })()
                  ) : (
                    <ul className="editorial-timeline-list">
                      {bandProjects.map((project) => (
                        <TimelineProjectRow key={project.slug} project={project} />
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            );
          })}

          <hr className="editorial-page__rule" />

          {/* Closing */}
          <section className="editorial-page__closing" aria-labelledby="projects-closing-heading">
            <div className="editorial-page__closing-copy">
              <p className="editorial-sec-head__index">Next</p>
              <h2 id="projects-closing-heading" className="editorial-page__closing-title">
                See the internships, programmes, and recognition behind these builds.
              </h2>
              <p className="editorial-page__closing-text">
                Experience &amp; Achievements documents internship timelines, ACM India Winter
                School 2026, competition recognition, leadership, and certifications.
              </p>
            </div>
            <div className="editorial-page__closing-actions">
              <Button href="/achievements" variant="primary" size="md" ariaLabel="View Experience and Achievements">
                <span className="editorial-home__btn-label">
                  Experience &amp; Achievements
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Button>
              <Button href="/contact" variant="ghost" size="md" ariaLabel="Contact Rishit Ghosh">
                Get in Touch
              </Button>
            </div>
          </section>
        </div>
      </MainLayout>
    </>
  );
}
