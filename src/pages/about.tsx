import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import Button from "@/components/Button";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";
import SectionHeader from "@/components/editorial/SectionHeader";
import { academics, leadership } from "@/data/profile";
import { skills } from "@/data/skills";
import { siteConfig } from "@/utils/siteConfig";

const engineeringPrinciples = [
  {
    title: "Modular architecture & clear boundaries",
    detail:
      "I prefer breaking problems into focused modules with clear responsibilities so components remain easier to read, test, and change later.",
  },
  {
    title: "Debugging & root-cause investigation",
    detail:
      "When something fails, I try to trace the underlying cause step by step instead of patching symptoms, keeping fixes reproducible across environments.",
  },
  {
    title: "Reproducible verification",
    detail:
      "I rely on builds, lint checks, and direct manual inspection of actual output rather than assuming a change works from code review alone.",
  },
  {
    title: "Documentation & maintainability",
    detail:
      "Clear notes, structured data files, and consistent Git history help make projects understandable when returning to them weeks or months later.",
  },
  {
    title: "Incremental refactoring",
    detail:
      "When updating existing work, I aim to make controlled changes that preserve working functionality while steadily improving clarity and structure.",
  },
  {
    title: "Continuous learning",
    detail:
      "I treat coursework and personal projects as opportunities to strengthen fundamentals in systems, software design, and applied machine learning.",
  },
];

export default function About() {
  const canonicalUrl = `${siteConfig.url}about/`;

  return (
    <>
      <SeoHead
        title="About — Rishit Ghosh"
        description="About Rishit Ghosh — Aspiring Software Engineer and third-year B.Tech CSE (AI & ML) student at Geethanjali College of Engineering and Technology, Hyderabad."
        canonicalUrl={canonicalUrl}
        ogType="profile"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: canonicalUrl,
          name: "About — Rishit Ghosh",
          mainEntity: {
            "@id": `${siteConfig.url}#person`,
            "@type": "Person",
            name: "Rishit Ghosh",
            url: siteConfig.url,
          },
        }}
      />

      <MainLayout>
        <div className="editorial-page editorial-about">
          {/* 01 — Introduction */}
          <section aria-labelledby="about-title">
            <PageIntro
              index="01"
              label="About · Aspiring Software Engineer"
              title="Background, approach, and what I am building toward."
              titleId="about-title"
              lead="I'm Rishit Ghosh, a third-year B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at Geethanjali College of Engineering and Technology, Hyderabad."
              secondaryLead="My current focus sits at the intersection of software engineering fundamentals, applied AI and machine learning, automation, and developer tooling. I value work that is technically grounded, well-documented, and built carefully enough to remain useful over time."
            />
          </section>

          <hr className="editorial-page__rule" />

          {/* 02 — Academic Background */}
          <section className="editorial-page__section" aria-labelledby="academics-heading">
            <SectionHeader
              index="02"
              label="Education"
              title="Academic background"
              headingId="academics-heading"
            />

            <ol className="editorial-timeline">
              {academics.map((item) => (
                <li key={`${item.level}-${item.institution}`} className="editorial-timeline__row">
                  <div className="editorial-timeline__meta">
                    <p className="editorial-timeline__period">{item.graduation}</p>
                    {item.status ? (
                      <p className="editorial-timeline__status">{item.status}</p>
                    ) : null}
                  </div>
                  <div className="editorial-timeline__body">
                    <h3 className="editorial-timeline__title">{item.level}</h3>
                    <p className="editorial-timeline__org">{item.institution}</p>
                    <p className="editorial-timeline__location">{item.location}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <hr className="editorial-page__rule" />

          {/* 03 — Engineering Approach */}
          <section className="editorial-page__section" aria-labelledby="approach-heading">
            <SectionHeader
              index="03"
              label="Practice"
              title="Engineering approach"
              headingId="approach-heading"
            />

            <p className="editorial-about__prose">
              Most of what I know comes from pairing coursework with small, concrete builds—writing
              code, debugging edge cases, documenting decisions, and iterating when the first draft
              falls short. These are the habits I try to bring to every repository:
            </p>

            <dl className="editorial-principles">
              {engineeringPrinciples.map((principle) => (
                <div key={principle.title} className="editorial-principles__item">
                  <dt>{principle.title}</dt>
                  <dd>{principle.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="editorial-ai-transparency">
              <h3 className="editorial-ai-transparency__title">AI-Assisted Development</h3>
              <p className="editorial-ai-transparency__text">
                AI tools and coding assistants have supported development across most of my
                projects. Their role varies depending on the problem and project requirements. I
                aim to understand the systems being built, direct the development process,
                evaluate implementations, and validate the resulting work rather than imply that
                all code was manually authored.
              </p>
              <p className="editorial-ai-transparency__note">
                AI-assisted development describes how a project was built; AI-powered
                functionality describes what the software does.
              </p>
            </div>
          </section>

          <hr className="editorial-page__rule" />

          {/* 04 — Technical Foundation */}
          <section className="editorial-page__section" aria-labelledby="foundation-heading">
            <SectionHeader
              index="04"
              label="Foundation"
              title="Technical foundation"
              headingId="foundation-heading"
              action={
                <Link href="/achievements#credentials-heading" className="editorial-inline-link">
                  View experience &amp; achievements
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              }
            />

            <p className="editorial-about__prose">
              The languages and core areas below reflect an evolving student foundation applied
              across coursework, scripts, and academic projects—not fixed proficiency ratings.
            </p>

            <ul className="editorial-stack-list">
              {skills.map((skill) => (
                <li key={skill.name} className="editorial-stack-list__row">
                  <h3 className="editorial-stack-list__name">{skill.name}</h3>
                  <div className="editorial-stack-list__detail">
                    <p className="editorial-stack-list__desc">{skill.description}</p>
                    <p className="editorial-stack-list__areas">{skill.areas.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 05 — Leadership & Community */}
          <section className="editorial-page__section" aria-labelledby="leadership-heading">
            <SectionHeader
              index="05"
              label="Community"
              title="Leadership and community"
              headingId="leadership-heading"
            />

            <p className="editorial-about__prose">
              Student chapter leadership and club participation are listed separately from academic
              projects and professional employment.
            </p>

            <ul className="editorial-leadership">
              {leadership.map((item) => (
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
                    {item.note ? <p className="editorial-leadership__note">{item.note}</p> : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 06 — Closing */}
          <section className="editorial-page__closing" aria-labelledby="about-closing-heading">
            <div className="editorial-page__closing-copy">
              <p className="editorial-sec-head__index">06 / Next</p>
              <h2 id="about-closing-heading" className="editorial-page__closing-title">
                Exploring how clear software engineering and practical AI work come together.
              </h2>
              <p className="editorial-page__closing-text">
                If you would like to review current work or discuss a student collaboration,
                project, or engineering opportunity, feel free to explore the archive or reach out.
              </p>
            </div>
            <div className="editorial-page__closing-actions">
              <Button href="/projects" variant="primary" size="md" ariaLabel="Browse projects">
                <span className="editorial-home__btn-label">
                  View Projects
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
