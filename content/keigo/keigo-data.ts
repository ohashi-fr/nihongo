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
            rows: [
              ["します", "なさいます", "いたします", "to do"],
              ["いきます", "いらっしゃいます", "まいります", "to go"],
              ["きます", "いらっしゃいます", "まいります", "to come"],
              ["います", "いらっしゃいます", "おります", "to be (person)"],
              ["いいます", "おっしゃいます", "もうします / もうしあげます", "to say"],
              ["たべます・のみます", "めしあがります", "いただきます", "to eat / drink"],
              ["みます", "ごらんに なります", "はいけんします", "to see"],
              ["ききます・たずねます", "—", "うかがいます", "to ask / hear / visit"],
              ["あいます", "おあいに なります", "おめに かかります", "to meet"],
              ["しっています", "ごぞんじです", "ぞんじて おります", "to know"],
              ["もらいます", "—", "いただきます / ちょうだいします", "to receive"],
              ["あげます", "—", "さしあげます", "to give (to someone)"],
              ["くれます", "くださいます", "—", "to give (to me)"],
              ["ねます", "おやすみに なります", "—", "to sleep"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Who **does the action** decides: the other person / customer / superior → そんけいご · me or my side (my company, my family) → けんじょうご.",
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
export const totalKeigoVerbCount: number =
  groupsKeigo[0].notions[0].blocks[0].type === "table" ? groupsKeigo[0].notions[0].blocks[0].rows.length : 0;
