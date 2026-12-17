import type { DatePeriod, LocalizedText } from "./portfolio-i18n";

// Shared by the website and the English academic CV.
export const profile = {
  name: "Akira Murakami",
  displayName: { ja: "Akira MURAKAMI / 村上 聡", en: "Akira MURAKAMI" },
  email: "murakami.akira.q2@dc.tohoku.ac.jp",
  googleScholar: "https://scholar.google.com/citations?user=eAVxb5UAAAAJ",
  lab: "ICD Lab",
  cvIntroduction:
    "I am a Ph.D. student at the ICD Lab, Graduate School of Information Sciences, Tohoku University, advised by Prof. Yoshifumi Kitamura and Prof. Kazuyuki Fujita. " +
    "My research explores how physical and virtual workspaces can be adapted to people’s changing activities and needs. " +
    "My recent work focuses on shape-changing robotic furniture and architectural systems for reconfigurable spaces, as well as AI-assisted spatial layout editing in XR. " +
    "My earlier research was in mathematics, specifically combinatorial game theory, which I studied under Dr. Ryohei Miyadera.",
  biography: {
    ja: "I am a doctoral student at the ICD Lab, Tohoku University. I am interested in the intersection of Architecture and Human-Computer Interaction (HCI).",
    en: "I am a doctoral student at the ICD Lab, Graduate School of Information Sciences, Tohoku University. I am interested in the intersection of architecture and Human-Computer Interaction (HCI).",
  },
};

export type TaggedContent = {
  tags?: readonly string[];
  relatedLabel?: string | LocalizedText;
};

export type Publication = TaggedContent & {
  id: string;
  title: string;
  authors: string;
  authorNote?: LocalizedText;
  venue: string;
  year: number;
  link?: string;
  eventDate?: string;
};

