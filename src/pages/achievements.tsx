import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import Button from "@/components/Button";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";
import SectionHeader from "@/components/editorial/SectionHeader";
import {
  achievementCertifications,
  paperReviewCompetition,
  sih2024Recognition,
  winterSchoolProgramme,
} from "@/data/achievements";
import { internships } from "@/data/internships";
import { leadership, workshops } from "@/data/profile";
import { siteConfig } from "@/utils/siteConfig";

const ieeeOutreachNote =
  "Contributed to a cyber-safety outreach programme that reached approximately 300 school students.";

export default function Achievements() {
  const canonicalUrl = `${siteConfig.url}achievements/`;

  return (
    <>
      <SeoHead
        title="Experience & Achievements — Rishit Ghosh"
        description="Internship experience, academic programmes, competition recognition, student leadership, certifications, and workshops completed by Rishit Ghosh."
        canonicalUrl={canonicalUrl}
        ogType="website"
      />

      <MainLayout>
        <div className="editorial-page">
          {/* 01 — Intro */}
          <section className="editorial-page__intro" aria-labelledby="achievements-title">
            <PageIntro
              index="—"
              label="Track Record"
              title="Experience & Achievements"
              titleId="achievements-title"
              lead="A consolidated record of internship experience, collaborative technical work, academic programmes, competition recognition, student leadership, and continued learning."
              secondaryLead="Each entry separates completed scope from ongoing work, programme participation from awards, and club membership from verified repository contributions."
            />
          </section>

          <hr className="editorial-page__rule" />

          {/* 01 — Internship Experience */}
          <section className="editorial-page__section" aria-labelledby="internships-heading">
            <SectionHeader
              index="01"
              label="Experience"
              title="Internship experience"
              headingId="internships-heading"
            />

            <ol className="editorial-internships">
              {internships.map((internship) => (
                <li
                  key={internship.id}
                  id={internship.id}
                  className="editorial-internship-row"
                >
                  <div className="editorial-internship-row__meta">
                    <p className="editorial-timeline__period">{internship.period}</p>
                    {internship.programme ? (
                      <p className="editorial-internship-row__programme">{internship.programme}</p>
                    ) : null}
                  </div>

                  <div className="editorial-internship-row__body">
                    <h3 className="editorial-internship-row__title">
                      {internship.organization}
                    </h3>
                    <p className="editorial-internship-row__role">{internship.role}</p>
                    <p className="editorial-internship-row__summary">{internship.summary}</p>

                    <ul className="editorial-internship-row__highlights">
                      {internship.highlights.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>

                    <div className="editorial-internship-projects">
                      <p className="editorial-programme__subhead">
                        {internship.projects.length === 1
                          ? "Linked Project Output"
                          : `Linked Project Outputs (${internship.projects.length})`}
                      </p>
                      <ul className="editorial-internship-projects__list">
                        {internship.projects.map((proj) => (
                          <li key={proj.url} className="editorial-internship-projects__item">
                            <div className="editorial-internship-projects__head">
                              <a
                                href={proj.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-inline-link editorial-inline-link--strong"
                              >
                                {proj.title}
                                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                              </a>
                              <div className="editorial-internship-projects__right">
                                <span className="editorial-internship-projects__scope">
                                  {proj.scope}
                                </span>
                                <Link
                                  href={`/projects#${
                                    proj.title === "Nexus AI Workspace"
                                      ? "nexus-ai-workspace"
                                      : proj.title === "Personal Notes Manager"
                                        ? "personal-notes-manager"
                                        : proj.title === "Student AI Workflow"
                                          ? "student-ai-workflow"
                                          : proj.title === "Student Performance Dashboard"
                                            ? "student-performance-dashboard"
                                            : "pollution-drift-predictor"
                                  }`}
                                  className="editorial-inline-link"
                                >
                                  Archive entry
                                  <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
                                </Link>
                              </div>
                            </div>
                            <p className="editorial-internship-projects__desc">
                              {proj.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <hr className="editorial-page__rule" />

          {/* 02 — Recognition & Academic Programmes */}
          <section className="editorial-page__section" aria-labelledby="recognition-heading">
            <SectionHeader
              index="02"
              label="Recognition"
              title="Recognition & academic programmes"
              headingId="recognition-heading"
            />

            {/* A — Research Paper Review Competition (Second Place) */}
            <article
              id="competition-heading"
              className="editorial-competition"
              aria-labelledby="paper-review-title"
            >
              <div className="editorial-competition__top">
                <div className="editorial-competition__result">
                  <span className="editorial-competition__badge">
                    {paperReviewCompetition.recognition}
                  </span>
                  <span className="editorial-competition__attribution">
                    {paperReviewCompetition.attribution}
                  </span>
                </div>
                <p className="editorial-competition__date">{paperReviewCompetition.date}</p>
              </div>

              <h3 id="paper-review-title" className="editorial-competition__title">
                {paperReviewCompetition.title}
              </h3>
              <p className="editorial-competition__context">
                {paperReviewCompetition.programmeContext}
              </p>
              <p className="editorial-competition__summary">
                {paperReviewCompetition.summary}
              </p>

              <dl className="editorial-competition__facts">
                {paperReviewCompetition.contextFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="editorial-competition__note">{paperReviewCompetition.note}</p>
            </article>

            {/* B — ACM India Winter School 2026 */}
            <article
              id="winter-school-heading"
              className="editorial-programme editorial-achievement-block"
              aria-labelledby="winter-school-title"
            >
              <div className="editorial-programme__header">
                <span className="editorial-status-tag editorial-status-tag--current">
                  {winterSchoolProgramme.certificateStatus}
                </span>
                <h3 id="winter-school-title" className="editorial-programme__title">
                  {winterSchoolProgramme.programmeName}
                </h3>
                <p className="editorial-programme__official">
                  {winterSchoolProgramme.officialTitle}
                </p>
                <p className="editorial-programme__summary">{winterSchoolProgramme.summary}</p>
              </div>

              <dl className="editorial-programme__meta">
                <div>
                  <dt>Organizer / Sponsor</dt>
                  <dd>{winterSchoolProgramme.organizer}</dd>
                </div>
                <div>
                  <dt>Host Institution</dt>
                  <dd>{winterSchoolProgramme.host}</dd>
                </div>
                <div>
                  <dt>Dates</dt>
                  <dd>{winterSchoolProgramme.dates}</dd>
                </div>
                <div>
                  <dt>Campus</dt>
                  <dd>{winterSchoolProgramme.campus}</dd>
                </div>
                <div>
                  <dt>Venue</dt>
                  <dd>{winterSchoolProgramme.venue}</dd>
                </div>
                <div>
                  <dt>Participation</dt>
                  <dd>{winterSchoolProgramme.participation}</dd>
                </div>
              </dl>

              <div className="editorial-programme__cols">
                <div>
                  <h4 className="editorial-programme__subhead">Academic Format</h4>
                  <ul className="editorial-case__list">
                    {winterSchoolProgramme.format.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="editorial-programme__subhead">Programme Coordinators</h4>
                  <ul className="editorial-coord-list">
                    {winterSchoolProgramme.coordinators.map((coord) => (
                      <li key={coord.name}>
                        <strong>{coord.name}</strong>
                        <span>{coord.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="editorial-programme__sep-note">
                This completion certificate reflects participation in the academic programme and
                is distinct from the Research Paper Review Competition result above and the
                non-awarded{" "}
                <Link
                  href="/projects#scientific-ml-winter-school"
                  className="editorial-inline-link"
                >
                  Collaborative Scientific Machine Learning Project
                </Link>{" "}
                in the Projects archive.
              </p>

              <details className="editorial-curriculum-details" id="curriculum-heading">
                <summary>View curriculum areas explored during the Winter School</summary>
                <div className="editorial-curriculum-grid editorial-curriculum-grid--compact">
                  {winterSchoolProgramme.curriculumGroups.map((group) => (
                    <div key={group.id} className="editorial-curriculum-group">
                      <h4>{group.title}</h4>
                      <ul>
                        {group.topics.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            </article>

            {/* C — Smart India Hackathon 2024 */}
            <article
              id="sih-2024"
              className="editorial-sih-row"
              aria-labelledby="sih-2024-title"
            >
              <div className="editorial-sih-row__meta">
                <p className="editorial-timeline__period">{sih2024Recognition.year}</p>
                <span className="editorial-status-tag">{sih2024Recognition.recognition}</span>
              </div>
              <div className="editorial-sih-row__body">
                <h3 id="sih-2024-title" className="editorial-leadership__title">
                  {sih2024Recognition.title}
                </h3>
                <p className="editorial-leadership__role">
                  Concept: {sih2024Recognition.project}
                </p>
                <p className="editorial-leadership__summary">{sih2024Recognition.summary}</p>
                <p className="editorial-leadership__note">{sih2024Recognition.note}</p>
              </div>
            </article>
          </section>

          <hr className="editorial-page__rule" />

          {/* 03 — Leadership & Community */}
          <section className="editorial-page__section" aria-labelledby="leadership-heading">
            <SectionHeader
              index="03"
              label="Community"
              title="Leadership & community"
              headingId="leadership-heading"
              action={
                <Link href="/about#leadership-heading" className="editorial-inline-link">
                  View on About
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              }
            />

            <p className="editorial-about__prose">
              Student chapter leadership and club participation are kept separate from internships,
              academic coursework, and individual repository contributions.
            </p>

            <ul className="editorial-leadership">
              {leadership.map((item) => {
                const isIeee = item.organization.toLowerCase().includes("ieee");
                return (
                  <li key={`${item.organization}-${item.role}`} className="editorial-leadership__row">
                    <div className="editorial-leadership__meta">
                      <p className="editorial-leadership__period">{item.period}</p>
                      <span
                        className={`editorial-status-tag ${
                          item.status === "Current" ? "editorial-status-tag--current" : ""
                        }`.trim()}
                      >
                        {item.status}
                      </span>
                    </div>
                    <div className="editorial-leadership__body">
                      <h3 className="editorial-leadership__title">{item.organization}</h3>
                      <p className="editorial-leadership__role">{item.role}</p>
                      <p className="editorial-leadership__summary">{item.summary}</p>
                      {isIeee ? (
                        <p className="editorial-leadership__outreach">{ieeeOutreachNote}</p>
                      ) : null}
                      {item.note ? <p className="editorial-leadership__note">{item.note}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 04 — Certifications */}
          <section className="editorial-page__section" aria-labelledby="credentials-heading">
            <SectionHeader
              index="04"
              label="Credentials"
              title="Certifications"
              headingId="credentials-heading"
            />

            <p className="editorial-about__prose">
              Completed course certifications and programme badges. Verification links and
              credential identifiers are omitted where no public URL is recorded.
            </p>

            <ul className="editorial-cert-list">
              {achievementCertifications.map((cert) => (
                <li key={cert.id} className="editorial-cert-row">
                  <div className="editorial-cert-row__meta">
                    <p className="editorial-cert-row__issuer">{cert.issuer}</p>
                    {cert.date ? (
                      <p className="editorial-cert-row__date">{cert.date}</p>
                    ) : null}
                    {cert.recognition ? (
                      <span className="editorial-status-tag editorial-status-tag--current">
                        {cert.recognition}
                      </span>
                    ) : null}
                  </div>
                  <div className="editorial-cert-row__body">
                    <h3 className="editorial-cert-row__title">{cert.title}</h3>
                    <p className="editorial-cert-row__desc">{cert.description}</p>
                    {cert.topics?.length ? (
                      <p className="editorial-cert-row__topics">{cert.topics.join(" · ")}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 05 — Workshops & Learning */}
          <section className="editorial-page__section" aria-labelledby="workshops-heading">
            <SectionHeader
              index="05"
              label="Learning"
              title="Workshops & learning"
              headingId="workshops-heading"
            />

            <p className="editorial-about__prose">
              Hands-on workshops kept distinct from formal certifications and graded coursework.
            </p>

            <ul className="editorial-cred-list editorial-workshops-list">
              {workshops.map((item) => (
                <li key={item.title} className="editorial-cred-row">
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 06 — Closing */}
          <section className="editorial-page__closing" aria-labelledby="achievements-closing-heading">
            <div className="editorial-page__closing-copy">
              <p className="editorial-sec-head__index">06 / Next</p>
              <h2 id="achievements-closing-heading" className="editorial-page__closing-title">
                Explore the engineering projects behind these experiences.
              </h2>
              <p className="editorial-page__closing-text">
                Browse the Project Archive for repositories, architecture notes, and detailed
                project overviews, or reach out directly.
              </p>
            </div>
            <div className="editorial-page__closing-actions">
              <Button href="/projects" variant="primary" size="md" ariaLabel="Browse projects">
                <span className="editorial-home__btn-label">
                  View Projects
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Button>
              <Button href="/about" variant="ghost" size="md" ariaLabel="Read about Rishit Ghosh">
                About Me
              </Button>
              <Link href="/contact" className="editorial-home__text-link">
                Get in Touch
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </MainLayout>
    </>
  );
}
