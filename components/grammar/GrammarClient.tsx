"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type {
  ChecklistSection,
  Group,
  Notion,
  SocleSection,
} from "@/content/grammar/grammar-data";
import type { RecapSection } from "@/content/grammar/grammar-recap";
import { grammarQuizQuestions } from "@/content/grammar/grammar-quiz";
import { examQuiz, totalExamBlankCount } from "@/content/grammar/exam-quiz";
import { trainingQuizLive, totalTrainingQuestionCount } from "@/content/grammar/training-quiz";
import { challengeQuiz, totalChallengeQuestionCount } from "@/content/grammar/challenge-quiz";
import { kimatsuReviewQuiz, totalKimatsuQuestionCount } from "@/content/grammar/kimatsu-quiz";
import {
  beginner1ParticleQuiz,
  totalBeginner1ParticleQuestionCount,
} from "@/content/grammar/beginner1-particles-quiz";
import {
  beginner1Part2Quiz,
  totalBeginner1Part2QuestionCount,
} from "@/content/grammar/beginner1-part2-quiz";
import {
  beginner2L45Quiz,
  totalBeginner2L45QuestionCount,
} from "@/content/grammar/beginner2-l4l5-quiz";
import {
  beginner2L46ReviewQuiz,
  totalBeginner2L46ReviewQuestionCount,
} from "@/content/grammar/beginner2-l46-review-quiz";
import { keigoUchiYosoQuiz, totalKeigoQuestionCount } from "@/content/keigo/keigo-quiz";
import SectionHeader from "@/components/ui/SectionHeader";
import GrammarModuleTabs from "./GrammarModuleTabs";
import GrammarSidebar from "./GrammarSidebar";
import QuizChooser from "./QuizChooser";
import GrammarQuiz from "./GrammarQuiz";
import ExamQuiz, { TRAINING_SECTION_LABELS } from "./ExamQuiz";
import ChallengeQuiz from "./ChallengeQuiz";
import KimatsuQuiz from "./KimatsuQuiz";
import { NotionDetail, SocleDetail, ChecklistDetail, RecapDetail } from "./GrammarDetail";

/** One level of the Grammar page (e.g. Beginner 1 · Lessons 1–3). */
export interface GrammarModule {
  id: string;
  /** Shown on the tab itself. */
  tabLabel: string;
  /** Shown in the dynamic page subtitle, e.g. "Beginner 1 · Lessons 1–3". */
  subtitleLabel: string;
  groups: Group[];
  /** Omit to hide the checklist entry (e.g. the keigo reference). */
  checklist?: ChecklistSection;
  /** Static recap cards, one per 文法; takes the checklist's place. */
  recap?: RecapSection;
  /** Only the L1–L3 module currently has a "short form" primer. */
  socle?: SocleSection;
  /** Whether legacy bare-number links (`?n=12`) may resolve into this
   * module. Set to false for modules whose numbers (1–N) overlap another
   * module's, so old links keep pointing at the module they were made for. */
  numericLinks?: boolean;
  /** Which "Test yourself" quizzes this module offers, and in what
   * order they're shown. Omit/empty to hide "Test yourself" entirely
   * for this module. */
  quizzes?: QuizType[];
}

type QuizType = "mcq" | "exam" | "training" | "challenge" | "kimatsu" | "particles" | "part2" | "b2l45" | "b2l46" | "keigo";

type Props = {
  modules: GrammarModule[];
  /** Route this view lives on; URLs are built from it. */
  basePath?: string;
  /** Page heading. Defaults to the Grammar one. */
  kicker?: string;
  title?: string;
  /** Fixed subtitle. Defaults to "N notions from <module>…". */
  subtitle?: string;
};