// 各カテゴリごとの論文データ
export const intlJournals: Publication[] = [
  {
    id: "dice-games-journal-2020",
    title:
      "Mathematical Games of Dice - A Research Based Calculations Using Computer Algebra Systems",
    authors:
      "Ryohei Miyadera, <strong><u>Akira Murakami</u></strong>, Nazuki Terakawa, Keito Tanemura, Mao Fujino and Hisayoshi Sakahira",
    venue:
      "Solid State Technology, Vol. 63, No. 1s, pp. 619 - 629, 2020",
    year: 2020,
    link: "https://solidstatetechnology.us/index.php/JSST/article/view/749",
  },
  {
    id: "bogus-nim-journal-2020",
    title: "A Variant of Bogus Nim – Experimental Mathematics Approach",
    authors:
      "Ryohei Miyadera, Nazuki Terakawa, Keito Tanemura, <strong><u>Akira Murakami</u></strong>, Mariko Kashiwagi, Ryuhei Utsuhara",
    venue:
      "Solid State Technology, Vol. 63, No. 1s, pp. 662 – 669, 2020",
    year: 2020,
    link: "https://solidstatetechnology.us/index.php/JSST/article/view/753",
  },
];
export const domesticJournals: Publication[] = [
  {
    id: "dice-with-different-faces-2020",
    title: "面数が異なるサイコロを用いたサイコロゲームに関する研究",
    authors:
      "鈴木利菜，<strong><u>村上 聡</u></strong>，寺川渚月，坂本悠輔，宮寺良平，川上さくら",
    venue: "ゲーム学会論文誌，14-1，pp.14-17，2020",
    year: 2020,
  },
];
export const intlConferences: Publication[] = [
  {
    id: "origamiwalls",
    title: "OrigamiWalls: A Shape-Changing Robotic Partitioning System for Diverse Spatial Reconfigurations",
    tags: ["OrigamiWalls", "DIS2026"],
    relatedLabel: "OrigamiWalls",
    authors:
      "<strong><u>Akira Murakami</u></strong>, Kazuyuki Fujita, Yuki Onishi, and Yoshifumi Kitamura",
    venue: "Proceedings of the 2026 Designing Interactive Systems Conference (DIS ’26), Singapore, pp. 4559–4576, 2026 (Acceptance rate: 21%)",
    year: 2026,
    link: "https://doi.org/10.1145/3800645.3812904",
  },
  {
    id: "dice-games-icm-2020",
    title: "Mathematical Games of Dice - A Research Based Calculations Using Computer Algebra Systems",
    authors:
      "Ryohei Miyadera, <strong><u>Akira Murakami</u></strong>, Nazuki Terakawa, Keito Tanemura, Mao Fujino, Hisayoshi Sakahira, Masanori Fukui",
    venue: "The Proceedings of the 5th International Conference on Management, Engineering, Science, Social Science and Humanities, Penang, pp.54, 2020",
    year: 2020,
    link: "https://www.researchgate.net/profile/Khar-Ng-3/publication/347785430_Proceedings_iCon_MESSSH20/links/5fe3e22b92851c13feb48b4b/Proceedings-iCon-MESSSH20.pdf#page=71",
  },
  {
    id: "bogus-nim-icm-2020",
    title: "A Variant of Bogus Nim - Experimental Mathematics Approach",
    authors:
      "Ryohei Miyadera, Masanori Fukui, Nazuki Terakawa, Keito Tanemura, <strong><u>Akira Murakami</u></strong>, Mariko Kashiwagi, Ryuhei Utsuhara",
    venue:
      "The Proceedings of the 5th International Conference on Management, Engineering, Science, Social Science and Humanities, Penang, pp.55, 2020",
    year: 2020,
    link: "https://www.researchgate.net/profile/Khar-Ng-3/publication/347785430_Proceedings_iCon_MESSSH20/links/5fe3e22b92851c13feb48b4b/Proceedings-iCon-MESSSH20.pdf#page=72",
  },
  {
    id: "wythoff-with-a-pass-2019",
    title: "Wythoff’s Game with a Pass",
    authors:
      "Ryohei Miyadera, Mariko Kashiwagi, Masanori Fukui, <strong><u>Akira Murakami</u></strong>, Keito Tanemura, Itsuki Kitagawa, Kazuya Hiramatsu and Shintaro Kaiomto",
    venue: "JCDCG^3 2019, Tokyo, pp.100-101, 2019",
    year: 2019,
    link: "http://www.jcdcgg.u-tokai.ac.jp/JCDCG3_2019_abstracts_v1.pdf",
  },
  {
    id: "rugby-nim-2018",
    title: "“Rugby Nim” that is a Variant of “Sliding”",
    authors:
      "Ryohei Miyadera, Mariko Kashiwagi, Michitada Hayashi, Sintarou Kaimoto, Keito Tanemura, <strong><u>Akira Murakami</u></strong>, Ryuhei Utsuhara",
    venue: "JCDCG^3 2018, Manila, pp. 41-43, 2018",
    year: 2018,
    link: "https://drive.google.com/file/d/1RFaXEdKk5TUHc1QePWsdplOR7etRZOV1/view",
  },
  {
    id: "sliding-with-a-push-2018",
    title: "“Sliding With a Push” that is a Variant Of “Sliding”",
    authors:
      "Ryohei Miyadera, Mariko Kashiwagi, Nazuki Terakawa, Syouta Masuda, Keito Tanemura, Sintarou Kaimoto, Ryuhei Utsuhara, <strong><u>Akira Murakami</u></strong>",
    venue: "JCDCG^3 2018, Manila, pp. 39-41, 2018",
    year: 2018,
    link: "https://drive.google.com/file/d/1RFaXEdKk5TUHc1QePWsdplOR7etRZOV1/view",
  },
];
export const intlRefereedDemosPosters: Publication[] = [
  {
    id: "ambixr",
    title: "AmbiXR: Adaptive Visual Syntax for Resolving Ambiguous Instructions in LLM-Assisted XR Authoring",
    tags: ["AmbiXR", "VRST2026"],
    relatedLabel: "AmbiXR",
    authors:
      "<strong><u>Akira Murakami</u></strong><sup>*</sup>, Kodai Hatakeyama<sup>*</sup>, Ryo Ooka<sup>*</sup>, Kazuyuki Fujita, Guanghan Zhao, and Yoshifumi Kitamura",
    authorNote: {
      ja: "* equal contribution．",
      en: "* contributed equally.",
    },
    venue: "Proceedings of the 32nd ACM Symposium on Virtual Reality Software and Technology (VRST ’26), Sendai, Japan, Article 179, pp. 1–3, 2026 (Acceptance rate: 48%)",
    year: 2026,
    link: "https://doi.org/10.1145/3822517.3849962",
    eventDate: "2026-11-16",
  },
];
export const domesticConferences: Publication[] = [
  {
    id: "ambixr-wiss-2026",
    tags: ["AmbiXR", "WISS2026"],
    relatedLabel: "AmbiXR (WISS 2026)",
    title: "AmbiXR：自然言語によるXR空間編集における指示の曖昧さを解消するための適応的ユーザインタフェース提示",
    authors:
      "<strong><u>村上 聡</u></strong><sup>†</sup>，畠山 幸大<sup>†</sup>，大岡 凌<sup>†</sup>，藤田 和之，Guanghan Zhao，北村 喜文",
    authorNote: {
      ja: "† 村上 聡，畠山 幸大，大岡 凌は本研究に等しく貢献した．",
      en: "† The first three authors contributed equally.",
    },
    venue: "第34回インタラクティブシステムとソフトウェアに関するワークショップ (WISS’26)，デモ発表 1-A09，2026年12月，新潟",
    year: 2026,
    link: "https://www.wiss.org/WISS2026Proceedings/data/demo/1-A09.pdf",
    eventDate: "2026-12-09",
  },
  {
    id: "vertical-drawing-wiss-2026",
    tags: ["WISS2026"],
    relatedLabel: { ja: "垂直描画面のリダイレクション", en: "Vertical drawing redirection" },
    title: "傾斜可変な物理サーフェスを用いたバーチャル垂直描画面のリダイレクション",
    authors: "竹内 開徒，藤田 和之，<strong><u>村上 聡</u></strong>，北村 喜文",
    venue: "第34回インタラクティブシステムとソフトウェアに関するワークショップ (WISS’26)，デモ発表 2-B10，2026年12月，新潟",
    year: 2026,
    link: "https://www.wiss.org/WISS2026Proceedings/data/demo/2-B10.pdf",
    eventDate: "2026-12-10",
  },
  {
    id: "gaze-based-vibrotactile-feedback-2025",
    tags: ["VRSJ2025"],
    title:
      "複数の音源対象を持つコンテンツの視聴における視線に応じた振動触覚提示手法",
    authors:
      "金井 美桜，藤田 和之，<strong><u>村上 聡</u></strong>，齋藤 五大，北村 喜文",
    venue: "第30回日本バーチャルリアリティ学会大会 (VRSJ’25)，2025年9月，大阪",
    year: 2025,
    link: "https://conference.vrsj.org/ac2025/program/doc/3E2-06.pdf",
  },
  {
    id: "mame-page-vrsj-2025",
    tags: ["VRSJ2025"],
    title:
      "豆|頁：なんかきられてももどるやつ",
    authors:
      "菊池 勇吾, 金井 美桜, 佐々木 涼, <strong><u>村上 聡</u></strong>, 伊藤 勝徳, 尾形 優斗, 柴藤 りん, 佐藤 生琉, 西山 喜尋",
    venue: "第30回日本バーチャルリアリティ学会大会 (VRSJ’25)，2025年9月，大阪",
    year: 2025,
    link: "https://conference.vrsj.org/ac2025/program/doc/IVRC-05.pdf",
  },
  {
    id: "origami-partition-wiss-2024",
    tags: ["WISS2024"],
    title: "折紙構造を用いた自走式・形態変化パーティションデバイス",
    authors: "<strong><u>村上 聡</u></strong>，藤田 和之，北村 喜文",
    venue:
      "第32回インタラクティブシステムとソフトウェアに関するワークショップ (WISS’24)，2024年12月，新潟",
    year: 2024,
    link: "https://www.wiss.org/WISS2024Proceedings/data/demo//2-B08.pdf",
  },
  {
    id: "creativity-through-game-variants-2019",
    title: "ゲーム・パズルの変形・改良に着目した創造性発揮プロセスの実態把握",
    authors:
      "福井 昌則，柏木 麻理子，寺本 雅治，<strong><u>村上 聡</u></strong>，種村 圭依人，宮寺 良平，平嶋 宗",
    venue: "「ゲームと教育」研究部会第12回研究会，2019年3月，香川",
    year: 2019,
    link: "https://www.gameamusementsociety.org/article.php?story=GameEdu_12",
  },
  {
    id: "dice-games-gas-2019",
    title: "サイコロゲームの数学",
    authors:
      "寺川 渚月，<strong><u>村上 聡</u></strong>，柏木 麻里子，寺本 雅治，坂本 悠輔，宮寺 良平，北川 一希，平松 和也",
    venue: "ゲーム学会第18回全国大会，2019年12月，大阪",
    year: 2019,
    link: "https://www.gameamusementsociety.org/staticpages/index.php?page=GAS_18th_program",
  },
  {
    id: "wythoff-limited-rooks-2019",
    title: "Wythoff のゲームの変種-制限付きの 2 つの Rook",
    authors:
      "寺川 渚月，<strong><u>村上 聡</u></strong>，宮寺 良平，北川 一希，平松 和也，青山 あいほ，末續 鴻輝",
    venue: "ゲーム学会第18回全国大会，2019年12月，大阪",
    year: 2019,
    link: "https://www.gameamusementsociety.org/staticpages/index.php?page=GAS_18th_program",
  },
];
export const otherWritings: Publication[] = [
  {
    id: "dis-2026-report",
    tags: ["DIS2026"],
    title: "学会参加報告 DIS 2026",
    authors: "<strong><u>村上 聡</u></strong>",
    venue: "日本バーチャルリアリティ学会 学会参加報告，2026年7月27日",
    year: 2026,
    link: "https://vrsj.org/report/13581/",
  },
];

