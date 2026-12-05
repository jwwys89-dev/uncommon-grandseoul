export default {
  layout: "case.njk",
  lang: "en",
  author: "Won Yong-sun",
  caseNote: true,
  permalink: (data) => (data.draft ? false : `/cases/${data.page.fileSlug}/`),
  eleventyComputed: {
    altEn: (data) => `/cases/${data.page.fileSlug}/`,
  },
};
