export default {
  layout: "post.njk",
  author: "원용선 안경사",
  permalink: (data) => data.draft ? false : `/ko/blog/${data.page.fileSlug}/`,
  eleventyComputed: {
    altKo: (data) => `/ko/blog/${data.page.fileSlug}/`,
    altEn: (data) => data.translations.en.includes(data.page.fileSlug) ? `/blog/${data.page.fileSlug}/` : null,
  },
};
