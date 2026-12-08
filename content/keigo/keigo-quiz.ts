/**
 * 内 or 外？ — Uchi vs Yoso keigo quiz for /keigo.
 *
 * multiple_choice questions rendered by components/grammar/KimatsuQuiz.tsx:
 *   prompt     = sentence with （　） where the keigo verb goes
 *   base_word  = the plain verb, shown as the "Use" chip
 *   scene      = register tag (uchi | yoso) + who does the action, shown above the sentence
 *   courseRef  = "uchi" | "yoso" (shown with the correct answer)
 *   options    = 4 choices · answers[0] = the correct option, verbatim
 * uchi (own side acts) → 謙譲語 · yoso (other person / customer / superior acts) → 尊敬語.
 */

import type { KimatsuQuiz } from "@/content/grammar/kimatsu-quiz";

export const keigoUchiYosoQuiz: KimatsuQuiz = {
  title: "内 or 外？ · Uchi vs Yoso",
  description:
    "Choose the right keigo verb: 謙譲語 (humble) when your own side acts — uchi; 尊敬語 (respectful) when the other person, a customer or a superior acts — yoso.",
  sections: [
    {
      section_id: "内・外",
      title: "内 or 外？ — Uchi vs Yoso",
      autoGraded: true,
      instructions: "Who does the action? Pick the keigo form of the verb in the “Use” chip.",
      questions: [
        {
          id: 1,
          type: "multiple_choice",
          courseRef: "yoso",
          scene: "yoso · 社長 does it",
          prompt: "社長は何時に（　）か。",
          base_word: "来る",
          options: ["いらっしゃいます", "参ります", "おります", "いたします"],
          answers: [["いらっしゃいます"]],
          note: "尊敬語 — the other side (社長) acts.",
        },
        {
          id: 2,
          type: "multiple_choice",
          courseRef: "uchi",
          scene: "uchi · I do it",
          prompt: "私が（　）。",
          base_word: "言う",
          options: ["おっしゃいます", "申します", "伺います", "なさいます"],
          answers: [["申します"]],
          note: "謙譲語 — I act (言う → 申す).",
        },
        {
          id: 3,
          type: "multiple_choice",
          courseRef: "yoso",
          scene: "yoso · the customer does it",
          prompt: "お客様、もう（　）か。",
          base_word: "食べた",
          options: ["召し上がりました", "いただきました", "拝見しました", "参りました"],
          answers: [["召し上がりました"]],
          note: "尊敬語 — the customer eats (食べる → 召し上がる).",
        },
        {
          id: 4,
          type: "multiple_choice",
          courseRef: "uchi",
          scene: "uchi · I do it (I receive)",
          prompt: "先生に本を（　）。",
          base_word: "もらった",
          options: ["くださいました", "いただきました", "召し上がりました", "なさいました"],
          answers: [["いただきました"]],
          note: "謙譲語 — I receive (もらう → いただく).",
        },
        {
          id: 5,
          type: "multiple_choice",
          courseRef: "yoso",
          scene: "yoso · the teacher does it",
          prompt: "先生、この写真を（　）。",
          base_word: "見てください",
          options: ["ご覧ください", "拝見してください", "申してください", "伺ってください"],
          answers: [["ご覧ください"]],
          note: "尊敬語 — the teacher looks (見る → ご覧になる → ご覧ください).",
        },
        {
          id: 6,
          type: "multiple_choice",
          courseRef: "uchi",
          scene: "uchi · I do it",
          prompt: "私が書類を（　）。",
          base_word: "見る",
          options: ["ご覧になります", "拝見します", "なさいます", "くださいます"],
          answers: [["拝見します"]],
          note: "謙譲語 — I look (見る → 拝見する).",
        },
        {
          id: 7,
          type: "multiple_choice",
          courseRef: "uchi",
          scene: "uchi · I do it",
          prompt: "明日、御社に（　）。",
          base_word: "行く",
          options: ["いらっしゃいます", "参ります", "おられます", "お見えになります"],
          answers: [["参ります"]],
          note: "謙譲語 — I go (行く → 参る). 伺います is also correct.",
        },
        {
          id: 8,
          type: "multiple_choice",
          courseRef: "yoso",
          scene: "yoso · the department head does it",
          prompt: "部長は明日出張を（　）。",
          base_word: "する",
          options: ["なさいます", "いたします", "申します", "伺います"],
          answers: [["なさいます"]],
          note: "尊敬語 — 部長 acts (する → なさる).",
        },
        {
          id: 9,
          type: "multiple_choice",
          courseRef: "uchi",
          scene: "uchi · I do it",
          prompt: "その件は私が（　）。",
          base_word: "知っている",
          options: ["ご存じです", "存じております", "おっしゃいます", "ご覧になります"],
          answers: [["存じております"]],
          note: "謙譲語 — I know (知っている → 存じております).",
        },
        {
          id: 10,
          type: "multiple_choice",
          courseRef: "yoso",
          scene: "yoso · Mr./Ms. Tanaka does it",
          prompt: "田中様は会議室に（　）。",
          base_word: "いる",
          options: ["いらっしゃいます", "おります", "参ります", "申します"],
          answers: [["いらっしゃいます"]],
          note: "尊敬語 — 田中様 is there (いる → いらっしゃる).",
        },
      ],
    },
  ],
};

export const totalKeigoQuestionCount: number =
  keigoUchiYosoQuiz.sections.reduce((n, sec) => n + sec.questions.length, 0);
