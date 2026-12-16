/**
 * Recap cards — one synthetic card per 文法, shown as a static "Recap" section
 * at the end of a grammar tab (replaces the Quick checklist on the tabs that
 * have one). For review, not for learning: what goes before the pattern for
 * each word type, one example, one trap.
 *
 * - row.type uses the site's word natures (verbe / adj / naadj / nom) so the
 *   label pill reuses the same colours as {{nature:…}} pills; "other" = a
 *   neutral pill (sentence, person, question word…).
 * - rule / example / trap are RichText (**bold** = the part to get right).
 * - example.jp is plain kana.
 * - Cards are ordered and split by lesson; badge = 文法 number ("表32" for
 *   表現32 伝言). 文法32 here is 場所＋中 (せかいじゅう), per the 動詞の接続
 *   review sheet.
 *
 * recapBeginner2L13 → "Beginner 2 · Lessons 1–2–3" tab (文法1–26)
 * recapBeginner2L46 → "Beginner 2 · Lessons 4–5–6" tab (文法30–49 + 表現32)
 */

import type { RichText } from "./grammar-data";

export type RecapWordType = "verbe" | "adj" | "naadj" | "nom" | "other";

export interface RecapRow {
  type: RecapWordType;
  label: string;
  rule: RichText;
  example: RichText;
}

export interface RecapCard {
  badge: string;
  title: string;
  meaning: string;
  rows: RecapRow[];
  example: { jp: string; gloss: string };
  trap: RichText;
}

export interface RecapLesson {
  id: string;
  title: string;
  cards: RecapCard[];
}

export interface RecapSection {
  id: "recap";
  title: string;
  sidebarLabel: string;
  lessons: RecapLesson[];
}

