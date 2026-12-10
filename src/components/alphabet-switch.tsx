"use client";

import type { KanaScript } from "@/data/kana";

export function AlphabetSwitch({ value, onChange, compact = false }: {
  value: KanaScript;
  onChange: (script: KanaScript) => void;
  compact?: boolean;
}) {
  return <div className={`track-switch${compact ? " compact" : ""}`} role="group" aria-label="Chọn bảng chữ">
    {(["hiragana", "katakana"] as const).map(script => <button
      key={script}
      type="button"
      className={value === script ? "active" : ""}
      aria-pressed={value === script}
      onClick={() => onChange(script)}
    ><span lang="ja">{script === "hiragana" ? "ひ" : "カ"}</span> {script === "hiragana" ? "Hiragana" : "Katakana"}</button>)}
  </div>;
}
