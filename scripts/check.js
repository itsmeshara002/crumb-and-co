const fs = require("node:fs");
const path = require("node:path");

const htmlPath = path.join(process.cwd(), "index.html");
const cssPath = path.join(process.cwd(), "style.css");
if (!fs.existsSync(htmlPath)) throw new Error("Missing index.html");
if (!fs.existsSync(cssPath)) throw new Error("Missing style.css");

const html = fs.readFileSync(htmlPath, "utf8");
const css = fs.readFileSync(cssPath, "utf8");

const required = [
  ["HTML5 doctype", /<!doctype html>/i],
  ["English document language", /<html\s+lang=["']en["']/i],
  ["character encoding", /<meta\s+charset=["']UTF-8["']/i],
  ["responsive viewport", /<meta\s+name=["']viewport["']/i],
  ["page title", /<title>[^<]+<\/title>/i],
  ["stylesheet link", /<link\s+rel=["']stylesheet["']\s+href=["']style\.css["']/i],
  ["main content landmark", /<main[\s>]/i],
  ["footer", /<footer[\s>]/i]
];
for (const [label, pattern] of required) {
  if (!pattern.test(html)) throw new Error(`HTML check failed: ${label} not found`);
}

const imageTags = html.match(/<img\b[^>]*>/gi) || [];
if (imageTags.length === 0) throw new Error("No image elements found");
imageTags.forEach((tag, index) => {
  if (!/\balt\s*=\s*["'][^"']*["']/i.test(tag)) {
    throw new Error(`Image ${index + 1} is missing an alt attribute`);
  }
});
if (!/\.hero\s*\{/.test(css) || !/@media\s*\(/.test(css)) {
  throw new Error("CSS check failed: expected hero and responsive media-query rules");
}

// Lightweight tag-balance check for this static HTML page.
const voidTags = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
const stack = [];
const tokens = html.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>/g) || [];
for (const token of tokens) {
  if (token.startsWith("<!--") || /^<!doctype/i.test(token)) continue;
  const match = token.match(/^<\s*(\/)?\s*([a-zA-Z][\w:-]*)/);
  if (!match) continue;
  const closing = Boolean(match[1]);
  const tag = match[2].toLowerCase();
  if (voidTags.has(tag)) continue;
  if (closing) {
    const expected = stack.pop();
    if (expected !== tag) {
      throw new Error(`HTML tag mismatch: closing </${tag}> but expected </${expected || "nothing"}>`);
    }
  } else if (!/\/\s*>$/.test(token)) {
    stack.push(tag);
  }
}
if (stack.length) throw new Error(`Unclosed HTML tag(s): ${stack.join(", ")}`);

console.log(`Checks passed: required metadata, ${imageTags.length} image alt attributes, CSS presence, and HTML tag balance.`);
