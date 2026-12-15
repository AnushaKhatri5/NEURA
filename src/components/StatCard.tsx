import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string | number;
  caption?: string;
  icon?: ReactNode;
};

function BarChartIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
    >
      <path d="M1 20.5h22M4 20V9M10.5 20V3M17 20v-8" />
    </svg>
  );
}

export default function StatCard({
  label,
  value,
  caption,
  icon = <BarChartIcon />,
}: StatCardProps) {
  return (
    <article className="stat-card">
      <header className="stat-head">
        <h3 className="stat-label">{label}</h3>
        <span className="stat-icon">{icon}</span>
      </header>
      <p className="stat-value">{value}</p>
      {caption && <p className="stat-caption">{caption}</p>}
    </article>
  );
}
