/**
 * うち or よそ？ — Uchi vs Yoso keigo quiz for /keigo.
 *
 * multiple_choice questions rendered by components/grammar/KimatsuQuiz.tsx:
 *   prompt     = sentence (kana) with （　） where the keigo verb goes
 *   base_word  = the neutral polite verb (ます form), shown as the "Use" chip
 *   scene      = register tag (uchi | yoso) + who does the action, shown above the sentence
 *   courseRef  = "uchi" | "yoso" (shown with the correct answer)
 *   options    = 4 choices · answers[0] = the correct option, verbatim
 *   note       = rule + both forms of the verb: uchi (けんじょうご) and yoso (そんけいご)
 * uchi (own side acts) → けんじょうご · yoso (other person / customer / superior acts) → そんけいご.
 * Every verb of the reference table (keigo-data.ts) is asked at least once.
 */

import type { KimatsuQuestion, KimatsuQuiz } from "@/content/grammar/kimatsu-quiz";

type Register = "uchi" | "yoso";

function q(
  id: number,
  register: Register,
  actor: string,
  prompt: string,
  baseWord: string,
  options: string[],
  answer: string,
  forms: { uchi: string; yoso: string },
  extra?: string
): KimatsuQuestion {
  const rule = register === "uchi" ? "けんじょうご — my side acts." : "そんけいご — the other side acts.";
  // The renderer shows options in order: rotate them so the correct one
  // doesn't always sit in the same place.
  const shift = (id * 3) % options.length;
  options = [...options.slice(shift), ...options.slice(0, shift)];
  return {
    id,
    type: "multiple_choice",
    courseRef: register,
    scene: `${register} · ${actor}`,
    prompt,
    base_word: baseWord,
    options,
    answers: [[answer]],
    note: `${rule} uchi: ${forms.uchi} · yoso: ${forms.yoso}${extra ? ` (${extra})` : ""}`,
  };
}

