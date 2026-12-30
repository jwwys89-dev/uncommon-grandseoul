export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  // Blog collections, newest first. Drafts are hidden from the live site.
  const live = (p) => !p.data.draft;
  eleventyConfig.addCollection("posts_en", (api) =>
    api.getFilteredByGlob("src/en/blog/*.md").filter(live).sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection("posts_ko", (api) =>
    api.getFilteredByGlob("src/ko/blog/*.md").filter(live).sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection("all_posts", (api) =>
    api.getFilteredByGlob("src/*/blog/*.md").filter(live));

  // Case notes (real situations, anonymised). English pages only; the Korean list reuses the
  // same entries (ko_title / ko_summary) and links to the original Naver blog posts.
  eleventyConfig.addCollection("cases_en", (api) =>
    api.getFilteredByGlob("src/en/cases/*.md").filter(live)
      .sort((a, b) => (a.data.order || 99) - (b.data.order || 99)));
  eleventyConfig.addFilter("featured", (arr) => (arr || []).filter((p) => p.data.featured));
  // Pick case notes by file name, keeping the order given in the list.
  eleventyConfig.addFilter("bySlugs", (arr, slugs) =>
    (slugs || []).map((s) => (arr || []).find((p) => p.fileSlug === s)).filter(Boolean));

  eleventyConfig.addFilter("dateDisplay", (d, lang) =>
    new Date(d).toLocaleDateString(lang === "ko" ? "ko-KR" : "en-GB",
      { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Seoul" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  // Lightweight YouTube embed: shows our own thumbnail, loads the player only when clicked.
  eleventyConfig.addShortcode("youtube", (id, thumb, title, duration) => {
    const t = String(title || "").replace(/"/g, "&quot;");
    const img = thumb || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    return `<div class="yt" data-id="${id}"><a class="yt-play" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" aria-label="Play video: ${t}"><img src="${img}" alt="${t}" loading="lazy"><span class="yt-btn" aria-hidden="true"></span>${duration ? `<span class="yt-dur">${duration}</span>` : ""}</a></div>`;
  });
  // Wrap Markdown tables so a wide table scrolls sideways on a phone instead of stretching the whole page.
  eleventyConfig.amendLibrary("md", (md) => {
    md.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n';
    md.renderer.rules.table_close = () => "</table></div>\n";
  });
  eleventyConfig.addFilter("byCategory", (posts, key) => (posts || []).filter((p) => p.data.category === key));
  eleventyConfig.addFilter("topicLabel", (key, topics) => ((topics || []).find((t) => t.key === key) || {}).t || key || "");
  eleventyConfig.addFilter("langName", (langs, code) => (langs.find((l) => l.code === code) || {}).name || code);
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("absUrl", (path, base) => new URL(path, base).href);
  eleventyConfig.addFilter("readingTime", (content) => {
    const text = String(content || "").replace(/<[^>]+>/g, " ");
    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
