import { Suspense } from "react";
import type { Metadata } from "next";
import GrammarClient, { type GrammarModule } from "@/components/grammar/GrammarClient";
import { groupsKeigo } from "@/content/keigo/keigo-data";

export const metadata: Metadata = {
  title: "Keigo — Nihongo",
};

const modules: GrammarModule[] = [
  {
    id: "keigo",
    tabLabel: "Keigo",
    subtitleLabel: "Keigo",
    groups: groupsKeigo,
    numericLinks: false,
    quizzes: ["keigo"],
  },
];

export default function KeigoPage() {
  return (
    <section>
      <Suspense fallback={null}>
        <GrammarClient
          modules={modules}
          basePath="/keigo"
          kicker="Reference"
          title="Keigo けいご"
          subtitle="Respectful (そんけいご) and humble (けんじょうご) verbs — test yourself on uchi vs yoso, then check the reference table."
        />
      </Suspense>
    </section>
  );
}
