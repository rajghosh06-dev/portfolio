import type { ReactNode } from "react";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  headingId?: string;
  action?: ReactNode;
};

export default function SectionHeader({
  index,
  label,
  title,
  headingId,
  action,
}: SectionHeaderProps) {
  return (
    <div className="editorial-sec-head">
      <div>
        <p className="editorial-sec-head__index">
          <span>{index}</span>
          <span aria-hidden="true"> / </span>
          <span>{label}</span>
        </p>
        <h2 id={headingId} className="editorial-sec-head__title">
          {title}
        </h2>
      </div>
      {action ? <div className="editorial-sec-head__action">{action}</div> : null}
    </div>
  );
}
