import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import Button from "@/components/Button";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";
import SectionHeader from "@/components/editorial/SectionHeader";
import CaseStudyDiagram from "@/components/editorial/CaseStudyDiagram";
import {
  caseStudySlugs,
  getCaseStudyBySlug,
  type ProjectCaseStudy,
} from "@/data/projectCaseStudies";
import { siteConfig } from "@/utils/siteConfig";

type CaseStudyPageProps = {
  study: ProjectCaseStudy;
  relatedStudies: Array<{ slug: string; title: string; subtitle: string; status: string }>;
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: caseStudySlugs.map((slug) => ({ params: { slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<CaseStudyPageProps> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return { notFound: true };
  }

  const relatedStudies = (study.relatedSlugs ?? [])
    .map((relSlug) => getCaseStudyBySlug(relSlug))
    .filter((entry): entry is ProjectCaseStudy => Boolean(entry))
    .map((entry) => ({
      slug: entry.slug,
      title: entry.project.title,
      subtitle: entry.subtitle,
      status: entry.project.status,
    }));

  return {
    props: {
      study,
      relatedStudies,
    },
  };
};

export default function ProjectCaseStudyPage({ study, relatedStudies }: CaseStudyPageProps) {
  const { project } = study;
  const canonicalUrl = `${siteConfig.url}projects/${study.slug}/`;
  const pageTitle = `${project.title} — Project Overview | Rishit Ghosh`;
  const pageDescription = `${project.title}: ${study.subtitle}`;

  const programmingLanguage =
    study.slug === "axora-desktop"
      ? ["C#", "Rust", "TypeScript"]
      : study.slug === "aetherdesk-mobile"
        ? ["Kotlin", "JavaScript"]
        : study.slug === "smart-visualization-agent"
          ? ["Python", "JavaScript"]
          : study.slug === "aeroload-ai" || study.slug === "nexus-ai-workspace"
            ? ["Python"]
            : study.slug === "urban-air-quality-analysis"
              ? ["R"]
              : undefined;

  const caseStudySchema = project.repository
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: study.subtitle,
        url: canonicalUrl,
        codeRepository: project.repository,
        ...(programmingLanguage ? { programmingLanguage } : {}),
      }
    : undefined;

  const isPaused = project.status.toLowerCase().includes("paused");

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        ogType="article"
        ogImageAlt={`${project.title} — Project overview by Rishit Ghosh`}
        structuredData={caseStudySchema}
      />

      <MainLayout>
        <article className="editorial-page editorial-case-study">
          <nav className="editorial-breadcrumb" aria-label="Breadcrumb">
            <Link href="/projects" className="editorial-inline-link">
              <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
              Back to Projects
            </Link>
          </nav>

          {/* 01 — Project Introduction */}
          <section aria-labelledby="case-study-title">
            <PageIntro
              index="01"
              label={`Project Overview · ${project.classification}`}
              title={project.title}
              titleId="case-study-title"
              lead={study.subtitle}
            />

            <dl className="editorial-case-meta">
              <div>
                <dt>Status</dt>
                <dd>
                  <span
                    className={`editorial-status-tag ${
                      isPaused ? "editorial-status-tag--paused" : "editorial-status-tag--current"
                    }`.trim()}
                  >
                    {project.status}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Timeframe</dt>
                <dd>{project.timeframe}</dd>
              </div>
              <div>
                <dt>Attribution</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Technologies</dt>
                <dd className="editorial-case-meta__mono">{project.stack.join(" · ")}</dd>
              </div>
            </dl>

            <div className="editorial-case-actions">
              {project.repository ? (
                <Button href={project.repository} variant="primary" size="md" ariaLabel={`View ${project.title} source repository`}>
                  <span className="editorial-home__btn-label">
                    Source Repository
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </Button>
              ) : null}
              {project.demo ? (
                <Button href={project.demo} variant="ghost" size="md" ariaLabel={`Open ${project.title} demo`}>
                  <span className="editorial-home__btn-label">
                    {study.slug === "smart-visualization-agent" ? "Demo Video" : "Live Demo"}
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </Button>
              ) : null}
              {study.internshipBacklink ? (
                <Link href={study.internshipBacklink.url} className="editorial-inline-link">
                  {study.internshipBacklink.label}
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </section>

          <hr className="editorial-page__rule" />

          {/* 02 — Problem and Context */}
          <section className="editorial-page__section" aria-labelledby="problem-heading">
            <SectionHeader
              index="02"
              label="Context"
              title="Problem and objectives"
              headingId="problem-heading"
            />
            <div className="editorial-case-prose">
              {study.problemContext.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <ul className="editorial-case-list">
              {study.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 03 — Technical Approach */}
          <section className="editorial-page__section" aria-labelledby="approach-heading">
            <SectionHeader
              index="03"
              label="Approach"
              title="Technical design decisions"
              headingId="approach-heading"
            />
            <div className="editorial-case-grid">
              {study.approachSections.map((section) => (
                <div key={section.heading} className="editorial-case-block">
                  <h3>{section.heading}</h3>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>

            {study.workflowSection ? (
              <div className="editorial-case-workflow" aria-labelledby="workflow-subheading">
                <h3 id="workflow-subheading" className="editorial-ai-transparency__title">
                  {study.workflowSection.heading}
                </h3>
                <p className="editorial-ai-transparency__text">{study.workflowSection.intro}</p>
                <ul className="editorial-case-workflow__list">
                  {study.workflowSection.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="editorial-ai-transparency__note">{study.workflowSection.note}</p>
              </div>
            ) : null}
          </section>

          {/* 04 — Architecture Diagram */}
          {study.diagramId ? (
            <>
              <hr className="editorial-page__rule" />
              <section className="editorial-page__section" aria-labelledby="arch-heading">
                <SectionHeader
                  index="04"
                  label="Architecture Diagram"
                  title="System architecture"
                  headingId="arch-heading"
                />
                <CaseStudyDiagram diagramId={study.diagramId} caption={study.diagramCaption} />
              </section>
            </>
          ) : null}

          <hr className="editorial-page__rule" />

          {/* 05 — Key Implementation Details */}
          <section className="editorial-page__section" aria-labelledby="impl-heading">
            <SectionHeader
              index="05"
              label="Implementation"
              title="Key subsystems and challenges"
              headingId="impl-heading"
            />

            <ul className="editorial-stack-list">
              {study.subsystems.map((sub) => (
                <li key={sub.name} className="editorial-stack-list__row">
                  <h3 className="editorial-stack-list__name">{sub.name}</h3>
                  <p className="editorial-stack-list__desc">{sub.detail}</p>
                </li>
              ))}
            </ul>

            <h3 className="editorial-case-subheading">Challenges and solutions</h3>
            <dl className="editorial-principles">
              {study.challenges.map((item) => (
                <div key={item.challenge} className="editorial-principles__item">
                  <dt>{item.challenge}</dt>
                  <dd>{item.resolution}</dd>
                </div>
              ))}
            </dl>
          </section>

          {study.evolutionSection ? (
            <>
              <hr className="editorial-page__rule" />
              <section className="editorial-page__section" aria-labelledby="evolution-arch-heading">
                <SectionHeader
                  index="—"
                  label="Predecessor"
                  title={study.evolutionSection.heading}
                  headingId="evolution-arch-heading"
                />
                <div className="editorial-evolution">
                  <p className="editorial-ai-transparency__text">{study.evolutionSection.intro}</p>
                  <p className="editorial-evolution__repo">
                    <a
                      href={study.evolutionSection.predecessorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-inline-link editorial-inline-link--strong"
                    >
                      {study.evolutionSection.predecessorLabel}
                      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </p>
                  <ul className="editorial-case-workflow__list">
                    {study.evolutionSection.points.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="editorial-ai-transparency__note">{study.evolutionSection.note}</p>
                </div>
              </section>
            </>
          ) : null}

          {study.versionTimeline?.length ? (
            <>
              <hr className="editorial-page__rule" />
              <section className="editorial-page__section" aria-labelledby="evolution-heading">
                <SectionHeader
                  index="—"
                  label="Release History"
                  title="Version evolution: internship vs. post-internship"
                  headingId="evolution-heading"
                />
                <ol className="editorial-version-timeline">
                  {study.versionTimeline.map((entry) => {
                    const isPost = entry.phase.toLowerCase().includes("post-internship");
                    return (
                      <li
                        key={entry.release}
                        className={`editorial-version-row ${
                          isPost ? "editorial-version-row--post" : ""
                        }`.trim()}
                      >
                        <div className="editorial-version-row__meta">
                          <span className="editorial-version-row__tag">{entry.release}</span>
                          <p className="editorial-project-time">{entry.date}</p>
                          <span
                            className={`editorial-status-tag ${
                              isPost ? "" : "editorial-status-tag--current"
                            }`.trim()}
                          >
                            {entry.phase}
                          </span>
                        </div>
                        <div className="editorial-version-row__body">
                          <p className="editorial-version-row__scope">{entry.scope}</p>
                          <ul className="editorial-case-list editorial-version-row__list">
                            {entry.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            </>
          ) : null}

          <hr className="editorial-page__rule" />

          {/* 06 — Validation & Testing */}
          <section className="editorial-page__section" aria-labelledby="verify-heading">
            <SectionHeader
              index="06"
              label="Results & Evaluation"
              title="Results and verification status"
              headingId="verify-heading"
            />

            <ul className="editorial-verify-list">
              {study.verification.map((item) => (
                <li key={item.label} className="editorial-verify-list__row">
                  <div className="editorial-verify-list__meta">
                    <span className="editorial-status-tag">{item.status}</span>
                  </div>
                  <div>
                    <h3 className="editorial-verify-list__title">{item.label}</h3>
                    <p className="editorial-verify-list__detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            {study.resultsTable ? (
              <figure className="editorial-results-figure">
                <figcaption className="editorial-results-figure__caption">
                  {study.resultsTable.caption}
                </figcaption>
                <p className="editorial-results-scroll-hint" aria-hidden="true">
                  Scroll horizontally to view all results.
                </p>
                <div className="editorial-results-scroll" role="region" aria-label={study.resultsTable.caption} tabIndex={0}>
                  <table className="editorial-results-table">
                    <thead>
                      <tr>
                        {study.resultsTable.columns.map((col) => (
                          <th key={col} scope="col">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {study.resultsTable.rows.map((row) => (
                        <tr key={`${row[0]}-${row[1]}`}>
                          {row.map((cell, idx) => (
                            <td
                              key={`${row[0]}-${row[1]}-${idx}`}
                              className={idx >= 2 ? "editorial-results-table__num" : undefined}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {study.resultsTable.footnote ? (
                  <p className="editorial-results-figure__note">{study.resultsTable.footnote}</p>
                ) : null}
              </figure>
            ) : null}
          </section>

          <hr className="editorial-page__rule" />

          {/* 07 — Limitations */}
          <section className="editorial-page__section" aria-labelledby="limits-heading">
            <SectionHeader
              index="07"
              label="Scope"
              title="Limitations and current status"
              headingId="limits-heading"
            />
            <ul className="editorial-case-list">
              {study.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 08 — Source, Evidence & Continuation */}
          <section className="editorial-page__section" aria-labelledby="refs-heading">
            <SectionHeader
              index="08"
              label="References"
              title="Primary documentation and next steps"
              headingId="refs-heading"
            />

            <ul className="editorial-evidence-links">
              {study.evidenceLinks.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-inline-link"
                  >
                    {ref.label}
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            {relatedStudies.length > 0 ? (
              <div className="editorial-related">
                <p className="editorial-sec-head__index">
                  {relatedStudies.length === 1 ? "Related Project" : "Related Projects"}
                </p>
                {relatedStudies.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    className="editorial-related__link"
                  >
                    <div>
                      <span className="editorial-status-tag">{rel.status}</span>
                      <h3>{rel.title}</h3>
                      <p>{rel.subtitle}</p>
                    </div>
                    <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ) : null}

            <div className="editorial-case-footer-nav">
              <Link href="/projects" className="editorial-inline-link">
                <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                Return to Project Archive
              </Link>
              <Link href="/contact" className="editorial-inline-link">
                Discuss this project
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </article>
      </MainLayout>
    </>
  );
}
