import type { ReactNode } from "react";
import StatCard from "./StatCard";
import Icon from "./Icon";

const stats: {
  label: string;
  value: string | number;
  caption: string;
  icon?: ReactNode;
}[] = [
  {
    label: "Average mastery",
    value: "46%",
    caption: "Estimated, not a verdict",
  },
  {
    label: "Evidence",
    value: 10,
    caption: "Across your concept map",
    icon: (
      <Icon d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
    ),
  },
  {
    label: "Answer accuracy",
    value: "70%",
    caption: "7 correct attempts",
    icon: <Icon d="M4 12.5l5 5L20 6.5" />,
  },
  {
    label: "Concepts ready",
    value: 4,
    caption: "of 11 at 70%+",
    icon: <Icon d="M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15" />,
  },
];

export default function StatsGrid() {
  return (
    <section className="db-stats">
      {stats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </section>
  );
}
