import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import ts from "typescript";

const content = await readFile(new URL("../src/content/projects.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(content, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
const { projects } = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
const destination = new URL("../public/social/", import.meta.url);
await mkdir(destination, { recursive: true });

const cards = [
  { slug: "home", title: ["ASWIN R."], line: "AI & Full-Stack Development", kicker: "ENGINEERING PORTFOLIO" },
  ...projects.map(project => ({
    slug: project.slug,
    title: project.name.length > 24 && project.name.includes(" ") ? [project.name.split(" ")[0], project.name.split(" ").slice(1).join(" ")] : [project.name],
    line: project.category,
    kicker: "ASWIN R / CASE STUDY " + String(project.order).padStart(2, "0"),
  })),
];
const escapeXml = value => value.replace(/[&<>"']/g, match => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[match]);

await Promise.all(cards.map(async card => {
  const title = card.title.map((line, index) => '<text x="76" y="' + (card.title.length === 1 ? 329 : 271 + index * 82) + '">' + escapeXml(line) + "</text>").join("");
  const graphic = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">',
    '<path fill="#f6f3eb" d="M0 0h1200v630H0z"/><path fill="#29251e" d="M830 0h370v630H830z"/>',
    '<path d="M76 125h686M76 511h686M1015 75v480M850 315h330" fill="none" stroke="#9e9483" stroke-width="1"/>',
    '<g fill="none" stroke="#f48060" stroke-width="2"><circle cx="1015" cy="315" r="55"/><circle cx="1015" cy="315" r="92"/><circle cx="1015" cy="315" r="130"/><circle cx="1015" cy="315" r="164"/><path d="m1015 265 50 50-50 50-50-50Z"/></g>',
    '<rect x="76" y="80" width="10" height="10" fill="#a93822"/><text x="103" y="90" font-family="monospace" font-size="18" letter-spacing="2" fill="#625c52">' + escapeXml(card.kicker) + "</text>",
    '<g font-family="Arial, sans-serif" font-weight="bold" font-size="' + (Math.max(...card.title.map(line => line.length)) > 16 ? 71 : 96) + '" letter-spacing="-4" fill="#231f1a">' + title + "</g>",
    '<text x="79" y="413" font-family="Arial, sans-serif" font-size="31" fill="#a93822">' + escapeXml(card.line) + "</text>",
    '<text x="78" y="562" font-family="monospace" font-size="16" letter-spacing="1.5" fill="#625c52">COIMBATORE, INDIA</text></svg>',
  ].join("");
  await sharp(Buffer.from(graphic)).png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL(card.slug + ".png", destination)));
}));
