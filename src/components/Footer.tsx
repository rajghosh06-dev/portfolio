import Link from "next/link";
import { contactLinks } from "@/data/contact";

const footerPages = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

const primaryExternal = contactLinks.filter((item) =>
  item.name === "Email" || item.name === "GitHub" || item.name === "LinkedIn"
);

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__identity">
          <p className="site-footer__name">Rishit Ghosh</p>
          <p className="site-footer__meta">
            B.Tech CSE (AI &amp; ML) · Geethanjali College of Engineering and Technology, Hyderabad
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          <ul className="site-footer__list">
            {footerPages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="site-footer__link">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="site-footer__list">
            {primaryExternal.map((item) => {
              const isMail = item.url.startsWith("mailto:");
              return (
                <li key={item.name}>
                  <a
                    href={item.url}
                    className="site-footer__link"
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copyright">
          © {new Date().getFullYear()} Rishit Ghosh. Built with Next.js static export.
        </p>
      </div>
    </footer>
  );
}
