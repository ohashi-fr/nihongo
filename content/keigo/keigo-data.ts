/**
 * けいご — Keigo reference module ("Keigo verbs").
 *
 * One module, one notion, whose content is a single TableBlock: the neutral
 * polite verb (ます form), its そんけいご (respectful — the other side does it)
 * and けんじょうご (humble — my side does it) forms. All in kana, ます form.
 * Rendered by the grammar module view on /keigo.
 *
 * Inline markup as in the grammar modules: **bold** · {{nature:text}} pill.
 */

import type { Group, Notion } from "@/content/grammar/grammar-data";

type Row = string[];

/** The special verbs to learn now. */
const coreRows: Row[] = [
  ["します", "なさいます", "いたします", "to do"],
  ["いきます", "いらっしゃいます", "まいります", "to go"],
  ["きます", "いらっしゃいます", "まいります", "to come"],
  ["います", "いらっしゃいます", "おります", "to be (person)"],
  ["です", "でいらっしゃいます", "でございます (very polite — also for things: こちらで ございます)", "to be (copula)"],
  ["いいます", "おっしゃいます", "もうします / もうしあげます", "to say"],
  ["たべます・のみます", "めしあがります", "いただきます", "to eat / drink"],
  ["みます", "ごらんに なります", "はいけんします", "to see"],
  ["しっています", "ごぞんじです", "ぞんじて おります", "to know"],
  ["しりません", "ごぞんじ では ありません", "ぞんじません", "to not know"],
  ["もらいます", "—", "いただきます / ちょうだいします", "to receive"],
  ["くれます", "くださいます", "—", "to give (to me)"],
];

/** Every other verb (no special keigo verb): お + ます-stem + に なります / します. */
const regularRuleRow: Row = [
  "**All other verbs** (まちます, かきます…)",
  "**お** + ます-stem + **に なります** → おまちに なります",
  "**お** + ます-stem + **します** → おまちします",
  "regular rule — no special verb",
];

/** Not on the program yet — kept at the bottom of the table. */
const laterRows: Row[] = [
  ["ききます・たずねます", "—", "うかがいます", "to ask / hear / visit (later)"],
  ["あいます", "おあいに なります", "おめに かかります", "to meet (later)"],
  ["あげます", "—", "さしあげます", "to give (to someone) (later)"],
  ["ねます", "おやすみに なります", "—", "to sleep (later)"],
];

export const groupsKeigo: Group[] = [
  {
    id: "g-keigo-reference",
    jpTitle: "さんこう",
    title: "Reference",
    notions: [
      {
        number: 1,
        slug: "keigo-verbs",
        sidebarLabel: "Keigo verbs",
        titleJp: "けいごの どうし",
        objective:
          "Pick the right special verb: **そんけいご** raises the person who acts (the other side — yoso), **けんじょうご** lowers the person who acts (my side — uchi).",
        exampleGloss: "“The president will come.” → いらっしゃいます · “I will come.” → まいります",
        blocks: [
          {
            type: "table",
            label: "Special keigo verbs",
            headers: ["Neutral (ます form)", "そんけいご Respectful (あいて・yoso)", "けんじょうご Humble (じぶん・uchi)", "Meaning"],
            rows: [...coreRows, regularRuleRow, ...laterRows],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Who **does the action** decides: the other person / customer / superior → そんけいご · me or my side (my company, my family) → けんじょうご.",
            "**Verbs with no special form** (まちます, かきます, よみます…): yoso → **お** + ます-stem + **に なります** (おまちに なります) · uchi → **お** + ます-stem + **します** (おまちします).",
            "Never use そんけいご for yourself: ✗ わたしが いらっしゃいます → ✓ わたしが まいります.",
            "いただきます is humble for both **eat / drink** and **receive**.",
            "Talking to an outsider, your own family and boss are uchi too: ははは いえに **おります**.",
          ],
        },
        examples: [
          { jp: "しゃちょうは なんじに いらっしゃいますか。", gloss: "What time will the president come? (そんけいご — yoso)" },
          { jp: "あした、おんしゃに まいります。", gloss: "I will come to your company tomorrow. (けんじょうご — uchi)" },
          { jp: "おきゃくさま、もう めしあがりましたか。", gloss: "Have you already eaten, sir/madam? (そんけいご — yoso)" },
          { jp: "せんせいに ほんを いただきました。", gloss: "I received a book from my teacher. (けんじょうご — uchi)" },
        ],
      },
    ],
  },
];

export const allNotionsKeigo: Notion[] = groupsKeigo.flatMap((g) => g.notions);
/** Special verbs to learn now (the table's top rows). */
export const totalKeigoVerbCount: number = coreRows.length;
