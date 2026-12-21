import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";

const recoveryLinks = [
  { href: "/", label: "Home", desc: "Return to the portfolio introduction and selected work." },
  { href: "/projects", label: "Projects", desc: "Browse the project archive and detailed project overviews." },
  { href: "/achievements", label: "Experience & Achievements", desc: "View internships, programmes, recognition, and certifications." },
  { href: "/contact", label: "Contact", desc: "Reach out directly or send a message through the contact form." },
];

export default function Custom404() {
  return (
    <>
      <SeoHead
        title="Page not found — Rishit Ghosh"
        description="The requested page could not be found in Rishit Ghosh's portfolio."
        robots="noindex,follow"
      />

      <MainLayout>
        <div className="editorial-page">
          <section className="editorial-page__intro" aria-labelledby="not-found-title">
            <PageIntro
              index="404"
              label="Not Found"
              title="Page not found."
              titleId="not-found-title"
              lead="The URL you followed does not exist or may have moved during the Portfolio V3 reorganization. Use one of the primary destinations below to continue."
            />
          </section>

          <hr className="editorial-page__rule" />

          <section className="editorial-page__section" aria-label="Primary destinations">
            <ul className="editorial-not-found-grid">
              {recoveryLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="editorial-related__link editorial-compat-card">
                    <span className="editorial-related__label">{item.href === "/" ? "Index" : item.href.replace("/", "")}</span>
                    <h2>{item.label}</h2>
                    <p>{item.desc}</p>
                    <span className="editorial-inline-link">
                      Open {item.label}
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </MainLayout>
    </>
  );
}
