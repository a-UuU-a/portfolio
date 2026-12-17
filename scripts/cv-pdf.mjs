import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDict, PDFDocument, PDFHexString, PDFName, PDFString } from "pdf-lib";

const root = fileURLToPath(new URL("../", import.meta.url));
const cv = join(root, "cv");
const cache = join(cv, ".cache");

async function addLinkHover(pdfPath) {
  const document = await PDFDocument.load(readFileSync(pdfPath), { updateMetadata: false, throwOnInvalidObject: true });
  const { context } = document;
  // Each viewer scales these appearance streams to the link annotation rectangle.
  const form = { Type: "XObject", Subtype: "Form", FormType: 1, BBox: [0, 0, 1, 1], Resources: {} };
  const normal = context.register(context.stream("q Q\n", form));
  const rollover = context.register(context.stream("q /Hover gs 1 0.85 0.15 rg 0 0 1 1 re f Q\n", {
    ...form,
    Resources: { ExtGState: { Hover: { Type: "ExtGState", ca: 0.23, BM: "Multiply" } } },
  }));
  const appearance = context.obj({ N: normal, R: rollover });

  for (const page of document.getPages()) {
    for (const reference of page.node.Annots()?.asArray() ?? []) {
      const annotation = context.lookup(reference, PDFDict);
      if (annotation.get(PDFName.of("Subtype")) !== PDFName.of("Link") || annotation.has(PDFName.of("AP"))) continue;
      const action = annotation.lookupMaybe(PDFName.of("A"), PDFDict);
      const uri = action?.lookupMaybe(PDFName.of("URI"), PDFString, PDFHexString)?.decodeText();
      if (uri && /^https?:\/\//i.test(uri)) annotation.set(PDFName.of("AP"), appearance);
    }
  }

  writeFileSync(pdfPath, await document.save({ updateFieldAppearances: false }));
}

export async function compileCv(data, asOf, output) {
  mkdirSync(cache, { recursive: true });
  mkdirSync(dirname(output), { recursive: true });
  const name = data.compact ? "student-researcher" : "data";
  writeFileSync(join(cache, name + ".json"), JSON.stringify(data, null, 2) + "\n");
  const localTypst = join(cache, "bin/typst");
  const binary = process.env.TYPST_BIN || (existsSync(localTypst) ? localTypst : "typst");
  const temporary = join(cache, name + ".pdf");
  const result = spawnSync(binary, [
    "compile", "--root", root, "--font-path", join(cv, "fonts"), "--ignore-system-fonts",
    "--input", "data=.cache/" + name + ".json",
    "--creation-timestamp", String(Date.parse(asOf + "T00:00:00Z") / 1000),
    join(cv, "main.typ"), temporary,
  ], { stdio: "inherit" });
  if (result.error?.code === "ENOENT") throw new Error("Typst was not found. Run npm run cv:setup first (or set TYPST_BIN).");
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error("Typst compilation failed; the existing published PDF was kept.");
  await addLinkHover(temporary);
  renameSync(temporary, output);
}