export const recapBeginner2L13: RecapSection = {
  id: "recap",
  title: "Recap — Beginner 2 · Lessons 1–2–3",
  sidebarLabel: "✅ Recap (B2 · L1–3)",
  lessons: [
    {
      id: "l1",
      title: "1〜2課 · 文法1–11",
      cards: [
        {
          badge: "1",
          title: "〜ましょうか",
          meaning: "shall I…? — offering help",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "ます stem + **ましょうか**",
              example: "もち**ましょうか**"
            }
          ],
          example: {
            jp: "にもつが おもそうですね。もちましょうか。",
            gloss: "Your bag looks heavy. Shall I carry it?"
          },
          trap: "**ましょうか** = I offer · **ましょう** = let's"
        },
        {
          badge: "2",
          title: "〜なければ ならない",
          meaning: "must",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "ない → **なければ**",
              example: "いか**なければ** なりません"
            },
            {
              type: "adj",
              label: "い-adj",
              rule: "**く** + なければ",
              example: "たか**くなければ**"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "+ **じゃなければ**",
              example: "べんり**じゃなければ**"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **じゃなければ**",
              example: "がくせい**じゃなければ**"
            }
          ],
          example: {
            jp: "ルールを まもらなければ なりません。",
            gloss: "You have to follow the rules."
          },
          trap: "Casual: 〜**なくちゃ** / 〜**なきゃ**"
        },
        {
          badge: "3",
          title: "〜ては いけない",
          meaning: "must not",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**て** form + は いけない",
              example: "あるいて**は いけません**"
            }
          ],
          example: {
            jp: "ここは きけんなので、あるいては いけません。",
            gloss: "It's dangerous here — you must not walk through."
          },
          trap: "Casual: 〜**ちゃ だめ** · で → **じゃ だめ** (あそんじゃ だめ)"
        },
        {
          badge: "4",
          title: "〜て しまう",
          meaning: "oops (regret) · all done",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**て** form + しまう",
              example: "わって **しまいました**"
            },
            {
              type: "other",
              label: "Casual",
              rule: "ちゃう · じゃう",
              example: "わっ**ちゃった** · のん**じゃった**"
            }
          ],
          example: {
            jp: "きょうとで かった おさらを わって しまいました。",
            gloss: "I broke the plate I bought in Kyoto."
          },
          trap: "Two meanings: regret (わった) or finished it all (ぜんぶ のんだ)"
        },
        {
          badge: "5",
          title: "〜なら",
          meaning: "if it's… · as for…",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form",
              example: "いく**なら**"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "drop だ",
              example: "ひま**なら**"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "drop だ",
              example: "フランスご**なら**"
            }
          ],
          example: {
            jp: "ちゅうごくごは はなせませんが、フランスごなら はなせます。",
            gloss: "I can't speak Chinese, but French, yes."
          },
          trap: "**ひまなら**, never ひまだなら"
        },
        {
          badge: "6",
          title: "〜ほうが いい",
          meaning: "you'd better (not)",
          rows: [
            {
              type: "verbe",
              label: "Do it",
              rule: "**た** form + ほうが いい",
              example: "やめ**た** ほうが いい"
            },
            {
              type: "verbe",
              label: "Don't",
              rule: "**ない** form + ほうが いい",
              example: "でかけ**ない** ほうが いい"
            }
          ],
          example: {
            jp: "たばこを やめた ほうが いいですよ。",
            gloss: "You'd better quit smoking."
          },
          trap: "Positive advice = **た** form, not dictionary"
        },
        {
          badge: "7",
          title: "〜はず",
          meaning: "should be — I'm sure, for a reason",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form",
              example: "わかる はず"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "+ **な**",
              example: "すき**な** はず"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **の**",
              example: "やすみ**の** はず"
            }
          ],
          example: {
            jp: "アメリカに すんで いたから、えいごが わかる はずです。",
            gloss: "He lived in America, so he should understand English."
          },
          trap: "A deduction from a reason (〜から、〜はず), not a guess"
        },
        {
          badge: "8",
          title: "〜まえに / 〜あとで",
          meaning: "before / after",
          rows: [
            {
              type: "verbe",
              label: "Before",
              rule: "**dictionary** + まえに",
              example: "くる まえに"
            },
            {
              type: "verbe",
              label: "After",
              rule: "**た** + あとで",
              example: "たべた あとで"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **の** まえに / あとで",
              example: "りょこう**の** まえに"
            }
          ],
          example: {
            jp: "ともだちが くる まえに、へやを そうじして おきます。",
            gloss: "Before my friend comes, I clean the room."
          },
          trap: "まえに = always dictionary form, even in the past"
        },
        {
          badge: "9",
          title: "〜て おく / 〜て ある",
          meaning: "do in advance · it's been done",
          rows: [
            {
              type: "verbe",
              label: "Prepare",
              rule: "X **を** + て + おく",
              example: "かって おきます"
            },
            {
              type: "verbe",
              label: "Done state",
              rule: "X **が** + て + ある",
              example: "かって あります"
            },
            {
              type: "other",
              label: "Casual",
              rule: "ておく → **とく** · でおく → **どく**",
              example: "そうじし**といて**"
            }
          ],
          example: {
            jp: "ともだちが くるから、へやを きれいに して おきます。",
            gloss: "My friend is coming, so I'll tidy the room in advance."
          },
          trap: "**を** + ておく (the action) · **が** + てある (the state)"
        },
        {
          badge: "10",
          title: "〜ながら",
          meaning: "while (two actions at once)",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "ます stem + **ながら**",
              example: "み**ながら**"
            }
          ],
          example: {
            jp: "アルバイトを しながら、だいがくで べんきょうして います。",
            gloss: "I study at university while working part-time."
          },
          trap: "Same person · the 2nd verb is the main action"
        },
        {
          badge: "11",
          title: "〜ばかり",
          meaning: "nothing but",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**て** + ばかり いる",
              example: "あそんで ばかり いる"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ ばかり",
              example: "まんが ばかり よむ"
            }
          ],
          example: {
            jp: "たべて ばかり いたので、ふとって しまいました。",
            gloss: "I did nothing but eat, so I put on weight."
          },
          trap: "Not **た**ばかり (just did — 42)"
        }
      ]
    },
    {
      id: "l2",
      title: "2課 · 文法12–19",
      cards: [
        {
          badge: "12",
          title: "じすうし ＋ 中（じゅう）",
          meaning: "all through a stretch of time",
          rows: [
            {
              type: "nom",
              label: "Time word",
              rule: "+ **じゅう**",
              example: "いちにち**じゅう** · いちねん**じゅう**"
            }
          ],
          example: {
            jp: "きのうは いちにちじゅう、ずっと あめが ふっていました。",
            gloss: "It rained all day yesterday."
          },
          trap: "Same 中, other reading after a する noun: かいぎ**ちゅう** (14)"
        },
        {
          badge: "13",
          title: "〜ば",
          meaning: "if",
          rows: [
            {
              type: "verbe",
              label: "Group I",
              rule: "-u → -e + **ば**",
              example: "か**けば**"
            },
            {
              type: "verbe",
              label: "Group II",
              rule: "る → **れば**",
              example: "たべ**れば**"
            },
            {
              type: "verbe",
              label: "Group III",
              rule: "irregular",
              example: "**くれば** · **すれば**"
            },
            {
              type: "verbe",
              label: "Negative",
              rule: "ない → **なければ**",
              example: "のま**なければ**"
            },
            {
              type: "adj",
              label: "い-adj",
              rule: "い → **ければ**",
              example: "たか**ければ**"
            },
            {
              type: "naadj",
              label: "な-adj · noun",
              rule: "+ **ならば**",
              example: "げんき**ならば**"
            }
          ],
          example: {
            jp: "たくさん かけば おぼえられます。",
            gloss: "If you write it a lot, you can memorize it."
          },
          trap: "**ば** general if · **と** always · **たら** concrete · **なら** about that"
        },
        {
          badge: "14",
          title: "する名詞 ＋ 中（ちゅう）",
          meaning: "in the middle of",
          rows: [
            {
              type: "nom",
              label: "する noun",
              rule: "+ **ちゅう**",
              example: "かいぎ**ちゅう** · しょくじ**ちゅう**"
            }
          ],
          example: {
            jp: "A：たなかさんは いらっしゃいますか。 B：いま、かいぎちゅうです。",
            gloss: "Is Tanaka in? — He's in a meeting right now."
          },
          trap: "Time word → **じゅう** (12) · する noun → **ちゅう**"
        },
        {
          badge: "15",
          title: "〜だけで なく 〜も",
          meaning: "not only… but also",
          rows: [
            {
              type: "nom",
              label: "Noun",
              rule: "だけ **じゃなく** / ではなく + N **も**",
              example: "こどもだけで なく おとな**も**"
            }
          ],
          example: {
            jp: "ディズニーランドは こどもだけでは なく、おとなも すきです。",
            gloss: "Not only kids but adults love Disneyland."
          },
          trap: "The 2nd item takes **も**"
        },
        {
          badge: "16",
          title: "〜ことも ある",
          meaning: "sometimes",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "short form + **ことも ある**",
              example: "あるく ことも あります · ない ことも"
            }
          ],
          example: {
            jp: "いつも バスで いきますが、たまに あるく ことも あります。",
            gloss: "I usually take the bus, but sometimes I walk."
          },
          trap: "Usually いつも〜が、たまに 〜ことも ある"
        },
        {
          badge: "17",
          title: "〜し、〜し",
          meaning: "and also (stacking reasons)",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form + **し**",
              example: "せまい**し**"
            },
            {
              type: "naadj",
              label: "な-adj · noun",
              rule: "+ **だ** + し",
              example: "ふべん**だ**し"
            }
          ],
          example: {
            jp: "せまいし、えきから とおいし、それに おみせが ないから ふべんです。",
            gloss: "It's cramped, far from the station, and there are no shops."
          },
          trap: "な-adj / noun keep **だ**: ふべんだし"
        },
        {
          badge: "18",
          title: "〜やすい / 〜にくい",
          meaning: "easy to / hard to",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "ます stem + やすい / にくい",
              example: "よみ**やすい** · たべ**にくい**"
            }
          ],
          example: {
            jp: "この ペンは かきやすいです。",
            gloss: "This pen is easy to write with."
          },
          trap: "Works like an い-adj: わかりやす**く** おしえる"
        },
        {
          badge: "19",
          title: "〜すぎる",
          meaning: "too much",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "ます stem + **すぎる**",
              example: "たべ**すぎる**"
            },
            {
              type: "adj",
              label: "い-adj",
              rule: "drop い + すぎる",
              example: "たか**すぎる**"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "+ すぎる",
              example: "かんたん**すぎる**"
            }
          ],
          example: {
            jp: "カラオケで うたいすぎて、のどが いたいんです。",
            gloss: "I sang too much at karaoke — my throat hurts."
          },
          trap: "いい → **よすぎる** · ない → **なさすぎる**"
        }
      ]
    },
    {
      id: "l3",
      title: "3課 · 文法20–26",
      cards: [
        {
          badge: "20",
          title: "〜と",
          meaning: "whenever — automatic result",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form + **と**",
              example: "はるに なる**と**"
            },
            {
              type: "naadj",
              label: "な-adj · noun",
              rule: "+ **だ** + と",
              example: "しずか**だ**と"
            }
          ],
          example: {
            jp: "はるに なると、さくらが さきます。",
            gloss: "When spring comes, the cherry trees bloom."
          },
          trap: "No request or wish after と — use たら"
        },
        {
          badge: "21",
          title: "〜ところ",
          meaning: "about to · doing · just did",
          rows: [
            {
              type: "verbe",
              label: "Before",
              rule: "dictionary + ところ",
              example: "べんきょうする ところ"
            },
            {
              type: "verbe",
              label: "During",
              rule: "ている + ところ",
              example: "あげて いる ところ"
            },
            {
              type: "verbe",
              label: "Just after",
              rule: "た + ところ",
              example: "いま きた ところ"
            }
          ],
          example: {
            jp: "これから べんきょうする ところなんです。",
            gloss: "I'm just about to study."
          },
          trap: "た ところ = this very moment · た ばかり = feels recent"
        },
        {
          badge: "22",
          title: "りゆうの 〜て",
          meaning: "because — a feeling, a state, can't",
          rows: [
            {
              type: "adj",
              label: "い-adj",
              rule: "い → **くて**",
              example: "あつ**くて** のめません"
            },
            {
              type: "verbe",
              label: "Verb",
              rule: "**て** form",
              example: "きいて びっくりしました"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **で**",
              example: "ゆき**で** とまりました"
            }
          ],
          example: {
            jp: "ゆきで でんしゃが とまりました。",
            gloss: "The trains stopped because of the snow."
          },
          trap: "No request after it — use から"
        },
        {
          badge: "23",
          title: "〜よう (I)",
          meaning: "like — but it isn't",
          rows: [
            {
              type: "nom",
              label: "Noun",
              rule: "+ **の** ようだ · ような N · ように V",
              example: "きょうだい**の** ようです"
            }
          ],
          example: {
            jp: "わたしたちは なかが よくて、まるで きょうだいの ようです。",
            gloss: "We get along — just like brothers."
          },
          trap: "23 = “like” (it isn't) · 44 = “seems” (it probably is)"
        },
        {
          badge: "24",
          title: "〜みたい",
          meaning: "like — casual",
          rows: [
            {
              type: "nom",
              label: "Noun",
              rule: "**nothing** + みたい · みたいな N · みたいに V",
              example: "ぬいぐるみ みたい"
            }
          ],
          example: {
            jp: "この ねこ、ぬいぐるみ みたい。",
            gloss: "This cat looks like a stuffed toy."
          },
          trap: "No の: ぬいぐるみみたい"
        },
        {
          badge: "25",
          title: "〜ても",
          meaning: "even if",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**て** + も · なくて + も",
              example: "かえって**も**"
            },
            {
              type: "adj",
              label: "い-adj",
              rule: "**くて** + も",
              example: "たか**くても**"
            },
            {
              type: "naadj",
              label: "な-adj · noun",
              rule: "+ **で**も",
              example: "げんき**でも**"
            }
          ],
          example: {
            jp: "たかくても、かいたいんです。",
            gloss: "Even if it's expensive, I want to buy it."
          },
          trap: "≠ でも (but) at the start of a sentence"
        },
        {
          badge: "26",
          title: "ぎもんし ＋ 〜ても",
          meaning: "no matter what / where…",
          rows: [
            {
              type: "other",
              label: "Question word",
              rule: "+ 〜**ても**",
              example: "なにを たべ**ても** · どこへ いっ**ても**"
            }
          ],
          example: {
            jp: "きょうとは どこへ いっても、おてらが あります。",
            gloss: "Wherever you go in Kyoto, there are temples."
          },
          trap: "Related: なんでも / どこでも"
        }
      ]
    }
  ],
};

