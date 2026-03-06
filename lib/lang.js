let lang = self.lang || {};

const yoast = __webpack_require__("./lib/languages/en.js");
console.log('yoast', yoast);
lang.Researcher = new yoast.Researcher();

self.lang = lang;