const QUIZ_IDS = new Set([
  "quiz",
  "quiz-mcq",
  "quiz-exam",
  "quiz-training",
  "quiz-challenge",
  "quiz-kimatsu",
  "quiz-particles",
  "quiz-part2",
  "quiz-b2l45",
  "quiz-b2l46",
  "quiz-keigo",
]);
const QUIZ_ID_TYPE: Record<string, QuizType> = {
  "quiz-mcq": "mcq",
  "quiz-exam": "exam",
  "quiz-training": "training",
  "quiz-challenge": "challenge",
  "quiz-kimatsu": "kimatsu",
  "quiz-particles": "particles",
  "quiz-part2": "part2",
  "quiz-b2l45": "b2l45",
  "quiz-b2l46": "b2l46",
  "quiz-keigo": "keigo",
};

function flatten(groups: Group[]): Notion[] {
  return groups.flatMap((g) => g.notions);
}

function findByNumber(modules: GrammarModule[], n: number) {
  for (const m of modules) {
    if (m.numericLinks === false) continue;
    const notion = flatten(m.groups).find((notion) => notion.number === n);
    if (notion) return { module: m, notion };
  }
  return null;
}

function findBySlug(modules: GrammarModule[], slug: string) {
  for (const m of modules) {
    const notion = flatten(m.groups).find((notion) => notion.slug === slug);
    if (notion) return { module: m, notion };
  }
  return null;
}

function defaultSelectedId(module: GrammarModule): string {
  if (module.socle) return "socle";
  const first = flatten(module.groups)[0];
  if (first) return first.slug;
  return module.recap && !module.checklist ? "recap" : "checklist";
}

/**
 * Resolves the active module + selected id from the URL. `n` accepts a
 * special id, a notion slug, or (for backward compatibility with old
 * links) a bare running number — in which case the module is inferred
 * from whichever module actually owns that number, ignoring `m`.
 */
function resolveState(modules: GrammarModule[], searchParams: URLSearchParams) {
  const rawN = searchParams.get("n");
  const rawM = searchParams.get("m");
  const moduleFromM = modules.find((m) => m.id === rawM);

  if (rawN && QUIZ_IDS.has(rawN)) {
    // For a specific quiz id, only a module that actually offers that
    // quiz type qualifies; for the generic chooser ("quiz"), any module
    // with at least one quiz does.
    const type = QUIZ_ID_TYPE[rawN];
    const offers = (m: GrammarModule) =>
      type ? (m.quizzes?.includes(type) ?? false) : (m.quizzes?.length ?? 0) > 0;
    const active =
      (moduleFromM && offers(moduleFromM) ? moduleFromM : undefined) ??
      modules.find(offers) ??
      modules[0];
    return { module: active, selectedId: rawN };
  }

  if (rawN === "checklist") {
    const active = moduleFromM ?? modules[0];
    // Old checklist links land on the recap where it replaced the checklist.
    return {
      module: active,
      selectedId: active.recap && !active.checklist ? "recap" : "checklist",
    };
  }

  if (rawN === "recap") {
    const active = moduleFromM ?? modules[0];
    return { module: active, selectedId: active.recap ? "recap" : defaultSelectedId(active) };
  }

  if (rawN === "socle") {
    const active = moduleFromM ?? modules.find((m) => m.socle) ?? modules[0];
    return { module: active, selectedId: active.socle ? "socle" : defaultSelectedId(active) };
  }

  if (rawN) {
    const found = /^\d+$/.test(rawN)
      ? findByNumber(modules, Number(rawN))
      : findBySlug(modules, rawN);
    if (found) return { module: found.module, selectedId: found.notion.slug };
  }

  const active = moduleFromM ?? modules[0];
  return { module: active, selectedId: defaultSelectedId(active) };
}

