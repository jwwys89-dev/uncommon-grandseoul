export default {
  layout: "service.njk",
  lang: "en",
  eleventyComputed: {
    permalink: (data) => `/${data.page.fileSlug}/`,
  },
};