export const publicationGroups = [
  { id: "intlJournals", publications: intlJournals, language: "en" },
  { id: "domesticJournals", publications: domesticJournals, language: "ja" },
  { id: "intlConferences", publications: intlConferences, language: "en" },
  { id: "intlRefereedDemosPosters", publications: intlRefereedDemosPosters, language: "en" },
  { id: "domesticConferences", publications: domesticConferences, language: "ja" },
  { id: "otherWritings", publications: otherWritings, language: "ja" },
] as const;

export const advisors: LocalizedText = {
  ja: "Yoshifumi Kitamura, Kazuyuki Fujita",
  en: "Yoshifumi Kitamura, Kazuyuki Fujita",
};

type Education = {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  university?: LocalizedText;
  period: DatePeriod;
};

// Official English name: https://www.is.tohoku.ac.jp/en/
const informationSciences: LocalizedText = {
  ja: "東北大学大学院 情報科学研究科",
  en: "Graduate School of Information Sciences, Tohoku University",
};

const tohokuUniversity: LocalizedText = { ja: "東北大学", en: "Tohoku University" };

export const education: Education[] = [
  {
    id: "doctoral",
    degree: { ja: "Doctoral Program in Information Science", en: "Doctoral Program in Information Science" },
    institution: informationSciences,
    university: tohokuUniversity,
    period: { start: "2026-10", currentLabel: { ja: "Current", en: "Present" } },
  },
  {
    id: "masters",
    degree: { ja: "Master of Information Science", en: "Master of Information Sciences" },
    institution: informationSciences,
    university: tohokuUniversity,
    period: { start: "2024-10", end: "2026-09" },
  },
  {
    id: "bachelors",
    degree: { ja: "Bachelor of Engineering", en: "Bachelor of Engineering" },
    university: tohokuUniversity,
    institution: {
      // Official names: https://www.ecei.tohoku.ac.jp/eipe/
      // https://www.eng.tohoku.ac.jp/english/academics/studies/bachelor/eipe.html
      ja: "東北大学 工学部 電気情報物理工学科",
      en: "Department of Electrical, Information and Physics Engineering, School of Engineering, Tohoku University",
    },
    period: { start: "2021-04", end: "2024-09" },
  },
];