export const recapBeginner2L46: RecapSection = {
  id: "recap",
  title: "Recap — Beginner 2 · Lessons 4–5–6",
  sidebarLabel: "✅ Recap (B2 · L4–6)",
  lessons: [
    {
      id: "l4",
      title: "4課 · 受身",
      cards: [
        {
          badge: "30",
          title: "うけみ I",
          meaning: "B undergoes what A does",
          rows: [
            {
              type: "verbe",
              label: "Group I",
              rule: "-u → -a + **れる** (う → **わ**れる)",
              example: "おこ**られる** · わら**われる**"
            },
            {
              type: "verbe",
              label: "Group II",
              rule: "る → **られる**",
              example: "ほめ**られる**"
            },
            {
              type: "verbe",
              label: "Group III",
              rule: "irregular",
              example: "**こられる** · **される**"
            },
            {
              type: "other",
              label: "Sentence",
              rule: "B は A **に** + passive",
              example: "せんせい**に** ほめられました"
            }
          ],
          example: {
            jp: "わたしは どろぼうに かばんを ぬすまれました。",
            gloss: "A thief stole my bag (my thing → を)."
          },
          trap: "Nuisance with no object: あめ**に** ふられました"
        },
        {
          badge: "31",
          title: "うけみ II",
          meaning: "famous things — nobody named",
          rows: [
            {
              type: "other",
              label: "Date",
              rule: "+ **に**",
              example: "2012ねん**に** たてられました"
            },
            {
              type: "other",
              label: "Raw material",
              rule: "+ **から** (it changed)",
              example: "ぶどう**から** つくられて います"
            },
            {
              type: "other",
              label: "Material",
              rule: "+ **で** (you still see it)",
              example: "き**で** つくられて います"
            },
            {
              type: "other",
              label: "Place / direction",
              rule: "**で** happens there · **に** sent there",
              example: "せかいじゅう**で** よまれる · せかいじゅう**に** ゆしゅつされる"
            }
          ],
          example: {
            jp: "にほんの まんがは せかいじゅうで よまれて います。",
            gloss: "Japanese manga is read all over the world."
          },
          trap: "General fact → **ています** · one-time event → **ました**"
        },
        {
          badge: "32",
          title: "〜中　じゅう / ちゅう",
          meaning: "all over · all through · in the middle of",
          rows: [
            {
              type: "nom",
              label: "Place",
              rule: "+ **じゅう** = all over",
              example: "せかい**じゅう** · にほん**じゅう**"
            },
            {
              type: "nom",
              label: "Time word (12)",
              rule: "+ **じゅう** = all through",
              example: "いちにち**じゅう** · いちねん**じゅう**"
            },
            {
              type: "nom",
              label: "する noun (14)",
              rule: "+ **ちゅう** = in the middle of",
              example: "かいぎ**ちゅう** · しょくじ**ちゅう**"
            }
          ],
          example: {
            jp: "きのうは いちにちじゅう あめが ふって いました。",
            gloss: "It rained all day yesterday."
          },
          trap: "ちゅう only after a する noun (かいぎ, しょくじ)"
        }
      ]
    },
    {
      id: "l5",
      title: "5課",
      cards: [
        {
          badge: "33",
          title: "〜ために",
          meaning: "in order to — a goal I control",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "dictionary form",
              example: "かう **ために**"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **の**",
              example: "けんこう**の** ために"
            }
          ],
          example: {
            jp: "あたらしい パソコンを かう ために、ちょきんして います。",
            gloss: "I'm saving up to buy a new PC."
          },
          trap: "Potential or ない → use **ように**, not ために"
        },
        {
          badge: "34",
          title: "それで",
          meaning: "and so — cause → result",
          rows: [
            {
              type: "other",
              label: "Sentences",
              rule: "[cause]。**それで**、[result]。",
              example: "すきでした。**それで** きました"
            }
          ],
          example: {
            jp: "こどもの ときから まんがが すきでした。それで にほんに きました。",
            gloss: "I've loved manga since I was a kid. So I came to Japan."
          },
          trap: "No request after それで — use だから"
        },
        {
          badge: "35",
          title: "ぎもんし ＋ でも",
          meaning: "any… at all",
          rows: [
            {
              type: "other",
              label: "Question word",
              rule: "+ **でも** + positive",
              example: "なん**でも** いい · だれ**でも** · いつ**でも** · どこ**でも**"
            },
            {
              type: "other",
              label: "Don't mix up",
              rule: "+ **も** + negative = none",
              example: "なに**も** たべません"
            }
          ],
          example: {
            jp: "A：なにが いいですか。 B：なんでも いいです。",
            gloss: "What would you like? — Anything's fine."
          },
          trap: "なに → **なん**でも"
        },
        {
          badge: "36",
          title: "〜ように",
          meaning: "so that — not fully up to me",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "potential",
              example: "はいれる **ように**"
            },
            {
              type: "verbe",
              label: "Verb",
              rule: "ない form",
              example: "ひかない **ように**"
            },
            {
              type: "verbe",
              label: "Verb (habit)",
              rule: "dictionary + **ように している**",
              example: "はしる ように して います"
            }
          ],
          example: {
            jp: "かぜを ひかない ように きを つけて ください。",
            gloss: "Be careful not to catch a cold."
          },
          trap: "**ために** = action I do on purpose · **ように** = a result I aim for"
        },
        {
          badge: "37",
          title: "〜ば 〜ほど",
          meaning: "the more…, the more…",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**ば** form + dictionary",
              example: "いけ**ば** いく**ほど**"
            },
            {
              type: "verbe",
              label: "する",
              rule: "**すれ**ば **する** ほど",
              example: "はなせば はなす ほど"
            },
            {
              type: "adj",
              label: "い-adj",
              rule: "**ければ** + い form",
              example: "やす**ければ** やすい ほど"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "**なら** + **な**",
              example: "しずか**なら** しずか**な** ほど"
            }
          ],
          example: {
            jp: "にほんは きたへ いけば いく ほど さむく なります。",
            gloss: "The further north you go in Japan, the colder it gets."
          },
          trap: "1st = **ば** form · 2nd = dictionary form"
        },
        {
          badge: "38",
          title: "〜まま",
          meaning: "left as it is",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**た** form",
              example: "つけ**た** まま"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **の**",
              example: "12がつ**の** まま"
            }
          ],
          example: {
            jp: "エアコンを つけた まま、でかけて しまいました。",
            gloss: "I went out and left the AC on."
          },
          trap: "Always the **た** form, even about now"
        },
        {
          badge: "39",
          title: "めいれい",
          meaning: "Do! · Do. · Don't!",
          rows: [
            {
              type: "verbe",
              label: "Group I",
              rule: "-u → **-e**",
              example: "とま**れ** · か**け** · ま**て** · よ**べ**"
            },
            {
              type: "verbe",
              label: "Group II",
              rule: "る → **ろ**",
              example: "たべ**ろ** · やめ**ろ**"
            },
            {
              type: "verbe",
              label: "Group III",
              rule: "irregular",
              example: "**こい** · **しろ**"
            },
            {
              type: "verbe",
              label: "Softer",
              rule: "ます stem + **なさい**",
              example: "たべ**なさい** · かき**なさい**"
            },
            {
              type: "verbe",
              label: "Don't!",
              rule: "dictionary + **な**",
              example: "たべる**な** · くる**な**"
            }
          ],
          example: {
            jp: "はやく ねなさい。",
            gloss: "Go to bed now. (parent → child)"
          },
          trap: "くる → **こい** (order) · **き**なさい · くる**な**"
        },
        {
          badge: "40",
          title: "〜ように いう",
          meaning: "tell someone to (not) do",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "dictionary / **ない** + ように いう",
              example: "ねる ように · しない ように"
            },
            {
              type: "other",
              label: "Active",
              rule: "A は B **に** … ように いいました",
              example: "ははは おとうと**に**…"
            },
            {
              type: "other",
              label: "Passive",
              rule: "B は A **に** … ように **いわれました**",
              example: "わたしは はは**に**…"
            },
            {
              type: "other",
              label: "Message",
              rule: "… ように **つたえて ください**",
              example: "10じに くる ように つたえて"
            }
          ],
          example: {
            jp: "わたしは ははに ゲームばかり しない ように いわれました。",
            gloss: "My mom told me not to play games all the time."
          },
          trap: "Never ます or a command before ように"
        },
        {
          badge: "表32",
          title: "でんごん",
          meaning: "leave / pass on a message",
          rows: [
            {
              type: "other",
              label: "Leave it",
              rule: "人**に** [short] **と** つたえて ください",
              example: "おくれる**と** つたえて"
            },
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short + **ということです** / **って**",
              example: "くる ということです · くるって"
            },
            {
              type: "nom",
              label: "Noun · な-adj",
              rule: "+ **だ** ということです / **だ**って",
              example: "びょうき**だ**って"
            }
          ],
          example: {
            jp: "マリさんに すこし おくれると つたえて ください。",
            gloss: "Please tell Mari I'll be a little late."
          },
          trap: "With んだって it's **な**: びょうき**な**んだって"
        },
        {
          badge: "41",
          title: "〜て ほしい",
          meaning: "I want someone to…",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**て** form + ほしい",
              example: "なって ほしい"
            },
            {
              type: "verbe",
              label: "Verb (not)",
              rule: "**ないで** + ほしい",
              example: "すわないで ほしい"
            },
            {
              type: "other",
              label: "Person",
              rule: "+ **に**",
              example: "むすこ**に**"
            }
          ],
          example: {
            jp: "むすこに いしゃに なって ほしいです。",
            gloss: "I want my son to become a doctor."
          },
          trap: "V-**たい** = I do it · V-**て ほしい** = they do it"
        },
        {
          badge: "42",
          title: "〜たばかり",
          meaning: "just did — it feels recent",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "**た** form + ばかり",
              example: "かった ばかり"
            },
            {
              type: "other",
              label: "Then",
              rule: "**です** · **の** + noun · **なのに**",
              example: "きた ばかりの とき"
            },
            {
              type: "verbe",
              label: "Not this (11)",
              rule: "**て** + ばかり いる = nothing but",
              example: "あそんで ばかり います"
            }
          ],
          example: {
            jp: "この パソコンは かった ばかりです。",
            gloss: "I just bought this PC."
          },
          trap: "**た**ばかり = just did · **て**ばかり いる = does nothing but"
        },
        {
          badge: "43",
          title: "〜のに",
          meaning: "even though — I'm frustrated",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form",
              example: "やくそくした **のに** · たかい のに"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "+ **な**",
              example: "ふべん**な**のに"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **な**",
              example: "にちようび**な**のに"
            }
          ],
          example: {
            jp: "にちようびなのに かいしゃへ いかなければ なりません。",
            gloss: "Even though it's Sunday, I have to go to work."
          },
          trap: "No request after のに"
        }
      ]
    },
    {
      id: "l6",
      title: "6課",
      cards: [
        {
          badge: "44",
          title: "〜ようだ",
          meaning: "it seems — from a clue",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form",
              example: "ねた ようだ · おいしい ようだ"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "+ **な**",
              example: "すき**な** ようだ"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **の**",
              example: "カレー**の** ようだ"
            }
          ],
          example: {
            jp: "しずかに なりましたね。こどもは もう ねた ようです。",
            gloss: "It's gone quiet. The kids seem to be asleep."
          },
          trap: "みたい takes nothing: じこ みたい"
        },
        {
          badge: "45",
          title: "〜みたいだ",
          meaning: "it seems — casual",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form",
              example: "あった みたい · さむい みたい"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "**nothing**",
              example: "だめ みたい"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "**nothing**",
              example: "じこ みたい"
            }
          ],
          example: {
            jp: "また じこが あった みたいです。",
            gloss: "Looks like there was another accident."
          },
          trap: "Past / negative do change: じこ**だった** みたい · じこ**じゃない** みたい"
        },
        {
          badge: "46",
          title: "〜ように なる",
          meaning: "a change over time",
          rows: [
            {
              type: "verbe",
              label: "Verb",
              rule: "dictionary = new habit",
              example: "おきる ように なる"
            },
            {
              type: "verbe",
              label: "Verb",
              rule: "potential = new ability",
              example: "かける ように なる"
            },
            {
              type: "verbe",
              label: "Verb (stopped)",
              rule: "ない → **なく なる**",
              example: "みな**く** なる"
            }
          ],
          example: {
            jp: "しごとを はじめたので、あさ はやく おきる ように なりました。",
            gloss: "Since I started work, I've been getting up early."
          },
          trap: "Never the た form · **みなく なる**, not みないように なる"
        },
        {
          badge: "47",
          title: "〜ことは 〜が",
          meaning: "it's true that…, but",
          rows: [
            {
              type: "verbe",
              label: "Dictionary",
              rule: "→ **ます**が",
              example: "はなせる ことは はなせ**ます**が"
            },
            {
              type: "verbe",
              label: "た form",
              rule: "→ **ました**が",
              example: "かいた ことは かき**ました**が"
            },
            {
              type: "verbe",
              label: "〜ている",
              rule: "→ **ています**が",
              example: "もって いる ことは もって い**ます**が"
            }
          ],
          example: {
            jp: "スペインごが はなせる ことは はなせますが、あまり じょうずじゃ ありません。",
            gloss: "I can speak Spanish, but not very well."
          },
          trap: "Same verb, same tense · short form, then polite"
        },
        {
          badge: "48",
          title: "が → の",
          meaning: "の inside a clause that describes a noun",
          rows: [
            {
              type: "nom",
              label: "Noun",
              rule: "**が** → **の** + verb + noun",
              example: "やけい**の** みえる レストラン"
            }
          ],
          example: {
            jp: "ともだちの つくって くれた りょうりは おいしかったです。",
            gloss: "The dish my friend made me was delicious."
          },
          trap: "Only before a noun · **を** never becomes の"
        },
        {
          badge: "49",
          title: "〜おかげで / せいで",
          meaning: "thanks to (good) / because of (bad)",
          rows: [
            {
              type: "verbe",
              label: "Verb · い-adj",
              rule: "short form",
              example: "てつだって くれた おかげで"
            },
            {
              type: "naadj",
              label: "な-adj",
              rule: "+ **な**",
              example: "しずか**な** おかげで"
            },
            {
              type: "nom",
              label: "Noun",
              rule: "+ **の**",
              example: "せんせい**の** おかげで"
            }
          ],
          example: {
            jp: "じこが あった せいで、ちこくしました。",
            gloss: "I was late because of an accident."
          },
          trap: "**おかげで** = good result · **せいで** = bad result"
        }
      ]
    }
  ],
};
