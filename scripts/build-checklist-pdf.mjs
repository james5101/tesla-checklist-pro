import fs from "node:fs";
import ts from "typescript";
import { jsPDF } from "jspdf";
const source = fs.readFileSync(
  new URL("../src/data/essentials.ts", import.meta.url),
  "utf8",
);
const js = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ES2020,
  },
}).outputText;
const { ESSENTIAL_CATEGORIES: categories, ESSENTIAL_ITEMS: items } =
  await import(
    `data:text/javascript;base64,${Buffer.from(js).toString("base64")}`
  );
const doc = new jsPDF({ unit: "pt", format: "letter" });
doc.setProperties({
  title: "Tesla delivery checklist - 24 essentials",
  author: "TeslaChecklistPro",
  subject: "Printable delivery checklist with notes",
});
for (let page = 0; page < 2; page++) {
  if (page) doc.addPage();
  doc.setTextColor(20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);
  doc.text("Tesla delivery checklist", 42, 46);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(80);
  doc.text("24 essentials | Free, independent delivery-day reference", 42, 64);
  doc.text("Model: ____________________   Date: ______________", 42, 85);
  let y = 115;
  for (const cat of categories.slice(page * 2, page * 2 + 2)) {
    doc.setTextColor(180, 25, 25);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(cat.label, 42, y);
    y += 21;
    for (const item of items[cat.id]) {
      doc.setDrawColor(130);
      doc.setLineWidth(0.6);
      doc.rect(43, y - 8, 9, 9);
      doc.setTextColor(20);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(item.title, 62, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(75);
      const lines = doc.splitTextToSize(item.spec, 504);
      doc.text(lines, 62, y + 13);
      y += 15 + lines.length * 10 + 10;
    }
    y += 12;
  }
  if (y > 688) throw new Error(`Checklist content too tall: ${y}`);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(20);
  doc.text("Notes / questions for your advisor", 42, y + 3);
  doc.setDrawColor(190);
  for (let line = y + 22; line < 735; line += 20) doc.line(42, line, 570, line);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(90);
  doc.text(
    "teslachecklistpro.com | Not affiliated with Tesla, Inc. | A short checklist, not a full inspection.",
    42,
    754,
  );
  doc.text(`${page + 1} / 2`, 570, 770, { align: "right" });
}
fs.writeFileSync(
  new URL("../public/tesla-delivery-checklist.pdf", import.meta.url),
  Buffer.from(doc.output("arraybuffer")),
);
console.log("Created two-page checklist PDF");
