import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import Button from "@/components/Button";
import SeoHead from "@/components/SeoHead";
import ProtectedImage from "@/security/ProtectedImage";
import { academics } from "@/data/profile";
import { currentlyBuildingProjects, projects, projects2026 } from "@/data/projects";
import { siteConfig } from "@/utils/siteConfig";
import profileImage from "../../private/Rishitghosh_formal.jpeg";

const primaryAcademic = academics[0];

const focusAreas = [
  {
    index: "01",
    title: "Software Engineering",
    description:
      "Designing modular, readable systems with clear boundaries, typed interfaces, and disciplined version control.",
  },
  {
    index: "02",
    title: "Applied AI & ML",
    description:
      "Exploring classical problem solving, machine learning fundamentals, uncertainty-aware modeling, and interpretable workflows.",
  },
  {
    index: "03",
    title: "Developer Tooling & Systems",
    description:
      "Building practical automation scripts, Linux-friendly workflows, and maintainable documentation that ages well.",
  },
];

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  return (
    <>
      <SeoHead
        title="Rishit Ghosh — Aspiring Software Engineer | AI & ML Student"
        description="Portfolio of Rishit Ghosh, a third-year B.Tech CSE (AI & ML) student at Geethanjali College of Engineering and Technology, Hyderabad. Focused on software engineering, applied AI/ML, developer tooling, and structured systems."
        canonicalUrl={siteConfig.url}
        ogType="website"
        structuredData={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${siteConfig.url}#person`,
              name: "Rishit Ghosh",
              url: siteConfig.url,
              sameAs: [
                "https://github.com/rajghosh06-dev",
                "https://www.linkedin.com/in/rajghosh06/",
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Geethanjali College of Engineering and Technology",
              },
            },
            {
              "@type": "WebSite",
              "@id": `${siteConfig.url}#website`,
              name: "Rishit Ghosh — Portfolio",
              url: siteConfig.url,
              publisher: { "@id": `${siteConfig.url}#person` },
            },
          ],
        }}
      />

      <MainLayout>
        <div className="editorial-home">
          {/* Section 01: Editorial Hero */}
          <section className="editorial-home__hero" aria-labelledby="hero-heading">
            <motion.div
              className="editorial-home__hero-copy"
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: easeEditorial }}
            >
              <p className="editorial-home__eyebrow">
                <span className="editorial-home__eyebrow-accent">01</span>
                <span className="editorial-home__eyebrow-sep" aria-hidden="true">/</span>
                Aspiring Software Engineer · AI &amp; ML Student
              </p>

              <h1 id="hero-heading" className="editorial-home__headline">
                Rishit Ghosh
              </h1>

              <p className="editorial-home__statement">
                Building clear software systems, practical ML workflows, and maintainable developer tools.
              </p>

              <p className="editorial-home__lead">
                I&apos;m a third-year B.Tech CSE (AI &amp; ML) student at{" "}
                {primaryAcademic.institution}, Hyderabad. I care about readable
                architecture, applied machine learning, automation, and honest technical
                documentation.
              </p>

              <div className="editorial-home__cta-row">
                <Button href="/projects" variant="primary" size="md" ariaLabel="Explore projects">
                  <span className="editorial-home__btn-label">
                    View Projects
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </Button>
                <Button href="/contact" variant="ghost" size="md" ariaLabel="Contact Rishit Ghosh">
                  Get in Touch
                </Button>
                <a
                  href="https://github.com/rajghosh06-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-home__text-link"
                >
                  GitHub
                  <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>

              <dl className="editorial-home__facts">
                <div className="editorial-home__fact">
                  <dt>Academic Status</dt>
                  <dd>3rd Year, Sem 2 · Expected 2028</dd>
                </div>
                <div className="editorial-home__fact">
                  <dt>Location</dt>
                  <dd>Hyderabad, India</dd>
                </div>
                <div className="editorial-home__fact">
                  <dt>Institution</dt>
                  <dd>GCET, Hyderabad</dd>
                </div>
              </dl>
            </motion.div>

            <motion.figure
              className="editorial-home__portrait-wrap"
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: easeEditorial }}
            >
              <div className="editorial-home__portrait-frame">
                <ProtectedImage
                  src={profileImage}
                  alt="Formal portrait of Rishit Ghosh"
                  wrapperClassName="editorial-home__portrait-shell"
                  className="editorial-home__portrait-img"
                  priority
                  sizes="(max-width: 768px) 280px, 340px"
                />
              </div>
              <figcaption className="editorial-home__portrait-caption">
                <span>B.Tech CSE (AI &amp; ML)</span>
                <span aria-hidden="true">·</span>
                <span>Class of 2028</span>
              </figcaption>
            </motion.figure>
          </section>

          <hr className="editorial-home__rule" />

          {/* Section 02: Core Focus & Interests */}
          <section className="editorial-home__section" aria-labelledby="focus-heading">
            <div className="editorial-home__section-head">
              <div>
                <p className="editorial-home__section-index">02 / Focus Areas</p>
                <h2 id="focus-heading" className="editorial-home__section-title">
                  What I work on and study
                </h2>
              </div>
              <Link href="/about" className="editorial-home__inline-link">
                More about me
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="editorial-home__focus-grid">
              {focusAreas.map((area) => (
                <article key={area.index} className="editorial-home__focus-item">
                  <span className="editorial-home__focus-num">{area.index}</span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>

            <p className="editorial-home__research-note">
              Internships, ACM India Winter School 2026, competition recognition, and credentials —{" "}
              <Link href="/achievements" className="editorial-inline-link">
                View Experience &amp; Achievements
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </p>
          </section>

          <hr className="editorial-home__rule" />

          {/* Section 03: Selected Work Preview */}
          <section className="editorial-home__section" aria-labelledby="selected-heading">
            <div className="editorial-home__section-head">
              <div>
                <p className="editorial-home__section-index">03 / Selected Work</p>
                <h2 id="selected-heading" className="editorial-home__section-title">
                  Current build &amp; recent projects
                </h2>
              </div>
              <Link href="/projects" className="editorial-home__inline-link">
                Open chronological archive
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <p className="editorial-home__section-note">
              Highlighting AXORA Desktop alongside selected 2026 academic, hackathon, and
              internship work. Browse the full {projects.length}-project archive for personal
              projects, 2024–2026 timelines, foundational coursework, and supporting tooling.
            </p>

            <ul className="editorial-home__project-list">
              {[
                ...currentlyBuildingProjects,
                ...projects2026.filter(
                  (p) =>
                    p.slug === "urban-air-quality-analysis" ||
                    p.slug === "aeroload-ai" ||
                    p.slug === "nexus-ai-workspace"
                ),
              ].map((project) => (
                <li key={project.slug} className="editorial-home__project-row">
                  <div className="editorial-home__project-meta">
                    <span className="editorial-home__project-cat">
                      {project.timelineGroup === "currently-building"
                        ? "Currently Building"
                        : `${project.classification} · ${project.timeframe}`}
                    </span>
                    <h3>{project.title}</h3>
                  </div>
                  <p className="editorial-home__project-summary">{project.summary}</p>
                  <div className="editorial-home__project-action">
                    {project.caseStudyAvailable ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="editorial-home__inline-link"
                      >
                        Project details
                        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link
                        href={`/projects#${project.anchorId}`}
                        className="editorial-home__inline-link"
                      >
                        Details
                        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <hr className="editorial-home__rule" />

          {/* Section 04: Quiet Closing CTA */}
          <section className="editorial-home__closing" aria-labelledby="closing-heading">
            <div className="editorial-home__closing-copy">
              <p className="editorial-home__section-index">04 / Contact</p>
              <h2 id="closing-heading" className="editorial-home__closing-title">
                Open to technical conversations, student collaborations, and learning opportunities.
              </h2>
            </div>
            <div className="editorial-home__closing-actions">
              <Button href="/contact" variant="primary" size="md" ariaLabel="Send a message">
                <span className="editorial-home__btn-label">
                  Contact Me
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Button>
            </div>
          </section>
        </div>
      </MainLayout>
    </>
  );
}
