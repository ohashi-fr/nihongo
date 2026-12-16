/**
 * 初級2 — Lessons 4–5 (4・5課テスト scope).
 * Source: Shinjuku Japanese Language Institute (新宿日本語学校) — the 4・5課
 * test study sheet, textbook pages L4-3 受身I (pp.104–105), L4-4 受身II
 * (pp.110–111), L4-5 受身復習 (pp.116–117), and the class notebook
 * (ために, ように, それで, でも, 〜ば〜ほど, 命令, まま, ということです,
 * ように言う, 〜てほしい, passive verb list).
 *
 * Shares the "Beginner 2 · Lessons 4–5–6" tab with grammar-beginner2-l6.ts
 * (文法42–49).
 *
 * Numbering: number = courseNumber = 文法 number from the 期末テスト study list
 * (受身 30/31, ために 33, それで 34, ように 36, ば〜ほど 37, まま 38, 命令 39,
 * ように言う 40, てほしい 41). Two exceptions: ということです / って is
 * 表現32 伝言 (shown as 32), and 疑問詞＋でも has no number on the list — 35 is
 * inferred from the notebook order (between それで 34 and ように 36).
 * Tab wired with `numericLinks: false`. Slugs prefixed `b2-`, group ids
 * `g-b2-`, helpers suffixed `Beginner2L45`.
 *
 * Framing text (objectives, rules, attention, titles, glosses) in English.
 * Japanese in kana, spaced by phrase, as in the other modules.
 *
 * Inline markup: **bold** · __underline__ · {{nature:text}} pill
 * (verbe/compteur/nom/adj/naadj) · {{gloss:text}}.
 *
 * Supplemented (not in the source, standard N4): the verb + ために rule and
 * its 2 examples; 2 of the 3 それで examples; the だれでも／いつでも／どこでも
 * family and 1 でも example. Everything else is from the course.
 * Corrected from the notebook: あめが ふられました → あめに ふられました;
 * スピーチすれば スピーチほど → スピーチを すれば するほど;
 * おすしは せかいじゅうに たべられています → せかいじゅうで.
 */

import type { Group, Notion, ChecklistSection } from "./grammar-data";

