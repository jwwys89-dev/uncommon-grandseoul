// A blog post is treated as a translation of another when both language
// folders contain a file with the SAME file name (e.g. src/en/blog/foo.md and src/ko/blog/foo.md).
import fs from "node:fs";
import path from "node:path";
export default function () {
  const list = (dir) => fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => path.basename(f, ".md"))
    : [];
  return { en: list("src/en/blog"), ko: list("src/ko/blog") };
}
