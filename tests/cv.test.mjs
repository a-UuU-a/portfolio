import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PDFDict, PDFDocument, PDFHexString, PDFName, PDFString } from "pdf-lib";
import { authorParts, dateLabel, dateRangeLabel, loadPortfolio, makeCvData, periodLabel } from "../scripts/cv-data.mjs";

const portfolio = await loadPortfolio(fileURLToPath(new URL("../lib/portfolio-data.ts", import.meta.url)));
const website = "https://a-uuu-a.github.io/portfolio/en/";

test("the public CV combines selected projects and skills with the full awards and service records", () => {
  const cv = makeCvData(portfolio, "2026-12-18", website);
  assert.equal(cv.awards.length, portfolio.awards.length);
  assert.equal(cv.programs.length, portfolio.selectedPrograms.length);
  assert.equal(cv.service.length, portfolio.service.length);
  assert.deepEqual(cv.skills, portfolio.cvSkills);
  const ambixr = cv.projects.find((project) => project.name === "AmbiXR");
  assert.equal(ambixr.paperUrl, portfolio.intlRefereedDemosPosters.find((pub) => pub.id === "ambixr").link);
  assert.ok(cv.awards.some((award) => award.link === ambixr.award.url && award.title.includes(ambixr.award.title)));
  const origami = cv.projects.find((project) => project.name === "OrigamiWalls");
  assert.equal(origami.paperUrl, portfolio.intlConferences.find((pub) => pub.id === "origamiwalls").link);
});

test("the WISS 2026 demos retain author order, equal credit and links in the public PDF", async () => {
  const cv = makeCvData(portfolio, "2026-12-18", website);
  const group = cv.publicationGroups.find((item) => item.id === "domesticConferences");
  const demos = group.publications.filter((pub) => pub.link.includes("/WISS2026Proceedings/"));
  assert.deepEqual(demos.map((pub) => pub.link.split("/").pop()), ["1-A09.pdf", "2-B10.pdf"]);
  assert.deepEqual(demos.map((pub) => pub.authors.map((part) => part.text).join("")), [
    "村上 聡†，畠山 幸大†，大岡 凌†，藤田 和之，Guanghan Zhao，北村 喜文",
    "竹内 開徒，藤田 和之，村上 聡，北村 喜文",
  ]);
  assert.match(demos[0].authorNote, /contributed equally/);
  assert.equal(demos[1].authorNote, "");
  const pdf = await PDFDocument.load(readFileSync(new URL("../public/cv/akira-murakami-cv.pdf", import.meta.url)));
  const links = new Set();
  for (const page of pdf.getPages()) {
    for (const ref of page.node.Annots()?.asArray() ?? []) {
      const action = pdf.context.lookup(ref, PDFDict).lookupMaybe(PDFName.of("A"), PDFDict);
      const url = action?.lookupMaybe(PDFName.of("URI"), PDFString, PDFHexString);
      if (url) links.add(url.decodeText());
    }
  }
  for (const demo of demos) assert.ok(links.has(demo.link), demo.link);
});

test("the shared source retains every research publication, author, and Japanese title", () => {
  const cv = makeCvData(portfolio, "2026-10-24", website);
  for (const source of portfolio.publicationGroups.filter((group) => group.id !== "otherWritings")) {
    const group = cv.publicationGroups.find((item) => item.id === source.id);
    assert.equal(group.publications.length, source.publications.length);
    for (const pub of source.publications) {
      const rendered = group.publications.find((item) => item.title === pub.title);
      assert.equal(rendered.authors.map((part) => part.text).join(""), pub.authors.replace(/<[^>]*>/g, ""));
      assert.equal(rendered.japanese, source.language === "ja");
      assert.equal(rendered.link, pub.link || "");
      assert.equal(rendered.authorNote, pub.authorNote?.en || "");
    }
  }
  assert.deepEqual(authorParts('<strong><u>村上 聡</u></strong>，Smith & Jones'), [
    { text: "村上 聡", self: true }, { text: "，Smith & Jones", self: false },
  ]);
});

test("scheduled presentations and service stop being upcoming on their event date", () => {
  const before = makeCvData(portfolio, "2026-10-24", website);
  const onDate = makeCvData(portfolio, "2026-11-16", website);
  const demo = (cv) => cv.publicationGroups.find((group) => group.id === "intlRefereedDemosPosters").publications[0];
  assert.equal(demo(before).upcoming, true);
  assert.equal(demo(onDate).upcoming, false);
  assert.equal(before.service[0].upcoming, true);
  assert.equal(onDate.service[0].upcoming, false);
});

test("research publications are separated by language and other writing is omitted from the CV", () => {
  const cv = makeCvData(portfolio, "2026-10-24", website);
  assert.equal(cv.publicationGroups.some((group) => group.id === "otherWritings"), false);
  for (const group of cv.publicationGroups) {
    assert.equal(group.section, group.publications[0].japanese ? "Research Publications (Japanese)" : "Research Publications");
    assert.equal(group.publications[0].number, 1);
  }
});

test("concise CV wording retains funding and leaves the website copy intact", () => {
  const source = {
    ...portfolio.selectedPrograms[0],
    cv: { title: "Concise program title", details: ["Concise program detail"] },
  };
  const cv = makeCvData({ ...portfolio, selectedPrograms: [source] }, "2026-10-24", website);
  assert.equal(cv.programs[0].title, "Concise program title");
  assert.deepEqual(cv.programs[0].details, ["Concise program detail"]);
  assert.equal(cv.programs[0].funding, source.funding);
  assert.notEqual(source.title.en, cv.programs[0].title);
});

test("new entries flow through without template edits and are sorted newest first", () => {
  const addition = {
    title: { ja: "新しい実績", en: "A new program" }, date: "2026-10",
  };
  const cv = makeCvData({ ...portfolio, selectedPrograms: [...portfolio.selectedPrograms, addition] }, "2026-10-24", website);
  assert.equal(cv.programs[0].title, "A new program");
  assert.equal(cv.programs.length, portfolio.selectedPrograms.length + 1);
  const extra = { title: "New paper", authors: "<strong><u>Akira Murakami</u></strong>", venue: "A new venue", year: 2027 };
  const updated = makeCvData({
    ...portfolio,
    publicationGroups: portfolio.publicationGroups.map((group) => group.id === "intlConferences" ? { ...group, publications: [...group.publications, extra] } : group),
  }, "2027-01-01", website);
  assert.equal(updated.publicationGroups[0].publications[0].title, "New paper");
});

test("partial dates and open periods preserve the source's precision", () => {
  assert.equal(dateLabel("2025"), "2025");
  assert.equal(dateLabel("2025-04"), "Apr 2025");
  assert.equal(dateLabel("2026-10-24"), "24 Oct 2026");
  assert.equal(dateLabel(undefined), "");
  assert.equal(periodLabel({ start: "2024-10", end: "2026-09" }), "Oct 2024 – Sep 2026");
  assert.equal(periodLabel({ start: "2026-10" }), "Oct 2026 – Present");
  assert.equal(dateRangeLabel("2018-08-27", "2018-08-28"), "27–28 Aug 2018");
  assert.equal(dateRangeLabel("2025"), "2025");
});
