/**
 * 初級2 — 文法42–49 (end of 5課 + 6課).
 * Source: SNG 文法ノート pages B59 (文法42), B60 (43), B63 (44), B64 (45),
 * B66 (46), B69 (47), B71 (48), B73 (49), plus the 4〜6課 review worksheets
 * and the 6課 助詞 sheet for extra course sentences.
 *
 * Merged into the "Beginner 2 · Lessons 4–5–6" tab with grammar-beginner2-l4l5.ts
 * (same pattern as 文法1–11 + 文法12–26). number = courseNumber = 文法 number.
 * Slugs prefixed `b2-`, group ids `g-b2-`, helpers suffixed `Beginner2L6`.
 *
 * Framing text in English, Japanese in kana spaced by phrase.
 * Inline markup: **bold** · __underline__ · {{nature:text}} pill
 * (verbe/compteur/nom/adj/naadj) · {{gloss:text}}.
 *
 * Examples: all from the course except 3 supplemented ones (standard N4) that
 * fill the notebook's blank slots — 文法42 にほんに きた ばかりの ときは…,
 * 文法43 やくそくしたのに…, 文法47 べんきょうする ことは しますが…
 * (文法45 「明から」 in the notebook read as あさから).
 */

import type { Group, Notion, ChecklistSection } from "./grammar-data";

