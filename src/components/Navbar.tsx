"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Menu, X } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const isActive = (href: string) => {
    const currentPath = router.pathname.replace(/\/$/, "") || "/";
    const targetPath = href.replace(/\/$/, "") || "/";
    return currentPath === targetPath;
  };

  return (
    <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""}`.trim()}>
      <div className="site-header__inner">
        <Link
          href="/"
          className="site-header__brand"
          onClick={() => setIsOpen(false)}
          aria-label="Rishit Ghosh — Home"
        >
          <svg
            className="site-header__brand-mark"
            viewBox="0 0 82 52"
            width="28"
            height="18"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="site-header__brand-stroke"
              d="M10 42V10H27C33.5 10 38 14.1 38 20C38 25.9 33.5 30 27 30H10M24 30L37 42"
            />
            <path
              className="site-header__brand-stroke"
              d="M72 19.5C69.7 13.8 64.4 10 57.8 10C48.5 10 41.6 16.9 41.6 26C41.6 35.1 48.5 42 57.8 42C63.4 42 68 39.7 71.2 35.8V29.6H60.2"
            />
          </svg>
          <span className="site-header__wordmark">Rishit Ghosh</span>
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          <ul className="site-header__links">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`site-header__link ${active ? "site-header__link--active" : ""}`.trim()}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <DarkModeToggle className="site-header__theme" />
          <button
            type="button"
            className="site-header__menu-button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-primary-nav"
          >
            {isOpen ? <X size={20} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.75} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-primary-nav"
          className="site-header__mobile-menu"
          aria-label="Mobile navigation"
        >
          <ul className="site-header__mobile-list">
            <li>
              <Link
                href="/"
                className={`site-header__mobile-link ${isActive("/") ? "site-header__mobile-link--active" : ""}`.trim()}
                aria-current={isActive("/") ? "page" : undefined}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`site-header__mobile-link ${active ? "site-header__mobile-link--active" : ""}`.trim()}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
