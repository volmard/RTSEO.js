import {
  AnalysisWorkerWrapper,
  Paper,
} from 'yoastseo';

const isObject = require('lodash/isObject');

import { __, setLocaleData } from '@wordpress/i18n';
import { addFilter } from '@wordpress/hooks';
// setLocaleData( { "": {} }, "yoast-components" );
setLocaleData({
  '': {
    'domain': 'wordpress-seo', // Replace with your actual text domain
    'lang': 'de',
  },
  "Keyphrase density: The keyphrase was found 1 time.": [ 'Un artículo', '%d artículos' ],
}, 'wordpress-seo');

// addFilter(
//   'i18n.gettext',
//   'wordpress-seos',
//   // 'yoast-woo-seo',
//   (translatedText, text, domain) => {
//     // console.log('domain', domain);
//     // console.log('text', text);
//
//     if (domain === 'wordpress-seo') {
//       console.log('text', text);
//       console.log('translatedText', translatedText);
//       switch (text) {
//         case 'Hello, World!':
//           return '¡Hola, Mundo!';
//         case 'Read More':
//           return 'Leer Más (Adjusted)';f
//         // Add more cases as needed
//       }
//     }
//     return translatedText;
//   }
// );
addFilter(
  'ngettext_with_context',
  'wordpress-seo',
  (translatedText, text, context, domain) => {
    // console.log('domain', domain);
    // console.log('text', text);
    console.log('ngettext', text);

    if (domain === 'wordpress-seo') {
      console.log('n_text', text);
      console.log('n_translatedText', translatedText);
      switch (text) {
        case 'Hello, World!':
          return '¡Hola, Mundo!';
        case 'Read More':
          return 'Leer Más (Adjusted)';
        // Add more cases as needed
      }
    }
    return translatedText;
  }
);
addFilter(
  'i18n.ngettext',
  'wordpress-seo',
  (translation, single, plural, number, domain) => {
    // console.log('domain', domain);
    // console.log('text', text);
    console.log('ngettext', translation);

    if (domain === 'wordpress-seo') {
      console.log('n_text', text);
      console.log('n_translatedText', translatedText);
      switch (text) {
        case 'Hello, World!':
          return '¡Hola, Mundo!';
        case 'Read More':
          return 'Leer Más (Adjusted)';
        // Add more cases as needed
      }
    }
    return translatedText;
  }
);
addFilter(
  'has_translation',
  'wordpress-seo',
  (result, single, context, domain) => {
    // console.log('domain', domain);
    // console.log('text', text);
    console.log('has_translation', result);

  }
);

import Renderer from './renderer';
import Assessor from './assessor';
import Jed from 'jed';

// var _jed = require('jed');
// var _jed2 = _interopRequireDefault(_jed);
// var _i18n = require('@wordpress/i18n');

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

//
// App.prototype.constructI18n = function (translations) {
//   var defaultTranslations = {
//     domain: "js-text-analysis",
//     // eslint-disable-next-line camelcase
//     locale_data: {
//       "js-text-analysis": {
//         "": {}
//       }
//     }
//   };
//
//   // Use default object to prevent Jed from erroring out.
//   translations = translations || defaultTranslations;
//
//   return new _jed2.default(translations);
// };

const App = function (args) {
  if (!isObject(args)) {
    args = {};
  }

  this.config = args;
  this.callbacks = this.config.callbacks;
  this.i18n = this.constructI18n();
  // this.initWorker();
  this.initAssessorPresenters();
};

App.prototype.initWorker = function (url = null) {
  // const workerUnwrapped = new Worker(/* webpackChunkName: "yoast_worker" */ new URL('yoast_worker_2_0_lang.js', import.meta.url));
  // workerUnwrapped.postMessage({ language: 'en' });
  // this.worker = new AnalysisWorkerWrapper(workerUnwrapped);

  if (url) {
    this.worker = new AnalysisWorkerWrapper(new Worker(url));
    return;
  }
  this.worker = new AnalysisWorkerWrapper(new Worker(/* webpackChunkName: "yoast_worker" */ new URL('yoast_worker.js', import.meta.url)));
};

/**
 * Creates a fake i18n object because it's required throughout YoastSEO.js
 *
 * @returns {Object}
 */
App.prototype.constructI18n = function () {
  // Use the code below to see how the i18n is utilised and what its interface should be.
  function createHandler(message) {
    return function (target, thisArg, argumentsList) {};
  }

  const handler = {
    apply: createHandler('i18n object used as function'),
    get: function (target, thisArg, voidArgs) {
      return new Proxy(function () {}, {
        apply: function (p, thatArg, argumentsList) {
          if (['dgettext', 'dngettext'].indexOf(thisArg) !== -1) {
            return argumentsList[1];
          }

          if (['sprintf'].indexOf(thisArg) !== -1) {
            const string = argumentsList[0];
            if (string) {
              argumentsList.shift();
              return Jed.sprintf(string, argumentsList);
            }
          }
        },
      });
    },
  };

  return new Proxy({}, handler);
};

App.prototype.runAnalyzer = function () {
  console.log('App.prototype.runAnalyzer');
  // this.analyzerData = this.modifyData(this.rawData);
  this.analyzerData = this.rawData;
  let text = this.analyzerData.text;
  console.log(text);
  console.log(this.worker);
  const worker = this.worker;
  // worker._worker.onmessage = function(e) {
  //   console.log('Message received from worker');
  //   console.log(e.data);
  //   worker.handleMessage(e);
  // }
  worker.initialize({
    locale: 'de_DE',
    contentAnalysisActive: true,
    keywordAnalysisActive: true,
    logLevel: 'ERROR',
  }).then(() => {
    console.log('start analyzing');
    // The worker has been configured, we can now analyze a Paper.
    const paper = new Paper(text, {
      keyword: this.analyzerData.keyword,
      description: this.analyzerData.meta,
      url: this.analyzerData.url,
      title: this.analyzerData.metaTitle,
      titleWidth: this.analyzerData.titleWidth,
      // locale: this.config.locale,
      locale: 'de_DE',
      permalink: this.analyzerData.permalink,
    });

    return this.worker.analyze(paper);
  })
    .then((results) => {
      console.log('Analysis results:');
      console.log(results);
      const seo_results = results.result.seo[''].results; // @todo check how wp does it
      const assessor = new Assessor(seo_results, Paper);
      this.render.setAssessor(assessor);
      this.render.render(seo_results);
      // this.render.render(results.result.readability.results); // Object.values(obj)[0]; // returns 'someVal
    }).catch((error) => {
    console.error('An error occured while analyzing the text:');
    console.error(error);
  });
};

App.prototype.getData = function () {
  this.rawData = this.callbacks.getData();
  this.rawData.locale = this.config.locale;
};

/**
 * Initializes the assessorpresenters for content and SEO.
 *
 * @returns {void}
 */
App.prototype.initAssessorPresenters = function () {
  this.render = new Renderer({
    targets: {
      output: this.config.targets.output,
    },
    i18n: this.i18n,
    // i18n: _i18n,
  });
  // this.render.disableMarkerButtons();
};

export default App;