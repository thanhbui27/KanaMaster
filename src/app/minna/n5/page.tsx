import type { Metadata } from "next";
import { N5Handbook } from "@/components/minna/n5-handbook";
import { getLesson } from "@/lib/minna/server";
import { kanjiEntries } from "@/lib/kanji";
import decks from "@/data/kanji/slides.json";

export const metadata: Metadata = { title: "Tổng hợp kiến thức N5", description: "25 bài Minna tập 1: ngữ pháp, từ vựng, bản dịch, kiến thức tham khảo, phụ lục và 14 chương Kanji theo tài liệu học." };
export default function N5Page() {
  const lessons = Array.from({ length: 25 }, (_, i) => getLesson(i + 1)!);
  return <N5Handbook lessons={lessons} kanji={kanjiEntries.filter(e => e.level === "N5")} decks={decks} />;
}