export default function GrammarClient({
  modules,
  basePath = "/grammar",
  kicker = "Reference",
  title = "Grammar",
  subtitle,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initial = useMemo(() => resolveState(modules, searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps

  const [activeModuleId, setActiveModuleId] = useState(initial.module.id);
  const [selectedId, setSelectedId] = useState(initial.selectedId);
  const [mobileView, setMobileView] = useState<"list" | "detail">(
    searchParams.get("n") ? "detail" : "list"
  );
  const detailRef = useRef<HTMLDivElement>(null);

  const activeModule = modules.find((m) => m.id === activeModuleId) ?? modules[0];

  // Keep local state in sync when the URL changes externally (back/forward,
  // or a direct link).
  useEffect(() => {
    const next = resolveState(modules, searchParams);
    setActiveModuleId(next.module.id);
    setSelectedId(next.selectedId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // The list → detail swap happens in place (no route change), so the
  // browser won't scroll for us — do it manually so new content opens at
  // the top instead of wherever the previous screen had been scrolled to.
  // On desktop the detail pane scrolls internally; on mobile the whole
  // window does. Also handed to GrammarQuiz so its own phase changes
  // (setup → playing → results) reset scroll the same way.
  function scrollDetailToTop() {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } else {
      detailRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }

  function buildUrl(moduleId: string, id: string): string {
    const module = modules.find((m) => m.id === moduleId) ?? modules[0];
    const params = new URLSearchParams();
    if (moduleId !== modules[0].id) params.set("m", moduleId);
    if (id !== defaultSelectedId(module)) params.set("n", id);
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  function handleSelect(id: string) {
    setSelectedId(id);
    setMobileView("detail");
    router.replace(buildUrl(activeModuleId, id), { scroll: false });
    scrollDetailToTop();
  }

  function handleModuleChange(moduleId: string) {
    if (moduleId === activeModuleId) return;
    const module = modules.find((m) => m.id === moduleId);
    if (!module) return;
    const id = defaultSelectedId(module);
    setActiveModuleId(moduleId);
    setSelectedId(id);
    setMobileView("list");
    router.replace(buildUrl(moduleId, id), { scroll: false });
  }

  function handleBack() {
    setMobileView("list");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }

  const notionCount = flatten(activeModule.groups).length;

  const detail = (() => {
    if (selectedId === "socle" && activeModule.socle) {
      return <SocleDetail socle={activeModule.socle} />;
    }
    if (selectedId === "checklist" && activeModule.checklist) {
      return <ChecklistDetail checklist={activeModule.checklist} />;
    }
    if (selectedId === "recap" && activeModule.recap) {
      return <RecapDetail recap={activeModule.recap} />;
    }
    if (selectedId === "quiz") {
      const offered = activeModule.quizzes ?? [];
      return (
        <QuizChooser
          onSelectMcq={offered.includes("mcq") ? () => handleSelect("quiz-mcq") : undefined}
          onSelectExam={offered.includes("exam") ? () => handleSelect("quiz-exam") : undefined}
          onSelectTraining={offered.includes("training") ? () => handleSelect("quiz-training") : undefined}
          onSelectChallenge={offered.includes("challenge") ? () => handleSelect("quiz-challenge") : undefined}
          onSelectKimatsu={offered.includes("kimatsu") ? () => handleSelect("quiz-kimatsu") : undefined}
          onSelectParticles={offered.includes("particles") ? () => handleSelect("quiz-particles") : undefined}
          onSelectPart2={offered.includes("part2") ? () => handleSelect("quiz-part2") : undefined}
          onSelectB2L45={offered.includes("b2l45") ? () => handleSelect("quiz-b2l45") : undefined}
          onSelectB2L46={offered.includes("b2l46") ? () => handleSelect("quiz-b2l46") : undefined}
          onSelectKeigo={offered.includes("keigo") ? () => handleSelect("quiz-keigo") : undefined}
          keigoQuestionCount={totalKeigoQuestionCount}
          particlesQuestionCount={totalBeginner1ParticleQuestionCount}
          part2QuestionCount={totalBeginner1Part2QuestionCount}
          b2l45QuestionCount={totalBeginner2L45QuestionCount}
          b2l46QuestionCount={totalBeginner2L46ReviewQuestionCount}
          mcqQuestionCount={grammarQuizQuestions.length}
          examBlankCount={totalExamBlankCount}
          examSectionCount={examQuiz.sections.length}
          trainingQuestionCount={totalTrainingQuestionCount}
          trainingSectionCount={trainingQuizLive.sections.length}
          challengeQuestionCount={totalChallengeQuestionCount}
          challengeSectionCount={challengeQuiz.sections.length}
          kimatsuQuestionCount={totalKimatsuQuestionCount}
          kimatsuSectionCount={kimatsuReviewQuiz.sections.length}
        />
      );
    }
    if (selectedId === "quiz-mcq") {
      return (
        <GrammarQuiz
          questions={grammarQuizQuestions}
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-exam") {
      return (
        <ExamQuiz
          exam={examQuiz}
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-training") {
      return (
        <ExamQuiz
          exam={trainingQuizLive}
          quizName="Training quiz"
          sectionLabels={TRAINING_SECTION_LABELS}
          referenceToNotion={{}}
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-challenge") {
      return (
        <ChallengeQuiz
          quiz={challengeQuiz}
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-kimatsu") {
      return (
        <KimatsuQuiz
          quiz={kimatsuReviewQuiz}
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-particles") {
      return (
        <KimatsuQuiz
          quiz={beginner1ParticleQuiz}
          quizName="Particles"
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-part2") {
      return (
        <KimatsuQuiz
          quiz={beginner1Part2Quiz}
          quizName="文法12–26 review"
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-b2l45") {
      return (
        <KimatsuQuiz
          quiz={beginner2L45Quiz}
          quizName="Lessons 4–5 review"
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-b2l46") {
      return (
        <KimatsuQuiz
          quiz={beginner2L46ReviewQuiz}
          quizName="Lessons 4–6 review"
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    if (selectedId === "quiz-keigo") {
      return (
        <KimatsuQuiz
          quiz={keigoUchiYosoQuiz}
          quizName="Uchi vs Yoso"
          onExit={() => handleSelect(defaultSelectedId(activeModule))}
          scrollToTop={scrollDetailToTop}
        />
      );
    }
    let notion = flatten(activeModule.groups).find((n) => n.slug === selectedId);
    if (!notion) {
      if (activeModule.socle) return <SocleDetail socle={activeModule.socle} />;
      if (activeModule.checklist) return <ChecklistDetail checklist={activeModule.checklist} />;
      if (activeModule.recap) return <RecapDetail recap={activeModule.recap} />;
      notion = flatten(activeModule.groups)[0];
      if (!notion) return null;
    }
    const group = activeModule.groups.find((g) => g.notions.some((n) => n.slug === notion.slug));
    return <NotionDetail notion={notion} groupLabel={group?.title} />;
  })();

  return (
    <div>
      <SectionHeader
        kicker={kicker}
        title={title}
        subtitle={
          subtitle ??
          `${notionCount} notions from ${activeModule.subtitleLabel}, grouped by theme — objective, rule, key points, examples.`
        }
      />

      {modules.length > 1 && (
        <div className="mb-6">
          <GrammarModuleTabs
            tabs={modules.map((m) => ({ id: m.id, label: m.tabLabel }))}
            activeId={activeModuleId}
            onChange={handleModuleChange}
          />
        </div>
      )}

      <div className="lg:grid lg:grid-cols-[300px_1fr] lg:gap-8">
        {/* Sidebar */}
        <div
          className={`${mobileView === "list" ? "block" : "hidden"} lg:block lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto lg:pr-2`}
        >
          <GrammarSidebar
            groups={activeModule.groups}
            socle={activeModule.socle}
            checklist={activeModule.checklist}
            recap={activeModule.recap}
            quizzes={activeModule.quizzes ?? []}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        </div>

        {/* Detail */}
        <div className={`${mobileView === "detail" ? "block" : "hidden"} lg:block`}>
          <button
            type="button"
            onClick={handleBack}
            className="mb-4 inline-flex items-center text-sm font-medium text-muted transition hover:text-primary lg:hidden"
          >
            ← Back to notions
          </button>

          <div
            ref={detailRef}
            className="rounded-2xl bg-white p-6 shadow-card sm:p-8 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto"
          >
            {detail}
          </div>
        </div>
      </div>
    </div>
  );
}
