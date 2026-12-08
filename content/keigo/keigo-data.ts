/**
 * 敬語 — Keigo reference module ("Keigo verbs").
 *
 * One module, one notion, whose content is a single TableBlock: the plain
 * verb, its 尊敬語 (respectful — the other side does it) and 謙譲語 (humble —
 * my side does it) forms. Rendered by the grammar module view on /keigo.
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
        titleKanji: "敬語動詞",
        objective:
          "Pick the right special verb: **尊敬語** raises the person who acts (the other side — soto), **謙譲語** lowers the person who acts (my side — uchi).",
        exampleGloss: "“The president will come.” → いらっしゃいます · “I will come.” → 参ります",
        blocks: [
          {
            type: "table",
            label: "Special keigo verbs",
            headers: ["Plain 辞書形", "尊敬語 Respectful (相手・soto)", "謙譲語 Humble (自分・uchi)", "Meaning"],
            rows: [
              ["する", "なさる", "いたす", "to do"],
              ["行く", "いらっしゃる", "参る (まいる)", "to go"],
              ["来る", "いらっしゃる", "参る (まいる)", "to come"],
              ["いる", "いらっしゃる", "おる", "to be (person)"],
              ["言う", "おっしゃる", "申す (もうす) / 申し上げる (もうしあげる)", "to say"],
              ["食べる・飲む", "召し上がる (めしあがる)", "いただく", "to eat / drink"],
              ["見る", "ご覧になる (ごらんになる)", "拝見する (はいけんする)", "to see"],
              ["聞く・訪ねる", "—", "伺う (うかがう)", "to ask / hear / visit"],
              ["会う", "お会いになる", "お目にかかる (おめにかかる)", "to meet"],
              ["知っている", "ご存じだ (ごぞんじだ)", "存じております (ぞんじております)", "to know"],
              ["もらう", "—", "いただく / 頂戴する (ちょうだいする)", "to receive"],
              ["あげる", "—", "差し上げる (さしあげる)", "to give (to someone)"],
              ["くれる", "くださる", "—", "to give (to me)"],
              ["寝る", "お休みになる (おやすみになる)", "—", "to sleep"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Who **does the action** decides: the other person / customer / superior → 尊敬語 · me or my side (my company, my family) → 謙譲語.",
            "Never use 尊敬語 for yourself: ✗ わたしが いらっしゃいます → ✓ わたしが 参ります.",
            "いただく is humble for both **eat / drink** and **receive**.",
            "いらっしゃる → いらっしゃいます · なさる → なさいます · おっしゃる → おっしゃいます · くださる → くださいます (ます-form in -います).",
          ],
        },
        examples: [
          { jp: "しゃちょうは なんじに いらっしゃいますか。", gloss: "What time will the president come? (尊敬語 — soto)" },
          { jp: "あした、おんしゃに まいります。", gloss: "I will come to your company tomorrow. (謙譲語 — uchi)" },
          { jp: "おきゃくさま、もう めしあがりましたか。", gloss: "Have you already eaten, sir/madam? (尊敬語 — soto)" },
          { jp: "せんせいに ほんを いただきました。", gloss: "I received a book from my teacher. (謙譲語 — uchi)" },
        ],
      },
    ],
  },
];

export const allNotionsKeigo: Notion[] = groupsKeigo.flatMap((g) => g.notions);
export const totalKeigoVerbCount: number =
  groupsKeigo[0].notions[0].blocks[0].type === "table" ? groupsKeigo[0].notions[0].blocks[0].rows.length : 0;
