import { useState } from "react";

export type Chapter = {
  number: number;
  title: string;
  color: string;
  dark?: boolean;
  mastery?: number;
};

const chapters: Chapter[] = [
  { number: 1, title: "Introduction", color: "#f5a9c4" },
  { number: 2, title: "ER Model", color: "#3f6b4a", dark: true },
  {
    number: 3,
    title: "Relational Model",
    color: "#2f4a63",
    dark: true,
    mastery: 20,
  },
  {
    number: 4,
    title: "Keys & Constraints",
    color: "#c2410c",
    dark: true,
    mastery: 93,
  },
  { number: 5, title: "Relational Algebra", color: "#3b3b38", dark: true },
  { number: 6, title: "SQL", color: "#f5a9c4" },
  {
    number: 7,
    title: "Functional Dependencies",
    color: "#d9534a",
    mastery: 35,
  },
  { number: 8, title: "Normalisation", color: "#1f4f8f", dark: true },
  { number: 9, title: "Transactions", color: "#d8d8d4" },
  { number: 10, title: "Concurrency", color: "#e0a83a" },
  { number: 11, title: "Indexing", color: "#3a1610", dark: true },
];

type Props = { current?: number; onOpen?: (chapter: Chapter) => void };

export default function Bookshelf({ current = 3, onOpen }: Props) {
  const [opening, setOpening] = useState<Chapter | null>(null);

  return (
    <>
      <div className="shelf">
        {chapters.map((c, i) => (
          <button
            key={c.number}
            type="button"
            className={c.number === current ? "book current" : "book"}
            style={{
              background: c.color,
              color: c.dark ? "#fff" : "#1f1a18",
              height: c.number === current ? 270 : 230 + ((i * 37) % 80),
            }}
            aria-label={`Open chapter ${c.number}: ${c.title}`}
            onClick={() => setOpening(c)}
          >
            <small>{c.mastery !== undefined ? `${c.mastery}%` : ""}</small>
            <span>{c.title}</span>
            <small>{c.number}</small>
          </button>
        ))}
      </div>

      {opening && (
        <div className="opener">
          <div className="opener-book">
            <div className="opener-page">
              <p>Chapter {opening.number}</p>
              <h2>{opening.title}</h2>
            </div>
            <div
              className="opener-cover"
              style={{
                background: opening.color,
                color: opening.dark ? "#fff" : "#1f1a18",
              }}
              onAnimationEnd={() => {
                onOpen?.(opening);
                setOpening(null);
              }}
            >
              {opening.title}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
