"use client";
import { useState } from "react";
import Image from "next/image";
import { bookLessons, bookSource } from "@/data/minna-book";

export function BookPages({ pages, label }: { pages: number[]; label: string }) {
  return <div className="n5-book-pages">{pages.map(page => <figure key={page}>
    <figcaption>{label} · trang sách {page - bookSource.pageOffset} · trang PDF {page} <a href={`/books/minna-1/${String(page).padStart(3, "0")}.webp`} target="_blank" rel="noreferrer">Mở lớn ↗</a></figcaption>
    <Image src={`/books/minna-1/${String(page).padStart(3, "0")}.webp`} alt={`${label}, trang sách ${page - bookSource.pageOffset}; mở ảnh lớn để đọc toàn bộ nội dung`} width={1274} height={1800} unoptimized loading="lazy" />
  </figure>)}</div>;
}

export function BookLessonPages({ lessonId }: { lessonId: number }) {
  const [part, setPart] = useState(0);
  const book = bookLessons.find(l => l.id === lessonId);
  if (!book) return null;
  const parts = [
    { title: "I. Từ vựng", offsets: [0,1] },
    { title: "II. Bản dịch & hội thoại", offsets: [2] },
    { title: `III. ${book.reference}`, offsets: [3] },
    { title: "IV. Giải thích ngữ pháp", offsets: [4,5] },
  ];
  return <section className="n5-book" aria-label={`Sách gốc bài ${lessonId}`}>
    <h3>Sách gốc · Bài {lessonId}</h3><p className="mn-muted">Đọc đủ từ vựng, mẫu câu, ví dụ, bản dịch hội thoại, từ tham khảo và chú thích. Bản chụp giữ nguyên nội dung sách; phần ôn tập trên web được trình bày riêng.</p>
    <div className="mn-segment n5-book-tabs">{parts.map((p,i) => <button key={p.title} aria-pressed={part === i} onClick={() => setPart(i)}>{p.title}</button>)}</div>
    <BookPages key={part} pages={parts[part].offsets.map(offset => book.firstPage + offset)} label={`Bài ${lessonId} · ${parts[part].title}`} />
    <p className="mn-footnote">Nguồn: {bookSource.title} · trang sách {book.firstPage - bookSource.pageOffset}–{book.firstPage + 5 - bookSource.pageOffset}.</p>
  </section>;
}
