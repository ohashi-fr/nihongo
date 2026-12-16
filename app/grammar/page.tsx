import { Suspense } from "react";
import type { Metadata } from "next";
import GrammarClient, { type GrammarModule } from "@/components/grammar/GrammarClient";
import { groups, socle, checklist } from "@/content/grammar/grammar-data";
import { groupsBeginner1 } from "@/content/grammar/grammar-beginner1";
import { groupsBeginner1B } from "@/content/grammar/grammar-beginner1-part2";
import { groupsL4L5, checklistL4L5 } from "@/content/grammar/grammar-l4l5";
import { groupsBeginner2L45 } from "@/content/grammar/grammar-beginner2-l4l5";
import { groupsBeginner2L6 } from "@/content/grammar/grammar-beginner2-l6";
import { recapBeginner2L13, recapBeginner2L46 } from "@/content/grammar/grammar-recap";

export const metadata: Metadata = {
  title: "Grammar — Nihongo",
};

const modules: GrammarModule[] = [
  {
    id: "b2-l4-l5",
    tabLabel: "Beginner 2 · Lessons 4–5–6",
    subtitleLabel: "Beginner 2 · Lessons 4–5–6",
    groups: [...groupsBeginner2L45, ...groupsBeginner2L6],
    recap: recapBeginner2L46,
    numericLinks: false,
    quizzes: ["b2l45", "b2l46"],
  },
  {
    id: "b1-l1-l2",
    tabLabel: "Beginner 2 · Lessons 1–2–3",
    subtitleLabel: "Beginner 2 · Lessons 1–2–3",
    groups: [...groupsBeginner1, ...groupsBeginner1B],
    recap: recapBeginner2L13,
    numericLinks: false,
    quizzes: ["particles", "part2"],
  },
  {
    id: "l1-l3",
    tabLabel: "Beginner 1 · Lessons 1–3",
    subtitleLabel: "Beginner 1 · Lessons 1–3",
    groups,
    socle,
    checklist,
    quizzes: ["mcq", "exam"],
  },
  {
    id: "l4-l5",
    tabLabel: "Beginner 1 · Lessons 4–5–6",
    subtitleLabel: "Beginner 1 · Lessons 4–5–6",
    groups: groupsL4L5,
    checklist: checklistL4L5,
    quizzes: ["training", "challenge", "kimatsu"],
  },
];

export default function GrammarPage() {
  return (
    <section>
      <Suspense fallback={null}>
        <GrammarClient modules={modules} />
      </Suspense>
    </section>
  );
}
