export default {
  layout: "post.njk",
  author: "Won Yong-seon",
  permalink: (data) => data.draft ? false : `/blog/${data.page.fileSlug}/`,
  eleventyComputed: {
    altEn: (data) => `/blog/${data.page.fileSlug}/`,
    altKo: (data) => data.translations.ko.includes(data.page.fileSlug) ? `/ko/blog/${data.page.fileSlug}/` : null,
  },
};