type Experience = {
  id: string;
  company: string;
  role: LocalizedText;
  description: LocalizedText;
  cv?: {
    description: string;
    project: { label: string; title: string; url: string };
  };
  period: DatePeriod;
  skills: string[];
};

export const experiences: Experience[] = [
  {
    id: "adansons",
    company: "Adansons, Inc.",
    role: { ja: "Engineer Intern", en: "Engineer Intern" },
    description: {
      ja: "触覚技術を活用した技能伝達に関する研究プロジェクトに参加し，企画から展示会向けのソフトウェアの開発までを担当しました．",
      en: "Contributed to research on haptic-based skill transfer, from project planning to the development of demonstration software showcased at CES 2025 and SXSW 2024.",
    },
    cv: {
      description: "Helped plan research on haptic skill transfer and developed demo software showcased at SXSW 2024 and CES 2025.",
      project: {
        label: "NEDO-commissioned project",
        title: "Development of a Bidirectional Remote Tactile Transmission AI System Using Ultrathin Haptic MEMS",
        url: "https://www.nedo.go.jp/news/press/AA5_101832.html",
      },
    },
    period: { start: "2021-10", end: "2025-11" },
    skills: ["iOS App Dev (Swift UI / AWS)", "VR App Dev (Unity)", "Web App Dev (Next.js / MUI / AWS)"],
  },
  {
    id: "bridge-ui",
    company: "Bridge UI, Inc.",
    role: { ja: "Research Intern", en: "Research Intern" },
    description: {
      ja: "研究用のモバイルアプリケーションおよび数学教育向けのWebアプリケーションの開発を経験しました．",
      en: "I developed mobile applications for research and web applications for mathematics education.",
    },
    period: { start: "2021-04", end: "2023-04" },
    skills: ["iOS App Dev (Swift UI)", "Web App Dev (Vue.js / Vuetify / Firebase)"],
  },
];

