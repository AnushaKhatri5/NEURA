import type { Chapter } from "../components/Bookshelf";

export default function ChapterPage({
  chapter,
  onBack,
}: {
  chapter: Chapter;
  onBack: () => void;
}) {
  return (
    <article className="chapter">
      <button type="button" onClick={onBack}>
        ← Back to shelf
      </button>
      <p>Chapter {chapter.number}</p>
      <h1>{chapter.title}</h1>
      <p>Chapter content goes here.</p>
    </article>
  );
}