const questions: KimatsuQuestion[] = [
  // くる
  q(1, "yoso", "しゃちょう does it", "しゃちょうは なんじに（　）か。", "きます",
    ["いらっしゃいます", "まいります", "おります", "いたします"], "いらっしゃいます",
    { uchi: "まいります", yoso: "いらっしゃいます" }),
  // いう
  q(2, "uchi", "I do it", "はじめまして。わたしは たなかと（　）。", "いいます",
    ["おっしゃいます", "もうします", "うかがいます", "なさいます"], "もうします",
    { uchi: "もうします", yoso: "おっしゃいます" }),
  q(3, "yoso", "the teacher does it", "せんせいが そう（　）。", "いいました",
    ["おっしゃいました", "もうしました", "もうしあげました", "うかがいました"], "おっしゃいました",
    { uchi: "もうしました", yoso: "おっしゃいました" }),
  // たべる
  q(4, "yoso", "the customer does it", "おきゃくさま、もう（　）か。", "たべました",
    ["めしあがりました", "いただきました", "はいけんしました", "まいりました"], "めしあがりました",
    { uchi: "いただきました", yoso: "めしあがりました" }),
  // のむ
  q(5, "uchi", "I do it", "では、コーヒーを（　）。", "のみます",
    ["いただきます", "めしあがります", "まいります", "ごらんに なります"], "いただきます",
    { uchi: "いただきます", yoso: "めしあがります" }),
  // もらう
  q(6, "uchi", "I do it (I receive)", "せんせいに ほんを（　）。", "もらいました",
    ["くださいました", "いただきました", "めしあがりました", "なさいました"], "いただきました",
    { uchi: "いただきました / ちょうだいしました", yoso: "— (no special verb)" }),
  // みる
  q(7, "yoso", "the teacher does it", "せんせい、この しゃしんを（　）。", "みてください",
    ["ごらんください", "はいけんしてください", "もうしてください", "うかがってください"], "ごらんください",
    { uchi: "はいけんします", yoso: "ごらんに なります → ごらんください" }),
  q(8, "uchi", "I do it", "わたしが しょるいを（　）。", "みます",
    ["ごらんに なります", "はいけんします", "なさいます", "くださいます"], "はいけんします",
    { uchi: "はいけんします", yoso: "ごらんに なります" }),
  // いく
  q(9, "uchi", "I do it", "あした、おんしゃに（　）。", "いきます",
    ["いらっしゃいます", "まいります", "おられます", "おみえに なります"], "まいります",
    { uchi: "まいります", yoso: "いらっしゃいます" }, "うかがいます is also correct"),
  // する
  q(10, "yoso", "the department head does it", "ぶちょうは あした しゅっちょうを（　）。", "します",
    ["なさいます", "いたします", "もうします", "うかがいます"], "なさいます",
    { uchi: "いたします", yoso: "なさいます" }),
  // しっている
  q(11, "uchi", "I do it", "その けんは わたしが（　）。", "しっています",
    ["ごぞんじです", "ぞんじて おります", "おっしゃいます", "ごらんに なります"], "ぞんじて おります",
    { uchi: "ぞんじて おります", yoso: "ごぞんじです" }),
  // いる
  q(12, "yoso", "たなかさま does it", "たなかさまは かいぎしつに（　）。", "います",
    ["いらっしゃいます", "おります", "まいります", "もうします"], "いらっしゃいます",
    { uchi: "おります", yoso: "いらっしゃいます" }),
  q(13, "uchi", "my mother — my side, talking to an outsider", "ははは いま いえに（　）。", "います",
    ["おります", "いらっしゃいます", "まいります", "ごぞんじです"], "おります",
    { uchi: "おります", yoso: "いらっしゃいます" }),
  // きく・たずねる
  q(14, "uchi", "I do it", "あした 3じに そちらに（　）。", "たずねます",
    ["うかがいます", "いらっしゃいます", "ごらんに なります", "めしあがります"], "うかがいます",
    { uchi: "うかがいます", yoso: "— (no special verb)" }),
  q(15, "uchi", "I do it", "すみません、ちょっと（　）が、えきは どこですか。", "ききます",
    ["うかがいます", "おっしゃいます", "なさいます", "くださいます"], "うかがいます",
    { uchi: "うかがいます", yoso: "— (no special verb)" }),
  // あう
  q(16, "uchi", "I do it", "らいしゅう、しゃちょうに（　）。", "あいます",
    ["おめに かかります", "おあいに なります", "いらっしゃいます", "いただきます"], "おめに かかります",
    { uchi: "おめに かかります", yoso: "おあいに なります" }),
  // あげる
  q(17, "uchi", "I do it (I give)", "せんせいに おみやげを（　）。", "あげました",
    ["さしあげました", "くださいました", "いただきました", "なさいました"], "さしあげました",
    { uchi: "さしあげました", yoso: "— (no special verb)" }),
  // くれる
  q(18, "yoso", "the teacher does it (gives to me)", "せんせいが わたしに じしょを（　）。", "くれました",
    ["くださいました", "さしあげました", "いただきました", "まいりました"], "くださいました",
    { uchi: "— (くれます is always the other side giving to me)", yoso: "くださいました" }),
  // ねる
  q(19, "yoso", "しゃちょう does it", "しゃちょうは もう（　）か。", "ねました",
    ["おやすみに なりました", "まいりました", "おりました", "いたしました"], "おやすみに なりました",
    { uchi: "— (no special verb)", yoso: "おやすみに なりました" }),
];

export const keigoUchiYosoQuiz: KimatsuQuiz = {
  title: "うち or よそ？ · Uchi vs Yoso",
  description:
    "Choose the right keigo verb: けんじょうご (humble) when your own side acts — uchi; そんけいご (respectful) when the other person, a customer or a superior acts — yoso. Every verb of the reference table comes up at least once.",
  sections: [
    {
      section_id: "うち・よそ",
      title: "うち or よそ？ — Uchi vs Yoso",
      autoGraded: true,
      instructions: "Who does the action? Pick the keigo form of the verb in the “Use” chip.",
      questions,
    },
  ],
};

export const totalKeigoQuestionCount: number =
  keigoUchiYosoQuiz.sections.reduce((n, sec) => n + sec.questions.length, 0);
