import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import SeoHead from "@/components/SeoHead";
import PageIntro from "@/components/editorial/PageIntro";
import SectionHeader from "@/components/editorial/SectionHeader";
import ContactMessagePanel from "@/components/ContactMessagePanel";
import { contactLinks } from "@/data/contact";
import { siteConfig } from "@/utils/siteConfig";

const primaryChannels = contactLinks.filter(
  (item) => item.name === "Email" || item.name === "GitHub" || item.name === "LinkedIn"
);

const channelMeta: Record<string, { icon: typeof Mail; label: string; note: string }> = {
  Email: {
    icon: Mail,
    label: "Direct",
    note: "Best for project discussions, academic outreach, and structured messages.",
  },
  GitHub: {
    icon: Github,
    label: "Code",
    note: "Browse repositories, commit history, documentation, and active development work.",
  },
  LinkedIn: {
    icon: Linkedin,
    label: "Professional",
    note: "Useful for networking, internships, student chapter work, and opportunities.",
  },
};

function getDisplayValue(url: string) {
  return url.replace("mailto:", "").replace("https://", "").replace("http://", "");
}

export default function Contact() {
  const canonicalUrl = `${siteConfig.url}contact/`;

  return (
    <>
      <SeoHead
        title="Get in Touch — Rishit Ghosh"
        description="Contact Rishit Ghosh for software engineering discussions, project collaboration, internships, and academic opportunities."
        canonicalUrl={canonicalUrl}
        ogType="website"
      />

      <MainLayout>
        <div className="editorial-page editorial-contact-page">
          {/* Intro */}
          <section className="editorial-page__intro" aria-labelledby="contact-title">
            <PageIntro
              index="—"
              label="Contact"
              title="Get in Touch"
              titleId="contact-title"
              lead="Open to engineering discussions, project collaborations, internship opportunities, and thoughtful technical feedback."
              secondaryLead="Use the direct channels below or send a message through the static-compatible form."
            />
          </section>

          <hr className="editorial-page__rule" />

          {/* 01 — Direct Contact */}
          <section className="editorial-page__section" aria-labelledby="channels-heading">
            <SectionHeader
              index="01"
              label="Direct Channels"
              title="Reach out directly"
              headingId="channels-heading"
            />

            <ul className="editorial-contact-channels">
              {primaryChannels.map((channel) => {
                const meta = channelMeta[channel.name];
                const Icon = meta.icon;
                const isMail = channel.url.startsWith("mailto:");

                return (
                  <li key={channel.name} className="editorial-contact-channel">
                    <div className="editorial-contact-channel__meta">
                      <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>{meta.label}</span>
                    </div>

                    <div className="editorial-contact-channel__body">
                      <h3 className="editorial-contact-channel__name">{channel.name}</h3>
                      <p className="editorial-contact-channel__note">{meta.note}</p>
                    </div>

                    <div className="editorial-contact-channel__action">
                      <a
                        href={channel.url}
                        className="editorial-inline-link editorial-inline-link--strong"
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noopener noreferrer"}
                        aria-label={`${channel.name}: ${getDisplayValue(channel.url)}`}
                      >
                        {getDisplayValue(channel.url)}
                        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <hr className="editorial-page__rule" />

          {/* 02 — Contact Form */}
          <section className="editorial-page__section" aria-labelledby="contact-message-title">
            <SectionHeader
              index="02"
              label="Message Form"
              title="Send a message"
              headingId="contact-message-title"
            />

            <ContactMessagePanel />
          </section>

          <hr className="editorial-page__rule" />

          {/* 03 — Restrained Closing */}
          <section className="editorial-contact-closing" aria-labelledby="contact-closing-heading">
            <h2 id="contact-closing-heading" className="editorial-contact-closing__title">
              Before reaching out, you may also want to review recent work or background.
            </h2>
            <div className="editorial-contact-closing__links">
              <Link href="/projects" className="editorial-inline-link">
                Projects archive
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/achievements" className="editorial-inline-link">
                Experience &amp; Achievements
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/about" className="editorial-inline-link">
                About
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </MainLayout>
    </>
  );
}
