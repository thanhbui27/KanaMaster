/* eslint-disable @typescript-eslint/no-require-imports -- Standalone data-integrity runner. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { bookLessons, bookAppendices } = require('../src/data/minna-book.ts');
const { addBookSupplements } = require('../src/lib/minna/book.ts');
const { normalizeLesson } = require('../src/lib/minna/adapter.ts');
const { createQuiz } = require('../src/lib/minna/quiz.ts');
const root = path.join(__dirname, '..');
const covered = new Set();
assert.deepEqual(bookLessons.map(l => l.id), Array.from({ length: 25 }, (_, i) => i + 1));
let supplementCount = 0, addedWords = 0;
for (const book of bookLessons) {
  assert(book.title && book.reference);
  for (const point of book.grammar) {
    for (const [key, value] of Object.entries(point)) assert(value?.trim(), `Missing ${key}: lesson ${book.id}`);
    assert(/[ぁ-ヿ一-龯]/.test(point.example), `Missing Japanese example: lesson ${book.id}`);
  }
  for (let offset = 0; offset < 6; offset++) {
    assert(!covered.has(book.firstPage + offset), 'Overlapping book lessons');
    covered.add(book.firstPage + offset);
  }
  const raw = JSON.parse(fs.readFileSync(path.join(root, `src/data/minna-riki/lesson-${String(book.id).padStart(2, '0')}.json`), 'utf8'));
  const original = normalizeLesson(raw);
  const enriched = addBookSupplements(original);
  assert.deepEqual(enriched.vocabulary.slice(0, original.vocabulary.length), original.vocabulary, 'Vocabulary progress IDs preserved');
  assert.equal(new Set(enriched.vocabulary.map(w => w.id)).size, enriched.vocabulary.length);
  for (const word of enriched.vocabulary.slice(original.vocabulary.length)) {
    assert(word.kana && word.meaning && word.sourcePage >= book.firstPage - 19 && word.sourcePage <= book.firstPage - 18);
  }
  addedWords += enriched.vocabulary.length - original.vocabulary.length;
  for (const mode of ['ja-vi', 'vi-ja', 'kana-kanji', 'mixed']) {
    const quiz = createQuiz(enriched.vocabulary, mode, enriched.vocabulary.length, undefined, () => 0.5);
    assert(quiz.length > 0);
    for (const q of quiz) {
      assert(q.options.includes(q.answer));
      assert.equal(new Set(q.options).size, 4);
      assert(enriched.vocabulary.some(w => w.id === q.word.id));
    }
  }
  assert.deepEqual(enriched.exercises, original.exercises, 'Exercise/solution IDs preserved');
  assert.deepEqual(enriched.grammar.slice(0, original.grammar.length), original.grammar, 'Existing grammar and IDs preserved');
  assert.equal(new Set(enriched.grammar.map(s => s.id)).size, enriched.grammar.length);
  supplementCount += enriched.grammar.length - original.grammar.length;
}
for (const appendix of bookAppendices) for (const page of appendix.pages) {
  assert(!covered.has(page), `Overlapping appendix ${page}`); covered.add(page);
}
assert.deepEqual([...covered].sort((a,b) => a-b), Array.from({ length: 180 }, (_,i) => i+21), 'Every learning page is accessible');
for (const page of covered) {
  const buffer = fs.readFileSync(path.join(root, `public/books/minna-1/${String(page).padStart(3,'0')}.webp`));
  assert.equal(buffer.subarray(0,4).toString(), 'RIFF'); assert.equal(buffer.subarray(8,12).toString(), 'WEBP');
  assert(buffer.length > 1000, `Empty book page ${page}`);
}
const decks = JSON.parse(fs.readFileSync(path.join(root, 'src/data/kanji/slides.json'), 'utf8'));
assert.deepEqual(decks.map(d => d.chapter), Array.from({ length: 14 }, (_,i) => i+1));
assert.equal(decks.reduce((n,d) => n+d.slides.length, 0), 783);
let examples = 0;
for (const deck of decks) {
  assert.deepEqual(deck.slides.map(s => s.slide), Array.from({ length: deck.slides.length }, (_,i) => i+1));
  const entries = JSON.parse(fs.readFileSync(path.join(root, `src/data/kanji/chapter-${String(deck.chapter).padStart(2,'0')}.json`), 'utf8'));
  for (const entry of entries) {
    assert.equal(entry.source.file, deck.file);
    for (const slide of entry.source.slides) assert(deck.slides[slide-1], `Invalid source slide ${slide}`);
    assert(entry.introText.length && entry.exampleText.length);
    for (const example of entry.slideExamples) {
      assert(example.word.includes(entry.kanji)); assert(example.reading && example.meaning);
      assert(!/^\d/.test(example.word), `Quiz prefix in word: ${example.word}`);
      assert(deck.slides[example.slide - 1].text.some(t => t.includes(example.word) && t.includes(example.meaning)), 'Example traceable to source');
      examples++;
    }
  }
}
console.log(`PASS: 25 lessons, ${bookLessons.reduce((n,l)=>n+l.grammar.length,0)} book grammar topics, ${supplementCount} added sections, ${addedWords} added words/expressions, 180/180 source pages, 14 decks / 783 slides, ${examples} structured Kanji examples.`);
