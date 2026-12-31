module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  safelist: {
    standard: ["open", "transition", "collapsed", "collapsing", "show", "active", "copied", "fa-sun", "fa-moon"],
    deep: [/data-theme/, /navbar-collapse/, /highlight/],
  },
};
