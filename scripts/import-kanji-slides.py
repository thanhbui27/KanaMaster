"""Import local Kanji PPTX text in numbered chapter order, preserving curated entries.

Usage: python scripts/import-kanji-slides.py C:/Users/THANHBN/Downloads/slide
Only Python's standard library is needed. Source decks are never modified.
"""
import json
import re
import sys
import unicodedata
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / 'src/data/kanji'
NS = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main'}


def write(name, data):
    (ROOT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def read(name):
    return json.loads((ROOT / name).read_text(encoding='utf-8'))


def main(folder):
    decks, chapters, seen = [], [], set()
    for file in sorted((p for p in Path(folder).glob('*.pptx') if 'kanji' in p.name.lower()), key=lambda p: int(re.match(r'\d+', p.name)[0])):
        chapter = int(re.match(r'\d+', file.name)[0])
        slides = []
        with zipfile.ZipFile(file) as archive:
            names = sorted((n for n in archive.namelist() if re.fullmatch(r'ppt/slides/slide\d+\.xml', n)), key=lambda n: int(re.search(r'slide(\d+)', n)[1]))
            for i, name in enumerate(names):
                root = ET.fromstring(archive.read(name))
                text = [''.join(t.text or '' for t in p.findall('.//a:t', NS)).strip() for p in root.findall('.//a:p', NS)]
                slides.append({'slide': i + 1, 'text': [unicodedata.normalize('NFC', s) for s in text if s]})
        decks.append({'chapter': chapter, 'file': file.name, 'slides': slides})
        target = f'chapter-{chapter:02}.json'
        existing = {e['kanji']: e for e in read(target)} if (ROOT / target).exists() else {}
        entries = []
        for index, slide in enumerate(slides):
            if 'Cách viết' not in slide['text']:
                continue
            glyphs = [t for t in slide['text'] if re.fullmatch(r'[\u3400-\u9fff]', t)]
            assert len(glyphs) == 1, (file.name, slide['slide'], glyphs)
            glyph = glyphs[0]
            assert glyph not in seen, f'Duplicate {glyph}'
            seen.add(glyph)
            intro, example = slides[index - 1], slides[index + 1]
            text = '\n'.join(intro['text'])
            kun = re.search(r'KUN\s*:\s*(.*?)\s*ON\s*:', text, re.S)
            on = re.search(r'ON\s*:\s*([ァ-ヿー、・\s-]+)', text)
            assert kun and on, (glyph, text)
            meaning = []
            for j, t in enumerate(slide['text']):
                if t.startswith('Ý nghĩa:'):
                    meaning.append(t.split(':', 1)[1].strip())
                    for more in slide['text'][j + 1:]:
                        if more == 'Cách viết' or re.fullmatch(r'[\u3400-\u9fff]', more):
                            break
                        meaning.append(more)
                    break
            han = existing[glyph]['hanViet'] if glyph in existing else next(t for t in slide['text'] if re.search(r'[A-Za-zÀ-ỹ]', t) and t[0].isupper() and t != 'Cách viết' and not t.startswith('Ý nghĩa:') and not t.startswith('('))
            meaning = [t for t in meaning if t != han]
            after = intro['text'][next(j for j,t in enumerate(intro['text']) if 'CÁCH NHỚ' in t.upper()) + 1:]
            mnemonic = [t for t in after if len(t.split()) > 1 and t != han and not t.startswith('Ý nghĩa:') and not (t.isupper() and not re.search(r'[\u3400-\u9fff]',t))]
            normalize = lambda s: re.sub(r'\s+', '', s)
            kun_lines = [normalize(line) for line in kun[1].splitlines() if normalize(line)]
            kun_reading = ''.join(line + ('、' if i < len(kun_lines)-1 and not line.endswith('、') else '') for i,line in enumerate(kun_lines))
            entry = existing.get(glyph) or {'id': f'ch{chapter:02}-{len(entries)+1:02}', 'chapter': chapter, 'order': len(entries)+1, 'kanji': glyph, 'hanViet': han.upper(), 'meaning': ' '.join(meaning), 'kunyomi': kun_reading, 'onyomi': normalize(on[1]), 'mnemonicText': mnemonic, 'introText': intro['text'], 'exampleText': example['text'], 'source': {'file': file.name, 'slides': [intro['slide'],slide['slide'],example['slide']]}}
            answers = []
            for s in slides:
                for line in s['text']:
                    match = re.fullmatch(r'\s*(.+?)[（(]([ぁ-ゖァ-ヿー\s]+)[）)]\s*[:：]\s*(.+)', line)
                    if match and glyph in match[1]:
                        word = re.search(r'[\u3400-\u9fffぁ-ヿ].*', match[1])[0].strip()
                        item = {'word':word,'reading':normalize(match[2]),'meaning':match[3].strip(),'slide':s['slide']}
                        if not any(a['word'] == item['word'] for a in answers): answers.append(item)
            entry['slideExamples'] = answers
            entries.append(entry)
        write(target, entries)
        chapters.append({'chapter':chapter,'title':f'Chương {chapter}','file':target,'count':len(entries),'kanji':[e['kanji'] for e in entries]})
    write('index.json', chapters)
    write('slides.json', decks)
    levels = read('jlpt-levels.json')
    # Keep one study level per character and put source chapters before dictionary additions.
    ordered = [g for c in chapters for g in c['kanji']]
    levels['N5'] = ordered + [g for g in levels['N5'] if g not in seen]
    for level in ['N4','N3','N2','N1']:
        levels[level] = [g for g in levels[level] if g not in seen]
    write('jlpt-levels.json', levels)
    print(f'{len(decks)} chapters, {sum(len(d["slides"]) for d in decks)} slides, {len(seen)} source kanji, {len(levels["N5"])} N5 kanji')


if __name__ == '__main__':
    main(sys.argv[1])
