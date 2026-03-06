import {
  AnalysisWorkerWrapper,
  createWorker,
  Paper,
  Pluggable,
} from 'yoastseo';

// `url` needs to be the full URL to the script for the browser to know where to load the worker script from.
// This should be the script created by the previous code-snippet.
const url = 'http://localhost:8081/modules/contrib/yoast_seo/js/yoast_worker.js';
console.log('worker', createWorker(url));
const worker = new AnalysisWorkerWrapper(createWorker(url));
const isObject = require('lodash/isObject');

import Renderer from './renderer';
import Jed from 'jed';

// import formatAnalyzeResult from "./utils/formatAnalyzeResult";
// import { setResults } from "./redux/actions/results";
const App = function (args) {
  if (!isObject(args)) {
    args = {};
  }

  this.config = args;
  this.callbacks = this.config.callbacks;
  this.i18n = this.constructI18n();
  // this.pluggable = new Pluggable(this);
  this.initAssessorPresenters();
};

/**
 * Creates a fake i18n object because it's required throughout YoastSEO.js
 *
 * @returns {Object}
 */
App.prototype.constructI18n = function () {
  // TODO: Figure out the required i18n functions and link them to Drupal.

  // Use the code below to see how the i18n is utilised and what its interface should be.
  function createHandler(message) {
    return function (target, thisArg, argumentsList) {
      // console.log(message, argumentsList);
    };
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
  worker.initialize({
    locale: 'en_US',
    contentAnalysisActive: true,
    keywordAnalysisActive: true,
    logLevel: 'ERROR',
  }).then(() => {
    // The worker has been configured, we can now analyze a Paper.
    const paper = new Paper(text, {
      keyword: this.analyzerData.keyword,
      description: this.analyzerData.meta,
      url: this.analyzerData.url,
      title: this.analyzerData.metaTitle,
      titleWidth: this.analyzerData.titleWidth,
      locale: this.config.locale,
      permalink: this.analyzerData.permalink,
    });

    // const paper = new Paper( "Text to analyze", {
    //   keyword: "analyze",
    // } );

    // console.log('Paper:', paper);
    // console.log('analyze:', worker.analyze(paper));

    return worker.analyze(paper);
  }).then((results) => {
    console.log('Analysis results:');
    console.log(results);
    window.results = results;
    this.render.render(results.result.seo[""].results);
    // this.render.render(results.result.readability.results); // Object.values(obj)[0]; // returns 'someVal
  }).catch((error) => {
    console.error('An error occured while analyzing the text:');
    console.error(error);
  });
};

App.prototype.getData = function () {
  this.rawData = this.callbacks.getData();
  this.rawData.locale = this.config.locale;
}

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
  });
  // this.render.disableMarkerButtons();
}
//
// /**
//  * Function to fire the analyzer when all plugins are loaded.
//  *
//  * @returns {void}
//  */
// App.prototype.pluginsLoaded = function () {
//   this.getData();
//   this.runAnalyzer();
// };
//
// // ***** PLUGGABLE PUBLIC DSL ***** //
//
// /**
//  * Delegates to `YoastSEO.app.pluggable.registerPlugin`
//  *
//  * @param {string}  pluginName      The name of the plugin to be registered.
//  * @param {object}  options         The options object.
//  * @param {string}  options.status  The status of the plugin being registered. Can either be "loading" or "ready".
//  * @returns {boolean}               Whether or not it was successfully registered.
//  */
// App.prototype.registerPlugin = function (pluginName, options) {
//   return this.pluggable._registerPlugin(pluginName, options);
// };
//
// /**
//  * Delegates to `YoastSEO.app.pluggable.ready`
//  *
//  * @param {string}  pluginName  The name of the plugin to check.
//  * @returns {boolean}           Whether or not the plugin is ready.
//  */
// App.prototype.pluginReady = function (pluginName) {
//   return this.pluggable._ready(pluginName);
// };
//
// /**
//  * Delegates to `YoastSEO.app.pluggable.reloaded`
//  *
//  * @param {string} pluginName   The name of the plugin to reload
//  * @returns {boolean}           Whether or not the plugin was reloaded.
//  */
// App.prototype.pluginReloaded = function (pluginName) {
//   return this.pluggable._reloaded(pluginName);
// };
//
// /**
//  * Delegates to `YoastSEO.app.pluggable.registerModification`
//  *
//  * @param {string}      modification    The name of the filter
//  * @param {function}    callable      The callable function
//  * @param {string}      pluginName        The plugin that is registering the modification.
//  * @param {number}      priority      (optional) Used to specify the order in which the callables associated with a particular filter are
//  called.
//  *                          Lower numbers correspond with earlier execution.
//  * @returns      {boolean}           Whether or not the modification was successfully registered.
//  */
// App.prototype.registerModification = function (modification, callable, pluginName, priority) {
//   return this.pluggable._registerModification(modification, callable, pluginName, priority);
// };
//
// /**
//  * Registers a custom assessment for use in the analyzer, this will result in a new line in the analyzer results.
//  * The function needs to use the assessmentresult to return an result  based on the contents of the page/posts.
//  *
//  * Score 0 results in a grey circle if it is not explicitly set by using setscore
//  * Scores 0, 1, 2, 3 and 4 result in a red circle
//  * Scores 6 and 7 result in a yellow circle
//  * Scores 8, 9 and 10 result in a green circle
//  *
//  * @param {string} name Name of the test.
//  * @param {function} assessment The assessment to run
//  * @param {string}   pluginName The plugin that is registering the test.
//  * @returns {boolean} Whether or not the test was successfully registered.
//  */
// App.prototype.registerAssessment = function (name, assessment, pluginName) {
//   if (!isUndefined(this.seoAssessor)) {
//     return this.pluggable._registerAssessment(this.defaultSeoAssessor, name, assessment, pluginName) &&
//       this.pluggable._registerAssessment(this.cornerStoneSeoAssessor, name, assessment, pluginName);
//   }
// };


export default App;