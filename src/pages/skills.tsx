import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";

export default function SkillsCompatibility() {
  return (
    <>
      <SeoHead
        title="Skills (Moved) — Rishit Ghosh"
        description="This former Skills page has been reorganized into About (technical foundation) and Experience & Achievements (certifications, programmes, and learning records)."
        robots="noindex,follow"
      />

      <MainLayout>
        <div className="editorial-page">
          <section className="editorial-page__intro" aria-labelledby="skills-compat-title">
            <PageIntro
              index="—"
              label="Page Reorganized"
              title="Skills content has moved."
              titleId="skills-compat-title"
              lead="To keep technical foundations grounded alongside academic context, the content from this earlier page now lives inside About and Experience & Achievements. This URL remains active for saved bookmarks."
            />
          </section>

          <hr className="editorial-page__rule" />

          <section className="editorial-page__section" aria-label="Updated destinations">
            <div className="editorial-compat-grid">
              <Link href="/about#foundation-heading" className="editorial-related__link editorial-compat-card">
                <span className="editorial-related__label">Technical Foundation</span>
                <h2>About</h2>
                <p>
                  Programming languages, core technical areas, engineering approach, academic
                  background, and student chapter leadership.
                </p>
                <span className="editorial-inline-link">
                  Go to About
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Link>

              <Link href="/achievements#credentials-heading" className="editorial-related__link editorial-compat-card">
                <span className="editorial-related__label">Certifications &amp; Programmes</span>
                <h2>Experience &amp; Achievements</h2>
                <p>
                  Internships, ACM India Winter School 2026, competition recognition, completed
                  certifications, and workshops.
                </p>
                <span className="editorial-inline-link">
                  Go to Achievements
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>
        </div>
      </MainLayout>
    </>
  );
}
