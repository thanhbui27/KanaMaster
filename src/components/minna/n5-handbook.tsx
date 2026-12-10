"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { bookLessons, bookAppendices, bookSource } from "@/data/minna-book";
import type { Lesson } from "@/lib/minna/types";
import type { KanjiEntry } from "@/lib/kanji-shared";
import { BookPages, BookLessonPages } from "./book-pages";
import { SectionContent } from "./content";

type Deck = { chapter: number; file: string; slides: { slide: number; text: string[] }[] };
const searchable = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").toLowerCase();
export function N5Handbook({ lessons, kanji, decks }: { lessons: Lesson[]; kanji: KanjiEntry[]; decks: Deck[] }) {
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState(1);
  const [chapter, setChapter] = useState(1);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const sync = () => { const match = window.location.hash.match(/^#lesson-(\d+)$/); if (match && Number(match[1]) <= 25 && Number(match[1]) > 0) { setActive(Number(match[1])); setTab(0); } };
    sync(); window.addEventListener("hashchange", sync); return () => window.removeEventListener("hashchange", sync);
  }, []);
  const needle = searchable(query.trim());
  const matches = (s: string) => searchable(s).includes(needle);
  const book = bookLessons[active - 1];
  const current = lessons[active - 1];
  const visibleLessons = bookLessons.filter(l => matches(`${l.id} ${l.title} ${l.reference} ${l.grammar.map(g => `${g.title} ${g.explanation} ${g.example} ${g.translation}`).join(" ")}`));
  const words = lessons.flatMap(l => l.vocabulary.map(w => ({ ...w, lesson: l.id }))).filter(w => matches(`${w.kana} ${w.kanji} ${w.meaning} ${w.lesson}`));
  const visibleKanji = kanji.filter(e => matches(`${e.kanji} ${e.hanViet} ${e.meaning} ${e.kunyomi} ${e.onyomi}`));
  const deck = decks.find(d => d.chapter === chapter)!;
  return <>
    <Link className="mn-breadcrumb" href="/minna"><ArrowLeft size={16} /> Minna no Nihongo</Link>
    <header className="n5-hero"><span className="mn-kicker">SỔ TAY N5 · MINNA TẬP 1</span><h1>Tổng hợp kiến thức <em>N5</em></h1><p>Học theo 25 bài, tra nhanh ngữ pháp và từ vựng, đọc lại từng trang sách và ôn Kanji theo đúng 14 chương slide.</p><div className="mn-card-counts"><span>25 bài học</span><span>{bookLessons.reduce((n,l) => n + l.grammar.length, 0)} mục ngữ pháp theo sách</span><span>{kanji.length} Kanji</span></div></header>
    <nav className="mn-tabs" aria-label="Nội dung tổng hợp N5">{["Theo bài & ngữ pháp", "Tra từ vựng", "Kanji & slide", "Nền tảng & phụ lục"].map((title,i) => <button key={title} aria-current={tab === i ? "page" : undefined} onClick={() => { setTab(i); setQuery(""); }}>{title}</button>)}</nav>
    <label className="mn-search n5-search"><Search size={18} /><input aria-label="Tìm kiến thức N5" value={query} onChange={e => setQuery(e.target.value)} placeholder={tab === 1 ? "Tìm kana, Kanji, nghĩa hoặc số bài…" : "Tìm chủ điểm, cấu trúc, ví dụ hoặc nghĩa…"} /></label>
    {tab === 0 && <div className="n5-layout"><aside className="n5-lesson-nav" aria-label="25 bài N5">{visibleLessons.map(l => <a key={l.id} href={`#lesson-${l.id}`} aria-current={active === l.id ? "page" : undefined} onClick={() => setActive(l.id)}><b>{String(l.id).padStart(2,"0")}</b><span>{l.title}<small>{l.grammar.length} mục · trang sách {l.firstPage - 19}–{l.firstPage - 14}</small></span></a>)}{!visibleLessons.length && <p>Không tìm thấy chủ điểm.</p>}</aside><section id={`lesson-${active}`} className="n5-lesson-content"><div className="mn-heading"><div><span className="mn-kicker">BÀI {active}</span><h2>{book.title}</h2></div><Link className="mn-button" href={`/minna/${active}`}>Học & luyện tập <ArrowRight size={16} /></Link></div>
      <p className="mn-muted">Từ tham khảo: {book.reference}. Mỗi mục dưới đây có giải thích ôn tập và ví dụ mới; phần sách gốc bên dưới giữ đầy đủ nội dung và chú thích.</p>
      <div className="mn-grammar-list">{book.grammar.filter(g => matches(`${book.id} ${book.title} ${book.reference} ${g.title} ${g.explanation} ${g.example} ${g.translation}`)).map(g => <article key={g.title} className="n5-point"><h3 lang="ja">{g.title}</h3><p>{g.explanation}</p><blockquote><span lang="ja">{g.example}</span><span>{g.translation}</span></blockquote></article>)}</div>
      <details className="n5-extra"><summary><BookOpen size={18} /> Giải thích bổ sung từ bài học trên web ({current.grammar.length} mục)</summary>{current.grammar.map(s => <section key={s.id}><h3>{s.title}</h3><SectionContent section={s} /></section>)}</details>
      <BookLessonPages key={active} lessonId={active} />
    </section></div>}
    {tab === 1 && <section><p className="mn-muted">{words.length} mục từ trong dữ liệu học của 25 bài. Đây là bảng tra hiện có trên web; toàn bộ danh sách từ, cách nói và từ tham khảo của sách nằm ở “Theo bài” → “Sách gốc”, kể cả các mục chưa tách thành flashcard.</p><div className="mn-table-wrap"><table><thead><tr><th>Bài</th><th>Kana</th><th>Kanji</th><th>Nghĩa</th></tr></thead><tbody>{words.map(w => <tr key={w.id}><td><Link href={`/minna/${w.lesson}`}>{w.lesson}</Link></td><td lang="ja">{w.kana}</td><td lang="ja">{w.kanji}</td><td>{w.meaning}</td></tr>)}</tbody></table></div>{!words.length && <p className="mn-empty">Không tìm thấy từ.</p>}</section>}
    {tab === 2 && <section><div className="mn-heading"><h2>Kanji theo tài liệu học</h2><Link href="/kanji" className="mn-button primary">Flashcard & kiểm tra <ArrowRight size={16} /></Link></div><p className="mn-muted">161 chữ theo thứ tự chương 1–14 và 13 chữ bổ sung. Nhãn N5 theo lộ trình tài liệu này; một số chữ trong slide thuộc mức cao hơn ở các bộ từ điển khác.</p><div className="n5-kanji-grid">{visibleKanji.map(e => <article key={e.id}><strong lang="ja">{e.kanji}</strong><b>{e.hanViet}</b><span>{e.meaning}</span><small lang="ja">Kun: {e.kunyomi}<br />On: {e.onyomi}</small><small>{e.chapter ? `Chương ${e.chapter} · chữ ${e.order}` : "Bổ sung"}</small></article>)}</div><h3>Đọc toàn bộ nội dung slide theo chương</h3><label className="n5-chapter">Chương <select value={chapter} onChange={e => setChapter(Number(e.target.value))}>{decks.map(d => <option key={d.chapter} value={d.chapter}>{d.chapter} · {d.slides.length} slide</option>)}</select></label><p className="mn-muted">{deck.file}. Giữ toàn bộ chữ trích từ slide, gồm ví dụ, cách nhớ, câu hỏi và đáp án có sẵn. Các dòng furigana trong slide có thể được tách riêng; hình vẽ và hiệu ứng PowerPoint không nằm trong bản chữ.</p><div className="n5-slide-list">{deck.slides.filter(s => matches(s.text.join(" "))).map(s => <details key={s.slide}><summary>Slide {s.slide} · {s.text.slice(0,2).join(" · ")}</summary><div>{s.text.map((t,i) => <p key={i}>{t}</p>)}</div></details>)}</div></section>}
    {tab === 3 && <section><p className="mn-muted">Các bảng và phần giải thích cuối sách được giữ đủ từng trang. <Link href="/minna/notes">Mở sổ tay số đếm, trợ số từ và chia động từ có phiên âm →</Link></p>{bookAppendices.filter(a => matches(`${a.title} ${a.description}`)).map(a => <details className="n5-extra" key={a.id}><summary>{a.title}</summary><p>{a.description}</p><BookPages pages={a.pages} label={a.title} /></details>)}</section>}
    <footer className="mn-footnote n5-source">Nguồn đối chiếu: {bookSource.title}, bản PDF 201 trang do bạn cung cấp. Nội dung học: trang sách 2–181 (PDF 21–200); 25 bài ở trang 10–159. Kanji: {decks.length} tệp PowerPoint theo thứ tự số chương, {decks.reduce((n,d) => n + d.slides.length,0)} slide. Phần ôn tập được biên soạn lại; bản chụp là nguồn đọc đầy đủ khi cần kiểm tra cách diễn đạt chính xác.</footer>
  </>;
}
