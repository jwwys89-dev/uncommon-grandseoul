// A blog post is treated as a translation of another when the language folders contain a file
// with the SAME file name (e.g. src/en/blog/foo.md and src/ko/blog/foo.md).
// Drafts and posts whose date has not come yet are left out, so nothing links to them early.
import fs from "node:fs";
import path from "node:path";
import langs from "./langs.js";
import { isLive } from "../_includes/blog-data.js";
export default function () {
  const list = (dir) => fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")).filter((f) => {
        const head = fs.readFileSync(path.join(dir, f), "utf8").split(/^---\s*$/m)[1] || "";
        const date = (head.match(/^date:\s*(\S+)/m) || [])[1];
        return isLive(/^draft:\s*true/m.test(head), date || 0);
      }).map((f) => path.basename(f, ".md"))
    : [];
  return Object.fromEntries(langs.map((l) => [l.code, list(`src/${l.code}/blog`)]));
}
