import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";

export default function ResearchCompatibility() {
  return (
    <>
      <SeoHead
        title="Research (Moved) — Rishit Ghosh"
        description="This former Research & Learning page has been reorganized into Experience & Achievements (programmes, recognition, certifications) and Projects."
        robots="noindex,follow"
      />

      <MainLayout>
        <div className="editorial-page">
          <section className="editorial-page__intro" aria-labelledby="research-compat-title">
            <PageIntro
              index="—"
              label="Page Reorganized"
              title="Research content has moved."
              titleId="research-compat-title"
              lead="To better reflect the broader software engineering and internship track record, the standalone Research & Learning page has been reorganized into Experience & Achievements and Projects. This URL remains active for saved bookmarks."
            />
          </section>

          <hr className="editorial-page__rule" />

          <section className="editorial-page__section" aria-label="Updated destinations">
            <div className="editorial-compat-grid">
              <Link
                href="/achievements#winter-school-heading"
                className="editorial-related__link editorial-compat-card"
              >
                <span className="editorial-related__label">Programmes, Recognition &amp; Learning</span>
                <h2>Experience &amp; Achievements</h2>
                <p>
                  View internship experience, ACM India Winter School 2026, Research Paper Review
                  Competition (Second Place), leadership, certifications, and workshops.
                </p>
                <span className="editorial-inline-link">
                  Go to Achievements
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/projects#scientific-ml-winter-school"
                className="editorial-related__link editorial-compat-card"
              >
                <span className="editorial-related__label">Technical Work &amp; Project Overviews</span>
                <h2>Projects</h2>
                <p>
                  Explore the collaborative Scientific Machine Learning project inside the 2026
                  timeline alongside software engineering, AI/ML, and internship builds.
                </p>
                <span className="editorial-inline-link">
                  Go to Projects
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
