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

await compileCv(data, asOf, output);
console.log(output);