export type Work = TaggedContent & {
  id: number;
  title: string;
  description: LocalizedText;
  year: number;
  image: string;
  imageFit?: "cover" | "contain";
  link: string;
  linkLabel?: LocalizedText;
  openInNewTab?: boolean;
};

export const works: Work[] = [
  {
    id: 6,
    title: "AmbiXR",
    tags: ["AmbiXR", "VRST2026", "WISS2026", "MiTOHOKU2026"],
    image: "/works/ambixr.png",
    imageFit: "contain",
    description: {
      ja: "LLMを用いたXRオーサリングで，曖昧な指示を適応的な視覚表現によって明確化するシステム．",
      en: "An LLM-assisted XR authoring system that uses adaptive visual syntax to resolve ambiguous instructions.",
    },
    year: 2026,
    link: "https://youtu.be/2hukgXpCj9U",
    linkLabel: { ja: "動画を見る", en: "Watch video" },
    openInNewTab: true,
  },
  {
    id: 5,
    title: "OrigamiWalls",
    tags: ["OrigamiWalls", "DIS2026", "WISS2024"],
    image: "/works/origamiwalls.png",
    imageFit: "contain",
    description: {
      ja: "折紙構造を用いた，自走式・形態変化パーティションシステム．折りたたみ・曲面・平面を切り替えることで，多様な空間構成を実現します．",
      en: "A shape-changing robotic partition system based on origami structures. It transitions between folded, curved, and flat forms to support diverse spatial layouts.",
    },
    year: 2026,
    link: "https://www.youtube.com/watch?v=AJCRrbY47VU",
    linkLabel: { ja: "動画を見る", en: "Watch video" },
    openInNewTab: true,
  },
  {
    id: 4,
    title: "Ando Atlas",
    image: "/works/ando-atlas.svg",
    description: {
      ja: "安藤忠雄建築をめぐる写真の記録．球体の世界地図から，場所と写真をたどるビューアです．",
      en: "A photographic record of Tadao Ando’s architecture. Explore places and photographs through an interactive globe.",
    },
    year: 2026,
    link: "/ando/",
    openInNewTab: true,
  },
  {
    id: 1,
    title: "Rhizome",
    tags: ["Rhizome", "MiTOHOKU2024", "OpenHackU2022"],
    image: "/works/rhizome.png",
    description: {
      ja: "Rhizomeは会話内容をグラフネットワーク形式で自動で要約してくれる会議サポートツールです．",
      en: "A meeting support tool that automatically summarizes conversations as graph networks.",
    },
    year: 2024,
    link: "https://github.com/Set022525/Rhizome",
    openInNewTab: true,
  },
  {
    id: 2,
    title: "DigLike",
    tags: ["JPHACKS2022"],
    image: "/works/JPHACKS2022.png",
    description: {
      ja: "DigLikeはTwitterのいいねを自動で整理し，空き時間に聞けるPodcastに変換するアプリです．",
      en: "An app that organizes Twitter likes and turns them into podcasts to listen to in your spare time.",
    },
    year: 2022,
    link: "https://github.com/jphacks/A_2205",
    openInNewTab: true,
  },
  {
    id: 3,
    title: "Morbido",
    tags: ["BizIdeaCon2021"],
    image: "/works/morbido.png",
    description: {
      ja: "Mobidoは導電性繊維を用いたふわふわなセンサーです．",
      en: "A soft, fluffy sensor made with conductive fibers.",
    },
    year: 2021,
    link: "https://www.tohoku.ac.jp/japanese/2021/12/press20211222-01-idea.html",
    openInNewTab: true,
  },
];

export const cvProjects = [
  {
    id: "ambixr",
    name: "AmbiXR",
    description: "Developed an XR authoring system that combines generative AI with adaptive visual controls for natural-language scene editing. When a command is ambiguous about the target, scope, destination, or degree of an edit, the system lets users clarify their intent directly in the scene.",
    presentation: "ACM VRST 2026 (demo, co-first author)",
    awardId: "vrst-2026-demo",
    video: "https://www.youtube.com/watch?v=2hukgXpCj9U",
  },
  {
    id: "origamiwalls",
    name: "OrigamiWalls",
    description: "Developed a mobile robotic partition for reconfiguring shared workspaces. Its Tachi–Miura origami structure enables continuous transitions between compact, curved, and flat forms and an expansion ratio of up to 660%, using a single reel-type linear actuator.",
    presentation: "ACM DIS 2026 (full paper, first author)",
    video: "https://www.youtube.com/watch?v=r2cFbPhy1Xk",
  },
];

