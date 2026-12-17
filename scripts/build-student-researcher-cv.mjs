import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { asOfDate, loadPortfolio, makeCvData } from "./cv-data.mjs";
import { compileCv } from "./cv-pdf.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, "cv/.cache/akira-murakami-student-researcher-2027.pdf");
const asOf = asOfDate();
const portfolio = await loadPortfolio(join(root, "lib/portfolio-data.ts"));
const universityStart = portfolio.education.find((entry) => entry.id === "bachelors").period.start;
const data = makeCvData({
  ...portfolio,
  awards: portfolio.awards.filter((award) => award.date >= universityStart),
  selectedPrograms: portfolio.selectedPrograms.map((program) => ({
    ...program,
    funding: program.funding?.replace(/^Project funding: (.+)$/, "$1 in project funding"),
  })),
}, asOf, "https://a-uuu-a.github.io/portfolio/en/");
data.compact = true;

const japaneseVenueNames = {
  "ゲーム学会論文誌": "Journal of Game Amusement Society (2020)",
  "第30回日本バーチャルリアリティ学会大会 (VRSJ’25)": "30th Annual Conference of the Virtual Reality Society of Japan (VRSJ 2025)",
  "第34回インタラクティブシステムとソフトウェアに関するワークショップ (WISS’26)": "34th Workshop on Interactive Systems and Software (WISS 2026)",
  "第32回インタラクティブシステムとソフトウェアに関するワークショップ (WISS’24)": "32nd Workshop on Interactive Systems and Software (WISS 2024)",
  "「ゲームと教育」研究部会第12回研究会": "12th Game and Education Research Division Workshop, Game Amusement Society (2019)",
  "ゲーム学会第18回全国大会": "18th National Convention of the Game Amusement Society (2019)",
};
for (const group of data.publicationGroups.filter((group) => group.publications[0].japanese)) {
  const counts = new Map();
  for (const publication of group.publications) {
    const venue = publication.venue.split("，", 1)[0];
    const name = japaneseVenueNames[venue] ?? venue;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  group.venues = Array.from(counts, ([name, count]) => ({ name, count }));
}

await compileCv(data, asOf, output);
console.log(output);
