// Shared settings for every blog folder.
// A post goes live on its own date (09:00 Seoul time). Until then it is not built at all:
// the daily rebuild in .github/workflows picks it up when the day comes.
export const now = () => (process.env.BUILD_DATE ? new Date(process.env.BUILD_DATE) : new Date());
export const isLive = (draft, date) => !draft && new Date(date) <= now();

export default function blogData(lang, author) {
  const url = (l, slug) => (l === "en" ? `/blog/${slug}/` : `/${l}/blog/${slug}/`);
  const has = (data, l) => (data.translations[l] || []).includes(data.page.fileSlug);
  return {
    layout: "post.njk",
    author,
    permalink: (data) => (isLive(data.draft, data.page.date) ? url(lang, data.page.fileSlug) : false),
    eleventyComputed: {
      altEn: (data) => (has(data, "en") ? url("en", data.page.fileSlug) : null),
      altKo: (data) => (has(data, "ko") ? url("ko", data.page.fileSlug) : null),
      // Same article in every language that has it, for hreflang and the language menu.
      alts: (data) => data.langs.filter((l) => has(data, l.code))
        .map((l) => ({ code: l.code, tag: l.tag, url: url(l.code, data.page.fileSlug) })),
      imageAlt: (data) => data.imageAlt || (data.photoKey ? data.i18n[lang].photos[data.photoKey] : ""),
    },
  };
}