export const cvSkills = [
  ["Programming Languages", "C, C#, Python, JavaScript, TypeScript, Swift"],
  ["Web Frontend", "React/Next.js, Vue.js/Nuxt.js"],
  ["Backend & Cloud", "Node.js, FastAPI, Flask, AWS, Firebase"],
  ["iOS & XR", "SwiftUI, Unity"],
  ["Development Tools", "Git, GitHub, Docker"],
  ["Hardware Prototyping", "Electronic circuit prototyping, 3D printing, CAD (Fusion 360, KiCad)"],
  ["Research Methods", "Interaction concept development, user study design and execution, statistical analysis"],
];

export type PortfolioEntry = TaggedContent & {
  id: string;
  title: LocalizedText;
  // Optional concise English wording for the CV; other entries use the website copy.
  cv?: {
    title?: string;
    details?: string[];
    linkedDetails?: { label: string; url: string; text: string }[];
    funding?: string;
    link?: string;
  };
  funding?: string;
  details?: LocalizedText[];
  date?: string;
  endDate?: string;
  eventDate?: string;
  period?: DatePeriod;
  location?: string;
  contributors?: string[];
  contributorLanguage?: "ja" | "en";
  links?: { href: string; label: LocalizedText }[];
};

const vrstAwardsUrl = "https://vrst.acm.org/vrst2026/awards/";
const ivrcSeedUrl = "https://ivrc.net/2025/release2/";
const ivrcLeapUrl = "https://ivrc.net/2025/release3/";

