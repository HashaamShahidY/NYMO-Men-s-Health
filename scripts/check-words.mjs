/* Wording rules from the brief, tested on the built pages (run `npm run build` first).
   1. The homepage, header and footer never name testosterone, TRT or a medicine.
   2. No page uses promises, slang or claims about GPs that the brief rules out.
   3. No medicine names anywhere, including the example screens. */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const root = join(process.cwd(), ".next", "server", "app");
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) files.push(p); } })(root);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<(?:img|meta)[^>]*?(?:alt|content)="([^"]*)"[^>]*>/g, " $1 ").replace(/<[^>]+>/g, " ").replace(/&#x27;|&rsquo;|’/g, "'").replace(/\s+/g, " ");
const TREATMENT = /testosterone|\bTRT\b/i;
const BANNED = /\blow t\b|\bboost|\boptimi[sz]|\balpha\b|anti-?age?ing|get your (edge|life) back|\bvirility\b|sex drive|libido|\bmuscle|more energy|performance enhanc|miracle|guarantee|before and after|GPs? (often )?(miss|dismiss|ignore|under-?test)|life-?changing|\bcure\b/i;
const MEDICINES = /sildenafil|tadalafil|vardenafil|avanafil|viagra|cialis|levitra|nebido|sustanon|testogel|tostran|enanthate|cypionate|undecanoate|clomi(d|fene)|\bhcg\b|anastrozole|finasteride/i;
let bad = 0;
const hit = (f, rule, t) => { const m = t.match(rule); if (m) { bad++; console.error(`${f}: "${t.slice(Math.max(0, m.index - 40), m.index + 50).trim()}"`); } };
for (const p of files) {
  const f = relative(root, p), h = readFileSync(p, "utf8"), all = text(h);
  const header = text((h.match(/<header[\s\S]*?<\/header>/g) || []).join(" ")), footer = text((h.match(/<footer[\s\S]*?<\/footer>/g) || []).join(" "));
  if (f === "index.html") hit(f, TREATMENT, all);
  hit(f + " header", TREATMENT, header); hit(f + " footer", TREATMENT, footer);
  hit(f, BANNED, all); hit(f, MEDICINES, all);
}
console.log(`${files.length} pages checked, ${bad} problem${bad === 1 ? "" : "s"}.`);
process.exit(bad ? 1 : 0);
