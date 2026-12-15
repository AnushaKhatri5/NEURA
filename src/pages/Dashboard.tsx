import { useState } from "react";
import ChapterPage from "./ChapterPage";
import type { Chapter } from "../components/Bookshelf";
import StatsGrid from "../components/StatGrid";
import MasteryByConcept from "../components/MasterByConcept";
import RecommendedNext from "../components/RecommendedNext";
import Hero from "../components/Hero";
import Greeting from "../components/Greetings";

export default function Dashboard() {
  const [chapter, setChapter] = useState<Chapter | null>(null);

  if (chapter)
    return <ChapterPage chapter={chapter} onBack={() => setChapter(null)} />;
  return (
    <div className="db">
      <Greeting />
      <Hero onOpenChapter={setChapter} />
      <StatsGrid />
      <div className="db-lower">
        <MasteryByConcept />
        <RecommendedNext />
      </div>
    </div>
  );
}
