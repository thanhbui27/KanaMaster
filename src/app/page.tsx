import { HomeScreen } from "@/components/home-screen";
import { getLessonSummaries } from "@/lib/minna/server";
import { kanjiEntries } from "@/lib/kanji";
import "./home.css";

export default function Home() {
  return <HomeScreen minnaLessons={getLessonSummaries()} n5KanjiIds={kanjiEntries.filter(e => e.level === "N5").map(e => e.id)} />;
}
