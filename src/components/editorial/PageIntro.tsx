import type { ReactNode } from "react";

type PageIntroProps = {
  index: string;
  label: string;
  title: string;
  lead: ReactNode;
  secondaryLead?: ReactNode;
  titleId?: string;
};

export default function PageIntro({
  index,
  label,
  title,
  lead,
  secondaryLead,
  titleId = "page-title",
}: PageIntroProps) {
  return (
    <header className="editorial-intro">
      <p className="editorial-intro__eyebrow">
        <span className="editorial-intro__index">{index}</span>
        <span className="editorial-intro__sep" aria-hidden="true"> / </span>
        <span>{label}</span>
      </p>
      <h1 id={titleId} className="editorial-intro__title">
        {title}
      </h1>
      <p className="editorial-intro__lead">{lead}</p>
      {secondaryLead ? <p className="editorial-intro__lead editorial-intro__lead--secondary">{secondaryLead}</p> : null}
    </header>
  );
}