export const groupsBeginner2L6: Group[] = [
  // ───────────────────────────────────────────────────────────────
  // 文法42 〜たばかり
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-ta-bakari",
    jpTitle: "〜たばかり",
    title: "Just did",
    notions: [
      {
        number: 42,
        courseNumber: 42,
        slug: "b2-ta-bakari",
        sidebarLabel: "Just did — ta bakari",
        titleJp: "〜たばかり",
        titleKanji: "ばかり II",
        objective: "Say you **just** did something — it feels recent to you, even if it was weeks ago.",
        exampleGloss: "“I just bought this PC.” / “When I had just moved, a Japanese friend taught me lots of things.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: ["{{verbe:verb た}} + **ばかり です** → かった**ばかり です**"],
          },
          {
            type: "rule",
            label: "It works like a time word",
            lines: [
              "〜たばかり **です** → この パソコンは かった ばかり**です**",
              "〜たばかり **の** + {{nom:noun}} → ひっこした ばかり**の** とき",
              "〜たばかり **なのに / なので** → べんきょうした ばかり**なのに**",
            ],
          },
          {
            type: "table",
            label: "Don't mix them up",
            headers: ["Pattern", "Meaning", "Example"],
            rows: [
              ["V-**た** ばかり (文法42)", "just did — feels recent", "きた ばかりです"],
              ["V-**て** ばかり いる (文法11)", "does nothing but…", "あそんで ばかり います"],
              ["V-た **ところ** (文法21)", "at this very moment", "いま きた ところです"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Always the **た-form** before ばかり.",
            "It's how it **feels**: にほんに きた ばかり can be a few months ago. For “right this second”, use 〜た ところ.",
            "Before a noun: ばかり **の** (✗ きた ばかり とき).",
          ],
        },
        examples: [
          { jp: "この パソコンは かった ばかりです。", gloss: "I just bought this PC." },
          { jp: "にほんに きた ばかりの ときは、なにも わかりませんでした。", gloss: "When I had just come to Japan, I didn't understand anything." },
          { jp: "ひっこした ばかりの ときに、にほんじんの ともだちに いろいろ おしえて もらいました。", gloss: "When I had just moved, a Japanese friend taught me lots of things." },
          { jp: "しりあった ばかりの ともだちが おかねを かして くれました。", gloss: "A friend I'd only just met lent me money." },
          { jp: "かんじを べんきょうした ばかりなのに、もう わすれて しまいました。", gloss: "I only just studied these kanji, and I've already forgotten them." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 文法43 〜のに
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-noni",
    jpTitle: "〜のに",
    title: "Even though…",
    notions: [
      {
        number: 43,
        courseNumber: 43,
        slug: "b2-noni",
        sidebarLabel: "Even though (frustrated) — noni",
        titleJp: "〜のに",
        objective:
          "Say the result goes **against what you expected** — with surprise, disappointment or a complaint: “even though…”.",
        exampleGloss: "“Even though it's Sunday, I have to go to work.”",
        blocks: [
          {
            type: "rule",
            label: "Pattern",
            lines: ["[what you'd expect] **のに**、[what actually happens — unexpected, unwanted]"],
          },
          {
            type: "table",
            label: "Connecting",
            headers: ["Before", "+ のに"],
            rows: [
              ["{{verbe:verb}} short form", "やくそくした**のに** · こない**のに**"],
              ["{{adj:i-adj}} short form", "たかい**のに** · たかくない**のに**"],
              ["{{naadj:na-adj}}", "ふべん**な**のに · ふべんじゃない / だった / じゃなかった のに"],
              ["{{nom:noun}}", "にちようび**な**のに · にちようびじゃない / だった / じゃなかった のに"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Noun / na-adj in the present: **な**のに (✗ にちようびだのに).",
            "のに carries a **feeling** (complaint, surprise, regret). けど / が are neutral.",
            "No request, order or invitation after のに (✗ …のに、きて ください).",
          ],
        },
        examples: [
          { jp: "えきから とおくて ふべんなのに、やちんが たかいです。", gloss: "It's far from the station and inconvenient, yet the rent is high." },
          { jp: "にちようびなのに、かいしゃへ いかなければ なりません。", gloss: "Even though it's Sunday, I have to go to work." },
          { jp: "かんじを べんきょうした ばかりなのに、もう わすれて しまいました。", gloss: "I only just studied these kanji, and I've already forgotten them." },
          { jp: "いちがつに なったのに、カレンダーは 12がつの ままです。", gloss: "It's January already, but the calendar is still on December." },
          { jp: "やくそくしたのに、ともだちが きませんでした。", gloss: "We'd made plans, but my friend didn't show up." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 文法44 〜ようだ ／ 文法45 〜みたいだ
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-suiryou",
    jpTitle: "すいりょう「よう・みたい」",
    title: "It seems — guessing from a clue",
    notions: [
      {
        number: 44,
        courseNumber: 44,
        slug: "b2-you-da",
        sidebarLabel: "It seems — you da",
        titleJp: "〜ようだ",
        titleKanji: "よう IV",
        objective: "Guess from what you **see, hear or smell**: “it seems… / it looks like…”.",
        exampleGloss: "“It's gone quiet. The kids seem to be asleep.” / “Smells good — looks like curry tonight.”",
        blocks: [
          {
            type: "rule",
            label: "Pattern",
            lines: ["[a clue you notice]。 [your guess] + **ようです**"],
          },
          {
            type: "table",
            label: "Connecting",
            headers: ["Before", "+ ようだ"],
            rows: [
              ["{{verbe:verb}} short form", "ねた **ようだ** · して いる **ようだ**"],
              ["{{adj:i-adj}} short form", "おいしい **ようだ**"],
              ["{{naadj:na-adj}}", "すき**な** ようだ · すきじゃない / だった / じゃなかった ようだ"],
              ["{{nom:noun}}", "カレー**の** ようだ · カレーじゃない / だった / じゃなかった ようだ"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "You need a **clue**: しずかに なった → こどもは ねた ようだ.",
            "Noun + **の** ようだ · na-adj + **な** ようだ.",
            "Not 文法23: まるで なつ**の ようだ** = “it's **like** summer” (but it isn't). Here じこ**の ようだ** = “it's **probably** an accident”.",
            "ようだ sounds a bit formal — in conversation people say **みたい** (文法45).",
          ],
        },
        examples: [
          { jp: "しずかに なりましたね。こどもたちは もう ねた ようです。", gloss: "It's gone quiet. The kids seem to be asleep already." },
          { jp: "となりの へやが うるさいです。パーティーを して いる ようです。", gloss: "The room next door is noisy. Looks like they're having a party." },
          { jp: "あの みせは いつも こんで いますね。おいしい ようですね。", gloss: "That place is always packed. It must be good." },
          { jp: "リーさんは いつも チョコレートを もって いるから、すきな ようですね。", gloss: "Lee always has chocolate on him — he seems to love it." },
          { jp: "いい においですね。こんばんは カレーの ようです。", gloss: "Smells good. Looks like it's curry tonight." },
        ],
      },
      {
        number: 45,
        courseNumber: 45,
        slug: "b2-mitai-da",
        sidebarLabel: "It seems (casual) — mitai da",
        titleJp: "〜みたいだ",
        objective: "The same guess as ようだ, in **everyday conversation**: “seems like…”.",
        exampleGloss: "“Looks like another accident — the trains have stopped.”",
        blocks: [
          {
            type: "table",
            label: "Connecting",
            headers: ["Before", "+ みたいだ"],
            rows: [
              ["{{verbe:verb}} short form", "おこって いる **みたい**"],
              ["{{adj:i-adj}} short form", "さむい **みたい**"],
              ["{{naadj:na-adj}}", "だめ **みたい** (nothing in between) · だめじゃない / だった / じゃなかった みたい"],
              ["{{nom:noun}}", "じこ **みたい** (nothing in between) · じこじゃない / だった / じゃなかった みたい"],
            ],
          },
          {
            type: "table",
            label: "ようだ vs みたいだ",
            headers: ["", "ようだ (文法44)", "みたいだ (文法45)"],
            rows: [
              ["{{verbe:Verb}} / {{adj:i-adj}}", "ねた ようだ", "ねた みたいだ"],
              ["{{naadj:na-adj}}", "すき**な** ようだ", "すき みたいだ"],
              ["{{nom:Noun}}", "じこ**の** ようだ", "じこ みたいだ"],
              ["Feel", "polite, a bit formal", "casual, spoken"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Noun / na-adj go **straight** to みたい: じこ みたい (✗ じこの みたい, ✗ だめな みたい).",
            "In casual speech, drop です: あれ、また じこ みたい。",
            "Same word as 文法24 (ハワイ みたいな ところ = a place **like** Hawaii) — context tells you if it means “like” or “seems”.",
          ],
        },
        examples: [
          { jp: "ちちは あさから おこって いる みたいで、なにも はなさないんです。", gloss: "My dad seems to have been angry since this morning — he won't say a word." },
          { jp: "きょうは あさから さむい みたいです。", gloss: "It seems it's been cold since this morning." },
          { jp: "この ペン、もう だめ みたいです。インクが でないんです。", gloss: "This pen seems to be dead. The ink won't come out." },
          { jp: "あれ、また じこ みたい。でんしゃが とまって いるよ。", gloss: "Huh, looks like another accident. The trains have stopped." },
          { jp: "けさは えきに がくせいが おおいです。にゅうがくしけんが ある みたいですね。", gloss: "Lots of students at the station this morning. Looks like there's an entrance exam." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 文法46 〜ようになる
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-you-ni-naru",
    jpTitle: "〜ように なる",
    title: "Changes over time",
    notions: [
      {
        number: 46,
        courseNumber: 46,
        slug: "b2-you-ni-naru",
        sidebarLabel: "Came to… / no longer — you ni naru",
        titleJp: "〜ように なる ／ 〜なく なる",
        titleKanji: "よう V",
        objective: "Describe a **change** over time: something you now do (or can do) — or no longer do.",
        exampleGloss: "“I've started getting up early.” / “I don't watch TV anymore.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: [
              "{{verbe:verb dict}} + **ように なる** → おきる**ように なりました** (new habit)",
              "{{verbe:verb ない}}: drop い + **く なる** → みない → みな**く なりました** (stopped)",
            ],
          },
          {
            type: "sub",
            label: "初級I — with the potential form: a new ability",
            blocks: [
              {
                type: "rule",
                lines: ["{{verbe:potential verb}} + **ように なる** → かける**ように なりました**"],
              },
            ],
          },
          {
            type: "rule",
            label: "To say how you changed",
            lines: ["**まえは** 〜が、**さいきん** 〜ように なりました ／ 〜なく なりました"],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Stopping = **〜なく なる** (✗ ないように なる).",
            "Dictionary form = new **habit** (たべる ように なった) · potential = new **ability** (およげる ように なった).",
            "It's a gradual change, so it often comes with さいきん, まえは〜が, 〜てから.",
          ],
        },
        examples: [
          { jp: "こどもの とき にく りょうりが すきでしたが、さいきん さかなを よく たべる ように なりました。", gloss: "As a kid I liked meat dishes, but lately I've started eating a lot of fish." },
          { jp: "ははは さいきん あまり おこらなく なりました。", gloss: "My mother doesn't get angry much anymore." },
          { jp: "しごとを はじめたので、あさ はやく おきる ように なりました。", gloss: "Since I started working, I've started getting up early." },
          { jp: "いそがしく なったので、テレビを みなく なりました。", gloss: "I got busy, so I stopped watching TV." },
          { jp: "にほんごで てがみが かける ように なりました。", gloss: "I can now write letters in Japanese. (初級I)" },
          { jp: "いもうとは まいにち れんしゅうして、およげる ように なりました。", gloss: "My little sister practised every day and learned to swim. (初級I)" },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 文法47 〜ことは〜が
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-koto-wa",
    jpTitle: "〜ことは 〜が",
    title: "I do, but…",
    notions: [
      {
        number: 47,
        courseNumber: 47,
        slug: "b2-koto-wa-ga",
        sidebarLabel: "I do, but… — koto wa … ga",
        titleJp: "〜ことは 〜が、〜",
        objective: "Admit something is true — **but** with a limit: “I can speak it, but not well”.",
        exampleGloss: "“I can speak Spanish, but not very well.”",
        blocks: [
          {
            type: "rule",
            label: "Pattern",
            lines: ["[A] ことは [A] が、[the limit / the problem]"],
          },
          {
            type: "table",
            label: "Same verb twice, same tense",
            headers: ["1st: short form + ことは", "2nd: polite + が", "Example"],
            rows: [
              ["{{verbe:dict}} こと**は**", "〜**ます**が", "はなせる ことは はなせますが"],
              ["{{verbe:た}} こと**は**", "〜**ました**が", "かいた ことは かきましたが"],
              ["{{verbe:〜ている}} こと**は**", "〜**ています**が", "もって いる ことは もって いますが"],
              ["{{verbe:する-noun}} こと**は**", "(noun) **します**が", "べんきょうする ことは (べんきょう) しますが"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Repeat the **same verb** in the **same tense**: かいた ことは かき**ました**が.",
            "After が comes the limit — it lowers expectations.",
            "With する-nouns you can drop the noun the 2nd time: べんきょうする ことは しますが…",
          ],
        },
        examples: [
          { jp: "スペインごが はなせる ことは はなせますが、あまり じょうずじゃ ありません。", gloss: "I can speak Spanish, but not very well." },
          { jp: "かんじは よめる ことは よめますが、かくのは じょうずじゃ ありません。", gloss: "I can read kanji, but I'm not good at writing them." },
          { jp: "てがみを かいた ことは かきましたが、まだ だして いません。", gloss: "I did write the letter, but I haven't sent it yet." },
          { jp: "くるまを もって いる ことは もって いますが、いそがしくて あまり のって いません。", gloss: "I do have a car, but I'm busy so I hardly drive it." },
          { jp: "べんきょうする ことは しますが、すぐ わすれて しまいます。", gloss: "I do study, but I forget right away." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 文法48 名詞の動詞＋名詞
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-ga-no",
    jpTitle: "めいしの どうし ＋ めいし",
    title: "が → の before a noun",
    notions: [
      {
        number: 48,
        courseNumber: 48,
        slug: "b2-ga-to-no",
        sidebarLabel: "が → の in a describing clause",
        titleJp: "めいしの どうし ＋ めいし",
        titleKanji: "名詞の動詞＋名詞",
        objective: "In a clause that describes a noun, the subject's **が** can become **の**: やけい**の** みえる レストラン.",
        exampleGloss: "“A restaurant with a night view.” / “The dish my friend made for me.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: [
              "{{nom:noun}} **が** {{verbe:verb short form}} + {{nom:noun}} → {{nom:noun}} **の** {{verbe:verb short form}} + {{nom:noun}}",
              "やけい**が** みえる レストラン → やけい**の** みえる レストラン",
            ],
          },
          {
            type: "paragraph",
            text: "Both are correct. の just sounds more natural in a short clause describing a noun — it builds on “verb short form + noun” that you already know.",
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Only **inside** a clause in front of a noun. At the end of a sentence, keep が: やけい**が** みえます (✗ やけいの みえます).",
            "Only the subject が becomes の. **を never changes**: りょうり**を** つくった ひと (✗ りょうりの つくった ひと).",
            "に / で / から stay as they are: ちち**に** もらった とけい.",
          ],
        },
        examples: [
          { jp: "やけいが みえる レストラン → やけいの みえる レストラン", gloss: "A restaurant with a night view." },
          { jp: "しゅうまつは やけいの みえる レストランで しょくじしたいんです。", gloss: "This weekend I'd like to eat at a restaurant with a night view." },
          { jp: "きゅうこうの とまる えきの そばに ひっこししたいです。", gloss: "I want to move near a station where the express stops." },
          { jp: "ともだちの つくって くれた りょうりは おいしかったです。", gloss: "The dish my friend made for me was delicious." },
          { jp: "ちちに もらった とけいを なくして しまいました。", gloss: "I lost the watch my father gave me. (に stays に)" },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 文法49 〜おかげ ／ せい
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-okage",
    jpTitle: "おかげ・せい",
    title: "Thanks to / because of",
    notions: [
      {
        number: 49,
        courseNumber: 49,
        slug: "b2-okage-sei",
        sidebarLabel: "Thanks to / because of — okage, sei",
        titleJp: "〜おかげで ／ 〜せいで",
        objective: "Give the cause of a result: **おかげで** when it's good (you're grateful), **せいで** when it's bad (you blame it).",
        exampleGloss: "“Thanks to my teacher, I got into university.” / “I ate too much last night, so my stomach is upset.”",
        blocks: [
          {
            type: "rule",
            label: "Pattern",
            lines: [
              "[reason] **おかげで**、[good result]",
              "[reason] **せいで**、[bad result]",
            ],
          },
          {
            type: "table",
            label: "Connecting",
            headers: ["Before", "+ おかげで / せいで"],
            rows: [
              ["{{verbe:verb}} short form", "てつだって くれた **おかげで** · たべすぎた **せいで**"],
              ["{{adj:i-adj}} short form", "すずしい **おかげで** · あつい **せいで**"],
              ["{{naadj:na-adj}}", "しずか**な** おかげで · ふべん**な** せいで (じゃない / だった / じゃなかった)"],
              ["{{nom:noun}}", "せんせい**の** おかげで · じこ**の** せいで (じゃない / だった / じゃなかった)"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "**おかげで** = good result, gratitude · **せいで** = bad result, blame.",
            "Noun + **の**, na-adj + **な**: みなさん**の** おかげで.",
            "Very often with 〜て くれた: ともだちが てつだって くれた おかげで.",
          ],
        },
        examples: [
          { jp: "せんせいの おかげで、だいがくに ごうかくする ことが できました。", gloss: "Thanks to my teacher, I got into university." },
          { jp: "ともだちが てつだって くれた おかげで、ひっこしが はやく おわりました。", gloss: "Thanks to my friends' help, the move was over quickly." },
          { jp: "みなさんの おかげで、ゆうしょうする ことが できました。", gloss: "Thanks to all of you, we won the championship." },
          { jp: "じこが あった せいで、ちこくしました。", gloss: "I was late because of an accident." },
          { jp: "ゆうべ、たべすぎた せいで、おなかの ちょうしが わるいです。", gloss: "I ate too much last night, so my stomach is upset." },
        ],
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────
// CHECKLIST
// ─────────────────────────────────────────────────────────────────

export const checklistBeginner2L6: ChecklistSection = {
  id: "checklist",
  title: "✅ Quick checklist — 文法42–49",
  sidebarLabel: "✅ Quick checklist (文法42–49)",
  items: [
    "**〜たばかり** = just did (feels recent) · like a time word: ばかり**です** / ばかり**の** N / ばかり**なのに** ≠ て-form ばかり いる (nothing but).",
    "**〜のに** = even though (surprise, complaint) · noun / na-adj + **な**のに · no request after it.",
    "**ようだ** = guess from a clue · noun + **の** / na-adj + **な** ようだ.",
    "**みたいだ** = casual ようだ · noun / na-adj go straight: じこ みたい, だめ みたい.",
    "**〜ように なる** = new habit (dict) / new ability (potential) · stopped = 〜**なく なる**.",
    "**〜ことは〜が**: same verb twice, same tense — かいた ことは かきましたが…",
    "**が → の** only inside a clause before a noun: やけい**の** みえる レストラン · を never changes.",
    "**おかげで** (good result) ↔ **せいで** (bad result) · noun + の, na-adj + な.",
  ],
};

// ─────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────

export const allNotionsBeginner2L6: Notion[] = groupsBeginner2L6.flatMap((g) => g.notions);

export function getNotionBySlugBeginner2L6(slug: string): Notion | undefined {
  return allNotionsBeginner2L6.find((notion) => notion.slug === slug);
}

export const totalGroupCountBeginner2L6 = groupsBeginner2L6.length;
export const totalNotionCountBeginner2L6 = allNotionsBeginner2L6.length;
