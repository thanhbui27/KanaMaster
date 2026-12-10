import { bookLessons, bookVocabulary } from "../../data/minna-book";
import type { Lesson, Section } from "./types";

// Book topics absent as standalone sections in the Riki snapshot (zero-based indices).
const supplements: Record<number, number[]> = { 2: [5,6], 5: [6], 6: [7], 8: [7], 11: [1], 12: [5], 14: [6], 16: [3] };
export function addBookSupplements(lesson: Lesson): Lesson {
  const book = bookLessons.find(b => b.id === lesson.id);
  if (!book) return lesson;
  const grammar: Section[] = (supplements[lesson.id] ?? []).map(index => {
    const point = book.grammar[index];
    const text = `${point.explanation}\n${point.example}\n${point.translation}`;
    return { id: `book-${lesson.id}-${index + 1}`, title: point.title, kind: "grammar", text,
      blocks: [{ type: "text", text: point.explanation }, { type: "text", text: point.example }, { type: "text", text: point.translation }, { type: "text", text: `Đối chiếu Minna tập 1, trang sách ${book.firstPage - 15}–${book.firstPage - 14}. Ví dụ ôn tập được biên soạn mới.` }],
      ruby: [], media: [], links: [] };
  });
  const vocabulary = (bookVocabulary[lesson.id]?.trim().split("\n") ?? []).map((line, i) => {
    const [kana, kanji, meaning, offset] = line.split("|").map(s => s.trim());
    return { id: `${lesson.id}-book-word-${i + 1}`, kana, kanji, meaning, sourcePage: book.firstPage + Number(offset) - 19 };
  });
  return { ...lesson, vocabulary: [...lesson.vocabulary, ...vocabulary], grammar: [...lesson.grammar, ...grammar] };
}
