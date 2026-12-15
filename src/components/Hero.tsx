import { useEffect, useState } from "react";
import { getHeroData, type HeroData } from "../data/hero";
import Bookshelf, { type Chapter } from "./Bookshelf";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function Hero({
  onOpenChapter,
}: {
  onOpenChapter?: (chapter: Chapter) => void;
}) {
  const [data, setData] = useState<HeroData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getHeroData()
      .then(setData)
      .catch(() => setError(true));
  }, []);

  if (error)
    return (
      <section className="shelf-hero">
        Couldn't load your chapters. Refresh to try again.
      </section>
    );
  if (!data) return <section className="shelf-hero">Loading...</section>;

  return (
    <section className="shelf-hero">
      <div className="shelf-panel">
        <p className="shelf-course">{data.course}</p>
        <h1>Your chapter shelf</h1>
        <Bookshelf onOpen={onOpenChapter} />
      </div>
    </section>
  );
}
