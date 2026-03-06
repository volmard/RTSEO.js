import {
  AnalysisWorkerWrapper,
  Paper,
} from 'yoastseo';

const isObject = require('lodash/isObject');

import Renderer from './renderer';
import Assessor from './assessor';
import Jed from 'jed';

// Default empty locale data (no translations)
const defaultLocaleData = {
  '': {
    'domain': 'wordpress-seo',
    'lang': 'en',
    'plural_forms': 'nplurals=2; plural=(n != 1);'
  }
};

const App = function (args) {
  if (!isObject(args)) {
    args = {};
  }

  this.config = args;
  this.callbacks = this.config.callbacks;

  // Get locale data from config, or use default (no translations)
  // Drupal can pass this from .po file or database
  this.localeData = this.config.localeData || defaultLocaleData;

  this.i18n = this.constructI18n();
  this.initAssessorPresenters();
};

App.prototype.initWorker = function (url = null) {
  console.log('[App] initWorker called');
  console.log('[App] Config locale:', this.config.locale);

  let workerInstance;

  if (url) {
    console.log('[App] Creating worker from URL:', url);
    workerInstance = new Worker(url);
  } else {
    console.log('[App] Creating worker from bundled yoast_worker.js');
    workerInstance = new Worker(/* webpackChunkName: "yoast_worker" */ new URL('yoast_worker.js', import.meta.url));
  }

  // Extract language code from locale (e.g., 'de_DE' -> 'de')
  const language = (this.config.locale || 'en').split('_')[0].toLowerCase();
  console.log('[App] Extracted language code:', language);

  // Send locale data to worker for translations
  console.log('[App] Sending locale data to worker...');
  console.log('[App] Locale data lang:', this.localeData?.['']?.lang || 'not set');
  console.log('[App] Translation keys:', Object.keys(this.localeData).length - 1);
  workerInstance.postMessage({
    type: 'setLocaleData',
    localeData: this.localeData,
    domain: 'wordpress-seo'
  });

  // Initialize worker with the correct language-specific Researcher
  console.log('[App] Sending initWorker message with language:', language);
  workerInstance.postMessage({
    type: 'initWorker',
    language: language
  });

  this.worker = new AnalysisWorkerWrapper(workerInstance);
  console.log('[App] ✅ Worker initialized');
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
  this.analyzerData = this.rawData;
  let text = this.analyzerData.text;
  const locale = this.config.locale || 'en_US';

  const worker = this.worker;
  worker.initialize({
    locale: locale,
    contentAnalysisActive: true,
    keywordAnalysisActive: true,
    logLevel: 'ERROR',
  }).then(() => {
    console.log('start analyzing');
    const paper = new Paper(text, {
      keyword: this.analyzerData.keyword,
      description: this.analyzerData.meta,
      url: this.analyzerData.url,
      title: this.analyzerData.metaTitle,
      titleWidth: this.analyzerData.titleWidth,
      locale: locale,
      permalink: this.analyzerData.permalink,
    });

    return this.worker.analyze(paper);
  })
    .then((results) => {
      console.log('Analysis results:');
      console.log(results);
      const seo_results = results.result.seo[''].results;
      const assessor = new Assessor(seo_results, Paper);
      this.render.setAssessor(assessor);
      this.render.render(seo_results);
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
      overall: this.config.targets.overall_score,
    },
    i18n: this.i18n,
    // i18n: _i18n,
  });
  // this.render.disableMarkerButtons();
};

export default App;