export const awards: PortfolioEntry[] = [
  {
    id: "vrst-2026-demo",
    tags: ["AmbiXR", "VRST2026"],
    relatedLabel: "Best Demo Honorable Mention",
    title: {
      ja: "ACM VRST 2026 Best Demo Honorable Mention Award",
      en: "ACM VRST 2026 — Best Demo Honorable Mention Award",
    },
    cv: { link: vrstAwardsUrl },
    date: "2026-11",
  },
  {
    id: "vrst-2026-student-volunteer",
    tags: ["VRST2026"],
    relatedLabel: "Best Student Volunteer Award",
    title: {
      ja: "ACM VRST 2026 Best Student Volunteer Award",
      en: "ACM VRST 2026 — Best Student Volunteer Award",
    },
    cv: { link: vrstAwardsUrl },
    date: "2026-11",
  },
  {
    id: "ivrc-2025",
    tags: ["VRSJ2025"],
    relatedLabel: "IVRC 2025「なんきら☆」",
    title: {
      ja: "Interverse Virtual Reality Challenge (IVRC) 2025「豆|頁：なんかきられてももどるやつ」",
      en: "Interverse Virtual Reality Challenge (IVRC) 2025 — 「豆|頁：なんかきられてももどるやつ」",
    },
    date: "2025-09",
    endDate: "2025-10",
    cv: {
      title: "Interverse Virtual Reality Challenge (IVRC) 2025",
      link: "",
      details: ["Project: 「豆|頁：なんかきられてももどるやつ」 (HE|AD: something that gets cut and recovers)."],
      linkedDetails: [
        { label: "SEED Stage", url: ivrcSeedUrl, text: "Unity Award, CRI Middleware Award, and Audience Award." },
        { label: "LEAP Stage", url: ivrcLeapUrl, text: "Etsuko Ichihara Award and Audience Award. One of 10 finalists from 96 submissions." },
      ],
    },
    details: [
      {
        ja: "SEED Stageにおいて Unity賞，CRI・ミドルウェア賞，観客賞　受賞．",
        en: "SEED Stage: Unity Award, CRI Middleware Award, and Audience Award.",
      },
      {
        ja: "LEAP Stage進出（書類応募96作品のうち，書類審査を通過した20作品から審査員により選出された10作品の一つ）．",
        en: "Selected for the LEAP Stage as one of 10 projects chosen by the judges from 20 shortlisted projects, out of 96 submissions.",
      },
      {
        ja: "LEAP Stageにおいて 市原えつこ賞，観客賞　受賞．",
        en: "LEAP Stage: Etsuko Ichihara Award and Audience Award.",
      },
    ],
    links: [
      { href: ivrcSeedUrl, label: { ja: "SEED Stage 結果", en: "SEED Stage results" } },
      { href: ivrcLeapUrl, label: { ja: "LEAP Stage 結果", en: "LEAP Stage results" } },
      { href: "https://criware.info/ivrc-2025-seed/", label: { ja: "メディア掲載：CRIWARE", en: "Media coverage: CRIWARE" } },
    ],
  },
  {
    id: "hack-u-2022",
    tags: ["Rhizome", "OpenHackU2022"],
    relatedLabel: { ja: "Open Hack U 最優秀賞", en: "Open Hack U Grand Prize" },
    title: { ja: "Open Hack U 2022 Spring ONLINE 最優秀賞", en: "Open Hack U 2022 Spring ONLINE — Grand Prize" },
    cv: { title: "Yahoo! JAPAN’s Open Hack U 2022 Spring ONLINE — Grand Prize" },
    date: "2023-02",
    links: [{ href: "https://hacku.yahoo.co.jp/hacku2022spring_online/", label: { ja: "コンテスト公式ページ", en: "Contest website" } }],
  },
  {
    id: "business-2021",
    tags: ["BizIdeaCon2021"],
    title: { ja: "東北大学ビジネスアイデアコンテスト 2021 最優秀賞", en: "Tohoku University Business Idea Contest 2021 — Grand Prize" },
    cv: { funding: "300,000 JPY in commercialization support for the team." },
    date: "2021-12",
    links: [{ href: "https://www.tohoku.ac.jp/japanese/2021/12/press20211222-01-idea.html", label: { ja: "受賞のお知らせ", en: "Award announcement" } }],
  },
  {
    id: "web-contest-2020",
    title: { ja: "第21回全国中学高校 Webコンテスト 高校生の部 セミファイナリスト", en: "21st National Junior and Senior High School Web Contest — Semifinalist, High School Division" },
    date: "2020-02",
  },
  {
    id: "musashino-2019",
    title: { ja: "武蔵野大学数理工学コンテスト 奨励賞", en: "Musashino University Mathematical Engineering Contest — Encouragement Award" },
    date: "2019-11",
    links: [{ href: "https://prod-files-secure.s3.us-west-2.amazonaws.com/b7c9c44c-90c8-4194-bff1-3b351c1a5aeb/a6c945c5-5372-4dda-a71a-ede85a72b9ec/musashino_2019.pdf", label: { ja: "受賞資料（PDF）", en: "Award document (PDF)" } }],
  },
  {
    id: "sgh-2019",
    title: { ja: "SGH甲子園 日本語優秀賞", en: "SGH Koshien — Japanese Presentation Award" },
    date: "2019-03",
    details: [{
      ja: "「数学的活動によって創造的な人を育てる方法の研究とその方法のアジア圏での普及」",
      en: "Research on fostering creativity through mathematical activities and sharing these methods across Asia.",
    }],
    contributors: ["柏木 麻里子", "種村 圭依人", "村上 聡", "海本 晋太朗", "今西 敏都"],
    contributorLanguage: "ja",
  },
  {
    id: "jsec-2018",
    title: { ja: "高校生科学技術チャレンジ Jsec2018 入選", en: "Japan Science & Engineering Challenge (JSEC) 2018 — Selected Entry" },
    date: "2018-12",
  },
  {
    id: "science-castle-2018",
    title: { ja: "サイエンスキャッスル 優秀賞", en: "Science Castle — Excellence Award" },
    date: "2018-02",
  },
];

export const selectedPrograms: PortfolioEntry[] = [
  {
    id: "mitohoku-4",
    tags: ["MiTOHOKU2026"],
    relatedLabel: { ja: "MiTOHOKU 4期採択", en: "MiTOHOKU, 4th cohort" },
    title: {
      ja: "経済産業省 未踏的な地方の若手人材発掘育成支援事業補助金AKATSUKIプロジェクト - MiTOHOKU Program 4期採択",
      en: "Selected for the 4th cohort of the MiTOHOKU Program, METI AKATSUKI Project",
    },
    funding: "Project funding: 1,200,000 JPY",
    period: { start: "2026-08", end: "2027-01" },
    cv: { title: "MiTOHOKU Program, 4th cohort — METI AKATSUKI Project" },
    links: [{ href: "https://mitohoku.jp/", label: { ja: "MiTOHOKU Program", en: "MiTOHOKU Program" } }],
  },
  {
    id: "gp-ds",
    title: {
      ja: "東北大学データ科学国際共同大学院（GP-DS）プログラム採択",
      en: "Selected for the Graduate Program in Data Science (GP-DS), Tohoku University",
    },
    funding: "200,000 JPY/month + financial support for study abroad",
    cv: { title: "Graduate Program in Data Science (GP-DS), Tohoku University" },
    period: { start: "2025-04" },
    links: [{ href: "https://gp-ds.tohoku.ac.jp/", label: { ja: "GP-DS", en: "GP-DS" } }],
  },
  {
    id: "mitohoku-2",
    tags: ["MiTOHOKU2024"],
    relatedLabel: { ja: "MiTOHOKU 2期採択", en: "MiTOHOKU, 2nd cohort" },
    title: {
      ja: "経済産業省 未踏的な地方の若手人材発掘育成支援事業補助金AKATSUKIプロジェクト - MiTOHOKU Program 2期採択",
      en: "Selected for the 2nd cohort of the MiTOHOKU Program, METI AKATSUKI Project",
    },
    funding: "Project funding: 1,000,000 JPY",
    period: { start: "2024-07", end: "2025-01" },
    cv: { title: "MiTOHOKU Program, 2nd cohort — METI AKATSUKI Project" },
    links: [{ href: "https://mitohoku.jp/", label: { ja: "MiTOHOKU Program", en: "MiTOHOKU Program" } }],
  },
];