export const groupsBeginner2L45: Group[] = [
  // ───────────────────────────────────────────────────────────────
  // 受身
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-ukemi",
    jpTitle: "うけみ",
    title: "The passive — 受身",
    notions: [
      {
        number: 30,
        courseNumber: 30,
        slug: "b2-ukemi-1",
        sidebarLabel: "Passive I — being done to",
        titleJp: "うけみ（I）",
        titleKanji: "受身 I",
        objective:
          "Say what someone **undergoes** because of someone else (“I was scolded by…”) — often with a feeling of nuisance.",
        exampleGloss: "“I was praised by the teacher.” / “My brother broke my PC.” / “I got caught in the rain.”",
        blocks: [
          {
            type: "table",
            label: "Making the passive form",
            headers: ["Group", "Rule", "Example"],
            rows: [
              ["{{verbe:Group 1}}", "final -u → -a + **れる** (う → **わ**れる)", "たたく → たた**か**れる · わらう → わら**わ**れる"],
              ["{{verbe:Group 2}}", "drop る + **られる**", "ほめる → ほめ**られる** · たべる → たべ**られる**"],
              ["{{verbe:Group 3}}", "irregular", "くる → **こられる** · する → **される**"],
            ],
          },
          {
            type: "rule",
            label: "Sentence pattern",
            lines: [
              "[A] は [B] **を** おこりました → A told B off (active)",
              "[B] は [A] **に** おこ**られ**ました → B was told off by A (passive)",
              "**B は** = the one who undergoes it · **A に** = the one who does it",
            ],
          },
          {
            type: "sub",
            label: "Type ② — something of mine gets acted on",
            blocks: [
              {
                type: "rule",
                lines: ["[B] は [A] **に** [B's thing] **を** + passive → わたしは おとうとに パソコン**を** こわされました"],
              },
              {
                type: "paragraph",
                text: "Japanese makes the **owner** the subject and keeps the thing with **を**: the owner is the one who suffers.",
              },
            ],
          },
          {
            type: "sub",
            label: "Type ③ — nuisance, even with verbs that take no object",
            blocks: [
              {
                type: "rule",
                lines: [
                  "Aさん**が** きました → Aさん**に** こられました",
                  "あめ**が** ふりました → あめ**に** ふられました",
                ],
              },
              {
                type: "paragraph",
                text: "With くる, ふる, なく… the passive adds one idea: **it happened to me and it was a bother** (a kind of regret).",
              },
            ],
          },
          {
            type: "table",
            label: "★ New verbs for the test",
            headers: ["Verb", "Meaning", "Passive"],
            rows: [
              ["ほめる", "praise", "ほめられる"],
              ["おこる", "get angry at, tell off", "おこられる"],
              ["しかる", "scold", "しかられる"],
              ["たたく", "hit, slap (with the hand)", "たたかれる"],
              ["なぐる", "punch, beat", "なぐられる"],
              ["ける", "kick", "けられる"],
              ["ふむ", "step on", "ふまれる"],
              ["かむ", "bite", "かまれる"],
              ["ぬすむ", "steal", "ぬすまれる"],
              ["おこす", "wake (someone) up", "おこされる"],
              ["わらう", "laugh (at)", "わらわれる"],
              ["なく", "cry", "なかれる"],
            ],
          },
          {
            type: "paragraph",
            text: "Also seen in class: よぶ → よばれる (call, invite) · えらぶ → えらばれる (choose) · なげる → なげられる (throw) · さそう → さそわれる (invite).",
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "The doer always takes **に**: せんせい**に** ほめられました (never が).",
            "Group 1 verbs in う → **わ**れる: わらう → わら**わ**れる, さそう → さそ**わ**れる.",
            "**おこられる** (got told off) ≠ **おこされる** (got woken up): おこる and おこす are two different verbs.",
            "Group 2 passive looks like the potential: たべられる = “is eaten” or “can eat” — context decides. Group 1 differs: よまれる (passive) ≠ よめる (potential).",
            "**ける** is Group 1 (けります, けって) — passive けられる.",
            "Passive verbs conjugate like Group 2: ほめられます, ほめられました, ほめられて.",
          ],
        },
        examples: [
          { jp: "（わたしは）テストで 100てんを とって、せんせいに ほめられました。", gloss: "I got 100 on the test and was praised by the teacher." },
          { jp: "しっぱいして、ははに おこられました。", gloss: "I messed up and got told off by my mother." },
          { jp: "（わたしは）はるさんに パーティーに さそわれました。", gloss: "Haru invited me to a party." },
          { jp: "（わたしは）どろぼうに かばんを ぬすまれました。", gloss: "A thief stole my bag. (type ②)" },
          { jp: "わたしは おとうとに パソコンを こわされました。", gloss: "My little brother broke my PC. (type ②)" },
          { jp: "Bさんは Aさんに ケーキを たべられました。", gloss: "A ate B's cake — B is the victim. (type ②)" },
          { jp: "（わたしは）Aさんに こられました。", gloss: "A came over — and it was a bother for me. (type ③)" },
          { jp: "きのう あめに ふられて、びょうきに なりました。", gloss: "Yesterday I got caught in the rain and got sick. (type ③)" },
        ],
      },
      {
        number: 31,
        courseNumber: 31,
        slug: "b2-ukemi-2",
        sidebarLabel: "Passive II — presenting famous things",
        titleJp: "うけみ（II）ゆうめいな ものを しょうかいする",
        titleKanji: "受身 II",
        objective:
          "Present well-known things — buildings, products, languages — when **who** did it doesn't matter (“Wine is made from grapes”).",
        exampleGloss: "“The Skytree was built in 2012.” / “Japanese manga is read all over the world.”",
        blocks: [
          {
            type: "rule",
            label: "The idea",
            lines: [
              "Subject = a **thing** · the doer = people in general → **not mentioned**",
              "**〜ています** = general fact, still true (つくられています) · **〜ました** = one-time event (たてられました)",
            ],
          },
          {
            type: "table",
            label: "Which particle?",
            headers: ["What you add", "Particle", "Example"],
            rows: [
              ["When (date)", "**に**", "スカイツリーは 2012ねん**に** たてられました"],
              ["Raw material — changed form", "**から**", "ワインは ぶどう**から** つくられています"],
              ["Material — still visible", "**で**", "いすは き**で** つくられています"],
              ["Place where it happens", "**で**", "まんがは せかいじゅう**で** よまれています"],
              ["Direction — sent to", "**に**", "じどうしゃは せかいじゅう**に** ゆしゅつされています"],
            ],
          },
          {
            type: "sub",
            label: "Two sentence shapes",
            blocks: [
              {
                type: "rule",
                lines: [
                  "[thing] **は** [place] **で** + passive → いちごは とちぎけん**で** つくられています (about the thing)",
                  "[place] **では** [thing] **が** + passive → あおもりけん**では** りんご**が** せいさんされています (about the place)",
                ],
              },
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "**せかいじゅう で or に?** Action happens there → **で** (よまれています, たべられています, のまれています). Sent out there → **に** (ゆしゅつされています). ✗ おすしは せかいじゅう**に** たべられています.",
            "**から vs で**: から = raw material that changed form (ぶどう → ワイン, ぎゅうにゅう → チーズ) · で = material you can still see (き → いす).",
            "No “by whom” here: the doer is everyone. For something done to a person, use Passive I.",
            "する-verbs: せいさんする → せいさん**される**, ゆしゅつする → ゆしゅつ**される**.",
          ],
        },
        examples: [
          { jp: "スカイツリーは 2012ねんに たてられました。", gloss: "The Skytree was built in 2012." },
          { jp: "ワインは ぶどうから つくられています。", gloss: "Wine is made from grapes. (raw material → から)" },
          { jp: "いすは きで つくられています。", gloss: "The chair is made of wood. (visible material → で)" },
          { jp: "いちごは とちぎけんで つくられています。", gloss: "Strawberries are grown in Tochigi." },
          { jp: "あおもりけんでは りんごが せいさんされています。", gloss: "In Aomori, apples are produced." },
          { jp: "にほんの まんがは せかいじゅうで よまれています。", gloss: "Japanese manga is read all over the world." },
          { jp: "にほんの おすしは せかいじゅうで たべられています。", gloss: "Japanese sushi is eaten all over the world." },
          { jp: "にほんの じどうしゃは せかいじゅうに ゆしゅつされています。", gloss: "Japanese cars are exported all over the world. (direction → に)" },
          { jp: "ブラジルでは ポルトガルごが はなされています。", gloss: "In Brazil, Portuguese is spoken." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // ために / ように
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-purpose",
    jpTitle: "もくてき「ために・ように」",
    title: "Purpose — ために / ように",
    notions: [
      {
        number: 33,
        courseNumber: 33,
        slug: "b2-tame-ni",
        sidebarLabel: "In order to / for — tame ni",
        titleJp: "〜ために",
        objective: "Give the goal of an action: “in order to…”, “for (my health)”.",
        exampleGloss: "“I do strength training every day for my health.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: [
              "{{nom:noun}} + **の ために** → けんこう**の ために**",
              "{{verbe:verb dict}} (an action you decide to do) + **ために** → はたらく**ために**",
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Nouns need **の**: けんこう**の** ために (✗ けんこうために).",
            "With a verb, ために needs an action **you control** (はたらく, かう, いく), with the same person doing both halves.",
            "For a result you can't fully control (be able to read, not catch a cold) → use **ように** (next).",
          ],
        },
        examples: [
          { jp: "けんこうの ために、まいにち きんトレを しています。", gloss: "For my health, I do strength training every day." },
          { jp: "にほんで はたらく ために、にほんごを べんきょうしています。", gloss: "I'm studying Japanese in order to work in Japan." },
          { jp: "あたらしい パソコンを かう ために、アルバイトを しています。", gloss: "I have a part-time job to buy a new PC." },
        ],
      },
      {
        number: 36,
        courseNumber: 36,
        slug: "b2-you-ni",
        sidebarLabel: "So that / so as not to — you ni",
        titleJp: "〜ように ／ 〜ないように",
        objective: "Say what you do **so that** a result happens — or doesn't (“so that I can read”, “so as not to be late”).",
        exampleGloss: "“I study kanji so that I can read the newspaper.” / “Be careful not to catch a cold.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: [
              "{{verbe:potential verb}} + **ように** → しんぶんが よめる**ように**",
              "{{verbe:verb ない}} + **ように** → ちこくしない**ように**",
            ],
          },
          {
            type: "sub",
            label: "〜ように している — making it a habit",
            blocks: [
              {
                type: "rule",
                lines: ["{{verbe:verb dict / ない}} + **ように している** → まいにち スポーツを する**ように しています**"],
              },
              {
                type: "paragraph",
                text: "An effort you keep up over time: “I make a point of…”.",
              },
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "**ために vs ように**: ために + action you control (はたらく ために) · ように + result you can't fully control: **potential** (よめる), **ない-form** (ちこくしない).",
            "“So as not to…” = **〜ないように**.",
            "Very common pair: 〜ないように **きを つけて ください** (be careful not to…).",
          ],
        },
        examples: [
          { jp: "しんぶんが よめるように、かんじを べんきょうしています。", gloss: "I'm studying kanji so that I can read the newspaper." },
          { jp: "ちこくしないように、はやく おきます。", gloss: "I get up early so as not to be late." },
          { jp: "かぜを ひかないように、きを つけて ください。", gloss: "Be careful not to catch a cold." },
          { jp: "けんこうの ために、まいにち スポーツを するように しています。", gloss: "For my health, I make a point of doing sport every day." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 命令 / ように言う / てほしい
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-tell",
    jpTitle: "めいれい・ひとに してほしいこと",
    title: "Telling others what to do",
    notions: [
      {
        number: 39,
        courseNumber: 39,
        slug: "b2-meirei",
        sidebarLabel: "Commands — imperative, nasai, na",
        titleJp: "めいれいけい ／ 〜なさい ／ 〜な",
        titleKanji: "命令形",
        objective: "Give a direct order (“Stop!”), a softer instruction (“Eat up.”) or a prohibition (“Don't come!”).",
        exampleGloss: "“STOP” (road sign) / “Eat up.” / “Don't worry.”",
        blocks: [
          {
            type: "table",
            label: "Three forms",
            headers: ["Group", "Command — Do!", "〜なさい — Do. (softer)", "Prohibition — Don't!"],
            rows: [
              ["{{verbe:Group 1}}", "-u → -e: とまる → とま**れ** (いく → いけ)", "ます-stem + **なさい**: とまり**なさい**", "dict + **な**: とまる**な**"],
              ["{{verbe:Group 2}}", "drop る + **ろ**: たべる → たべ**ろ**", "たべ**なさい**", "たべる**な**"],
              ["{{verbe:Group 3}}", "くる → **こい** · する → **しろ**", "き**なさい** · し**なさい**", "くる**な** · する**な**"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Plain command / prohibition = **very blunt**: emergencies, sports, road signs (とまれ), angry speech. Never to a superior.",
            "**〜なさい** = from someone with authority to someone younger: parent → child, teacher → student, test instructions.",
            "くる → **こい** (not くれ — くれ is “give me!”, from くれる).",
            "The polite versions you already know: 〜て ください (do) · 〜ないで ください (don't).",
          ],
        },
        examples: [
          { jp: "これを もって こい！", gloss: "Bring this here! (blunt)" },
          { jp: "もっと べんきょうしろ！", gloss: "Study harder! (blunt)" },
          { jp: "とまれ", gloss: "STOP — written on Japanese road signs." },
          { jp: "はやく たべなさい。", gloss: "Eat up, quickly. (parent → child)" },
          { jp: "ここで とまりなさい。", gloss: "Stop here. (instruction)" },
          { jp: "こっちに くるな！", gloss: "Don't come over here! (blunt)" },
          { jp: "しんぱいするな。", gloss: "Don't worry. (blunt, between close friends)" },
        ],
      },
      {
        number: 40,
        courseNumber: 40,
        slug: "b2-you-ni-iu",
        sidebarLabel: "Told someone to… — you ni iu",
        titleJp: "〜ように いう",
        titleKanji: "ように言う",
        objective:
          "Report an instruction indirectly (“Mom told the kids to go to bed early”) — and, in the passive, being told to do something.",
        exampleGloss: "“My mother told the children to go to bed early.” / “My wife told me not to forget the key.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: ["[A] は [B] **に** {{verbe:verb dict / ない}} + **ように いいました** → A told B to (not) …"],
          },
          {
            type: "sub",
            label: "Passive — being told to",
            blocks: [
              {
                type: "rule",
                lines: ["[B] は [A] **に** {{verbe:verb dict / ない}} + **ように いわれました** → B was told by A to (not) …"],
              },
              {
                type: "paragraph",
                text: "いう → いわれる is Passive I: the person who gets the instruction becomes the subject.",
              },
            ],
          },
          {
            type: "sub",
            label: "From a command to a report",
            blocks: [
              {
                type: "rule",
                lines: [
                  "「はやく ねなさい」 → はやく ねる**ように** いいました",
                  "「わすれないで」 → わすれない**ように** いいました",
                ],
              },
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Before ように: **dictionary form** or **ない-form** (ねる / わすれない) — not ます, not the command form.",
            "The person who is told takes **に**: こども**に** … いいました.",
          ],
        },
        examples: [
          { jp: "おかあさんは こどもに はやく ねるように いいました。", gloss: "The mother told the child to go to bed early." },
          { jp: "わたしは ちちに けっこんするように いわれました。", gloss: "My father told me to get married. (passive)" },
          { jp: "わたしは つまに カギを わすれないように いわれました。", gloss: "My wife told me not to forget the key. (passive)" },
        ],
      },
      {
        number: 41,
        courseNumber: 41,
        slug: "b2-te-hoshii",
        sidebarLabel: "I want someone to… — te hoshii",
        titleJp: "〜て ほしい ／ 〜ないで ほしい",
        objective: "Say you want **someone else** to do (or not do) something.",
        exampleGloss: "“I want my partner to eat this curry.” / “I'd like my partner not to smoke.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: [
              "[person] **に** {{verbe:verb て}} + **ほしいです** → こいびとに たべて**ほしいです**",
              "[person] **に** {{verbe:verb ないで}} + **ほしいです** → すわないで**ほしいです**",
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Three “wants”: {{nom:noun}} **が ほしい** (a thing) · V-**たい** (I do it myself) · [person] **に** V-**て ほしい** (**they** do it).",
            "The person you want to act takes **に**.",
            "Someone else's wish: 〜て **ほしいそうです** (I hear they want…).",
            "Said straight to a superior it sounds pushy — ask with 〜て もらえませんか instead.",
          ],
        },
        examples: [
          { jp: "こいびとに この カレーを たべて ほしいです。", gloss: "I want my partner to eat this curry." },
          { jp: "こいびとに たばこを すわないで ほしいです。", gloss: "I'd like my partner not to smoke." },
          { jp: "となりの へやの ひとに しずかに して ほしいです。", gloss: "I want the people next door to be quiet." },
          { jp: "せんせいは がくせいに まいにち LMSで べんきょうして ほしいそうです。", gloss: "I hear the teacher wants the students to study on the LMS every day." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // ということです / って
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-dengon",
    jpTitle: "きいた ことを つたえる",
    title: "Passing on what you heard",
    notions: [
      {
        number: 32,
        courseNumber: 32,
        badge: "表32",
        slug: "b2-to-iu-koto-desu",
        sidebarLabel: "Messages — tsutaete kudasai / to iu koto desu / tte",
        titleJp: "〜と つたえて ください ／ 〜ということです ／ 〜って",
        titleKanji: "表現32 伝言",
        objective:
          "Leave a message for someone (“Tell Mari I'll be late”) and pass on what you were told (“He says he'll come”) — formally with ということです, casually with って.",
        exampleGloss: "“Please tell Mari I'll be a little late.” / “Yamada's sick, apparently.”",
        blocks: [
          {
            type: "rule",
            label: "Leaving a message",
            lines: [
              "[person] **に** [message, short form] **と つたえて ください** → マリさん**に** すこし おくれる**と** つたえて ください",
              "[person] **に** {{verbe:verb dict / ない}} **ように つたえて ください** (an instruction, 文法40) → たなかさん**に** 10じに くる**ように** つたえて ください",
            ],
          },
          {
            type: "table",
            label: "Connecting",
            headers: ["Before", "Formal", "Casual"],
            rows: [
              ["{{verbe:verb}} short form", "くる **ということです**", "くる**って**"],
              ["{{adj:i-adj}}", "いそがしい **ということです**", "いそがしい**って**"],
              ["{{naadj:na-adj}} / {{nom:noun}}", "びょうき**だ ということです**", "びょうき**だって**"],
            ],
          },
          {
            type: "sub",
            label: "With the explaining のです / んです",
            blocks: [
              {
                type: "rule",
                lines: [
                  "{{naadj:na-adj}} / {{nom:noun}} + **な のです と いいました** → 「びょうきなのです」と いいました",
                  "casual → びょうき**なんだって** · {{verbe:verb}}: くる**んだって**",
                ],
              },
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "The person who gets the message takes **に**, the message takes **と**: マリさん**に** …おくれる**と** つたえて ください.",
            "{{nom:Noun}} / {{naadj:na-adj}}: **だ** before ということです / って (びょうき**だ**って) — but **な** before のです / んだって (びょうき**な**んだって).",
            "**って** = casual “they say / he said” — everywhere in everyday conversation.",
            "Close to the hearsay **そうです** you know: びょうきだ**そうです** ≈ びょうきだ**ということです** (sounds like relaying a message).",
          ],
        },
        examples: [
          { jp: "マリさんに すこし おくれると つたえて ください。", gloss: "Please tell Mari I'll be a little late." },
          { jp: "たなかさんに あしたは 10じに くるように つたえて ください。", gloss: "Please tell Tanaka to come at 10 tomorrow." },
          { jp: "たなかさんは あした くる ということです。", gloss: "Tanaka says he'll come tomorrow." },
          { jp: "やまださんは びょうきだ ということです。", gloss: "I'm told Yamada is sick." },
          { jp: "やまださん、びょうきだって。", gloss: "Yamada's sick, apparently. (casual)" },
          { jp: "リンさんは「びょうきなのです」と いいました。", gloss: "Lin said, “I'm sick (that's why).”" },
          { jp: "リンさん、びょうきなんだって。", gloss: "Lin's sick, apparently. (casual)" },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // まま
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-mama",
    jpTitle: "まま",
    title: "Left as it is",
    notions: [
      {
        number: 38,
        courseNumber: 38,
        slug: "b2-mama",
        sidebarLabel: "Left as it is — mama",
        titleJp: "〜まま",
        objective: "Say a state stays unchanged — often while something else happens (“fell asleep with the light on”).",
        exampleGloss: "“I fell asleep with the light on.” / “Her face is just as it was five years ago.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: [
              "{{verbe:verb た}} + **まま** → つけた**まま**",
              "{{nom:noun}} / {{compteur:time word}} + **の まま** → 5ねんまえ**の まま**",
            ],
          },
          {
            type: "rule",
            label: "Two shapes",
            lines: [
              "〜まま **です** → it's still in that state (でんきを つけた ままです)",
              "〜まま + {{verbe:verb}} → do B while A stays as it is (つけた まま ねる)",
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Always the **た-form** before まま, even about now or the future.",
            "Nuance: a state that **should have changed but didn't** — “just like that, without fixing it”.",
            "{{nom:Nouns}} and time words take **の**: 5ねんまえ**の** まま.",
          ],
        },
        examples: [
          { jp: "でんきを つけた ままです。", gloss: "I've left the light on." },
          { jp: "でんきを つけた まま ねて しまいました。", gloss: "I fell asleep with the light on." },
          { jp: "たべた まま ねて しまいました。", gloss: "I ate and went straight to sleep, leaving everything as it was." },
          { jp: "Aさんの かおは 5ねんまえの ままです。", gloss: "A's face is just as it was five years ago." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 〜ば〜ほど
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-hodo",
    jpTitle: "〜ば 〜ほど",
    title: "The more…, the more…",
    notions: [
      {
        number: 37,
        courseNumber: 37,
        slug: "b2-ba-hodo",
        sidebarLabel: "The more…, the more… — ba … hodo",
        titleJp: "〜ば 〜ほど",
        objective: "Say two things go up together: “the more A, the more B”.",
        exampleGloss: "“The cheaper, the better.” / “The further north you go, the colder it gets.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: ["[ば-form] + [**same word**, dict form] + **ほど** → いけば いく**ほど**"],
          },
          {
            type: "table",
            label: "By word type",
            headers: ["Category", "Pattern"],
            rows: [
              ["{{verbe:Verb}}", "いけ**ば** いく**ほど**"],
              ["{{verbe:する-verb}}", "スピーチを すれ**ば** する**ほど**"],
              ["{{adj:i-adj}}", "やすけれ**ば** やすい**ほど**"],
              ["{{naadj:na-adj}}", "しずか**なら** しずかな**ほど**"],
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Same word twice: **ば-form** first, then the **dictionary form** + ほど.",
            "With する: repeat only する — スピーチを **すれば するほど** (✗ スピーチすれば スピーチほど).",
            "Builds on the ば-form (文法13): Verb I -u → -e + ば · い-adj drop い + ければ.",
          ],
        },
        examples: [
          { jp: "やすければ やすいほど いいです。", gloss: "The cheaper, the better." },
          { jp: "きたへ いけば いくほど、さむく なります。", gloss: "The further north you go, the colder it gets." },
          { jp: "スピーチを すれば するほど、じょうずに なります。", gloss: "The more speeches you give, the better you get." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // それで
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-sorede",
    jpTitle: "それで",
    title: "And so — cause → result",
    notions: [
      {
        number: 34,
        courseNumber: 34,
        slug: "b2-sorede",
        sidebarLabel: "And so — sorede",
        titleJp: "せつぞくし「それで」",
        titleKanji: "接続詞",
        objective: "Link a cause (sentence 1) to what happened because of it (sentence 2): “…and so…”.",
        exampleGloss: "“I got caught in the rain yesterday. And so I got sick.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: ["Sentence 1 (cause)**。** **それで**、Sentence 2 (result)**。**"],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "Sentence 2 is a **fact / result**. No request, command or invitation after それで — use **だから** for those.",
            "**それで** = and so (cause → result) · **そして** = and / and then (adding, sequence).",
          ],
        },
        examples: [
          { jp: "きのう あめに ふられました。それで、びょうきに なって しまいました。", gloss: "I got caught in the rain yesterday. And so I got sick." },
          { jp: "けさ ねぼうしました。それで、がっこうに おくれました。", gloss: "I overslept this morning. And so I was late for school." },
          { jp: "でんしゃが とまりました。それで、タクシーで きました。", gloss: "The trains stopped. So I came by taxi." },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // 疑問詞＋でも
  // ───────────────────────────────────────────────────────────────
  {
    id: "g-b2-demo",
    jpTitle: "ぎもんし ＋ でも",
    title: "Any- — question word + でも",
    notions: [
      {
        number: 35,
        courseNumber: 35,
        slug: "b2-nan-demo",
        sidebarLabel: "Anything / anyone — question word + demo",
        titleJp: "ぎもんし ＋ でも",
        titleKanji: "疑問詞＋でも",
        objective: "Say “any… at all”: anything, anyone, anytime, anywhere — with a positive meaning.",
        exampleGloss: "“Anything is fine.” / “I like everything.”",
        blocks: [
          {
            type: "rule",
            label: "Rule",
            lines: ["なん**でも** (anything) · だれ**でも** (anyone) · いつ**でも** (anytime) · どこ**でも** (anywhere)"],
          },
          {
            type: "rule",
            label: "Don't mix them up",
            lines: [
              "なん**でも** いいです ✓ → anything is fine (positive)",
              "なに**も** 〜ない → nothing (negative): なにも たべません",
            ],
          },
        ],
        attention: {
          label: "Watch out",
          items: [
            "**でも** + positive (いい, すき, できる) = any… at all · **も** + negative = no… at all.",
            "なに → **なん**でも (the reading changes).",
            "Related: question word + **ても** = no matter… (文法26): なにを たべても おいしい.",
          ],
        },
        examples: [
          { jp: "A：なにが いいですか。 B：なんでも いいです。", gloss: "What would you like? — Anything's fine." },
          { jp: "なんでも すきです。", gloss: "I like everything (I'm not picky)." },
          { jp: "いつでも でんわして ください。", gloss: "Call me anytime." },
        ],
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────
// CHECKLIST
// ─────────────────────────────────────────────────────────────────

export const checklistBeginner2L45: ChecklistSection = {
  id: "checklist",
  title: "✅ Quick checklist — Beginner 2 · Lessons 4–5",
  sidebarLabel: "✅ Quick checklist (B2 · L4–5)",
  items: [
    "**Passive form**: Group 1 -u → -a + れる (う → **わ**れる) · Group 2 drop る + られる · くる → こられる · する → される.",
    "**Passive I**: [B **は**] [A **に**] V-passive · my thing: わたしは A に [thing] **を** V-passive · nuisance: あめ**に** ふられた.",
    "**おこられる** (got told off) ≠ **おこされる** (got woken up).",
    "**Passive II**: famous things, no doer · **ています** = general fact · **ました** = one-time (たてられました).",
    "**Passive II particles**: date **に** · raw material **から** (ぶどう → ワイン) · visible material **で** (き → いす) · place **で** (せかいじゅうで よまれる) · direction **に** (せかいじゅうに ゆしゅつされる).",
    "**ために** (noun + の / action you control) ↔ **ように** (potential, ない-form) · **ように している** = make a point of.",
    "**Commands**: とまれ / たべろ / こい / しろ · softer: ます-stem + **なさい** · don't: dict + **な**.",
    "**ように いう**: A は B に V (dict / ない) ように いいました · passive: ように **いわれました**.",
    "**〜て ほしい**: [person] **に** V-て ほしい (they do it) ≠ V-たい (I do it) ≠ N が ほしい (a thing).",
    "**伝言**: [person]**に** [message]**と** つたえて ください · passing it on: ということです / って · noun / na-adj + **だ**って · explaining: 〜**な**んだって.",
    "**まま**: V-**た** まま / N **の** まま — state left unchanged (つけた まま ねた).",
    "**〜ば〜ほど**: ば-form + dict form + ほど · する-verbs: すれば するほど.",
    "**それで** = cause → result (no request after it) ↔ **そして** = and / and then.",
    "**Question word + でも** = any (なんでも いい) ↔ **も + negative** = none (なにも ない).",
  ],
};

// ─────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────

export const allNotionsBeginner2L45: Notion[] = groupsBeginner2L45.flatMap((g) => g.notions);

const NOTION_SLUG_ALIASES_BEGINNER2L45: Record<string, string> = {
  // 受身 is split into two notions
  "b2-ukemi": "b2-ukemi-1",
  // ように / ないように
  "b2-nai-you-ni": "b2-you-ni",
};

export function getNotionBySlugBeginner2L45(slug: string): Notion | undefined {
  const resolved = NOTION_SLUG_ALIASES_BEGINNER2L45[slug] ?? slug;
  return allNotionsBeginner2L45.find((notion) => notion.slug === resolved);
}

export const totalGroupCountBeginner2L45 = groupsBeginner2L45.length;
export const totalNotionCountBeginner2L45 = allNotionsBeginner2L45.length;