const seameoContributors = [
  "Ryohei Miyadera", "Daisuke Minematsu", "Masanori Fukui", "Yushi Nakaya",
  "Yuji Sasaki", "Jo Hagikura", "Shintaro Kaimoto", "Nazuki Terakawa",
  "Keito Tanemura", "Akira Murakami",
];

export const service: PortfolioEntry[] = [
  {
    id: "vrst-2026",
    tags: ["VRST2026"],
    relatedLabel: { ja: "VRST 2026 学生ボランティア", en: "VRST 2026 Student Volunteer" },
    title: { ja: "ACM VRST 2026 Student Volunteer", en: "ACM VRST 2026 — Student Volunteer" },
    date: "2026-11",
    eventDate: "2026-11-16",
  },
  {
    id: "chi-symposium-2025",
    tags: ["CHI2025"],
    relatedLabel: { ja: "CHI 2025 シンポジウム学生委員", en: "CHI 2025 Student Committee" },
    title: {
      ja: "市民公開講座 / 横浜市MICE次世代育成事業「CHI 2025 シンポジウム」学生委員",
      en: "CHI 2025 Symposium — Student Committee Member (Public Lecture / Yokohama MICE Next Generation Development Project)",
    },
    date: "2025-04",
    links: [{ href: "https://sigchi.jp/symposium/chi2025_symposium", label: { ja: "シンポジウム公式ページ", en: "Symposium website" } }],
  },
  {
    id: "wiss-2024",
    tags: ["WISS2024"],
    title: { ja: "WISS2024 学生ボランティア", en: "WISS 2024 — Student Volunteer" },
    date: "2024-12",
  },
  {
    id: "seameo-2019",
    title: { ja: "SEAMEO Education Agenda and Blended Mode Training Programme", en: "SEAMEO Workshop — Staff" },
    cv: { details: ["Problem-Solving and Computational Thinking Skills"] },
    date: "2019",
    location: "Seameo Recsam, Penang, Malaysia",
    details: [
      { ja: "’LearnT-SMArET with Promotion of Scientific/Mathematical’", en: "SEAMEO Education Agenda and Blended Mode Training Programme — LearnT-SMArET with Promotion of Scientific/Mathematical" },
      { ja: '"Problem-Solving and Computational Thinking Skills" スタッフ', en: "“Problem-Solving and Computational Thinking Skills”" },
    ],
    contributors: [...seameoContributors, "Itsuki Kitagawa", "Kazuya Hiramatsu"],
    contributorLanguage: "en",
  },
  {
    id: "seameo-2018",
    title: { ja: "SEAMEO Education Agenda and Blended Mode Training Programme", en: "SEAMEO Workshop — Staff" },
    cv: { details: ["Workshop on Enhancing Creativity through Transdisciplinary Mathematics Education"] },
    date: "2018-08-27",
    endDate: "2018-08-28",
    location: "Seameo Recsam, Penang, Malaysia",
    details: [
      { ja: "’LearnT-SMArET with Promotion of Scientific/Mathematical’", en: "SEAMEO Education Agenda and Blended Mode Training Programme — LearnT-SMArET with Promotion of Scientific/Mathematical" },
      { ja: "“Workshop on Enhancing Creativity through Transdisciplinary Mathematics Education” スタッフ", en: "“Workshop on Enhancing Creativity through Transdisciplinary Mathematics Education”" },
    ],
    contributors: seameoContributors,
    contributorLanguage: "en",
  },
];
