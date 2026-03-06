'use strict';

Object.defineProperty(exports, '__esModule', {
  value: true,
});

const isObject = require('lodash/isObject');
const lForEach = require('lodash/forEach');
const difference = require('lodash/difference');
const isUndefined = require('lodash/isUndefined');
const isNumber = require('lodash/isNumber');
var _i18n = require("@wordpress/i18n");


// var _templates = require('yoastseo/src/templates.js');
var _templates = require('./templates.js');
// var _scoreToRating = require('yoastseo/src/interpreters/scoreToRating.js');
var _scoreToRating = require('yoastseo/build/scoring/interpreters/scoreToRating.js');

var _scoreToRating2 = _interopRequireDefault(_scoreToRating);
var _presenter = require('yoastseo/build/config/presenter.js');
// var _presenter = require('yoastseo/src/config/presenter.js');

var _presenter2 = _interopRequireDefault(_presenter);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var Renderer = function Renderer(args) {
  this.keyword = args.keyword;
  this.i18n = args.i18n;
  this.output = args.targets.output;
  this.overall = args.targets.overall || "overallScore";
  this.presenterConfig = (0, _presenter2.default)(args.i18n);
  this._disableMarkerButtons = false;
  this._activeMarker = false;
};

Renderer.prototype.setKeyword = function (keyword) {
  this.keyword = keyword;
};

Renderer.prototype.configHasProperty = function (property) {
  return this.presenterConfig.hasOwnProperty(property);
};

Renderer.prototype.getIndicator = function (rating) {
  return {
    className: this.getIndicatorColorClass(rating),
    screenReaderText: this.getIndicatorScreenReaderText(rating),
    fullText: this.getIndicatorFullText(rating),
    screenReaderReadabilityText: this.getIndicatorScreenReaderReadabilityText(rating)
  };
};

Renderer.prototype.getIndicatorColorClass = function (rating) {
  if (!this.configHasProperty(rating)) {
    return "";
  }

  return this.presenterConfig[rating].className;
};

Renderer.prototype.getIndicatorScreenReaderText = function (rating) {
  if (!this.configHasProperty(rating)) {
    return "";
  }

  return this.presenterConfig[rating].screenReaderText;
};

Renderer.prototype.getIndicatorScreenReaderReadabilityText = function (rating) {
  if (!this.configHasProperty(rating)) {
    return "";
  }

  return this.presenterConfig[rating].screenReaderReadabilityText;
};

/**
 * Get the indicator full text from the presenter configuration, if it exists.
 *
 * @param {string} rating The rating to check against the config.
 * @returns {string} Translated string containing the full text to be used.
 */
Renderer.prototype.getIndicatorFullText = function (rating) {
  if (!this.configHasProperty(rating)) {
    return "";
  }

  return this.presenterConfig[rating].fullText;
};

Renderer.prototype.resultToRating = function (result) {
  if (!(0, isObject)(result)) {
    return '';
  }

  result.rating = (0, _scoreToRating2.default)(result.score);

  return result;
};

Renderer.prototype.getIndividualRatings = function (results) {
  var ratings = {};
  var validResults = this.sort(results);
  var mappedResults = validResults.map(this.resultToRating);

  (0, lForEach)(mappedResults, function (item, key) {
    ratings[key] = this.addRating(item);
  }.bind(this));

  return ratings;
};

Renderer.prototype.excludeFromResults = function (results, exclude) {
  return (0, difference)(results, exclude);
};

Renderer.prototype.sort = function (results) {
  var unsortables = this.getUndefinedScores(results);
  var sortables = this.excludeFromResults(results, unsortables);

  sortables.sort(function (a, b) {
    return a.score - b.score;
  });

  return unsortables.concat(sortables);
};

Renderer.prototype.getUndefinedScores = function (results) {
  return results.filter(function (result) {
    return (0, isUndefined)(result.score) || result.score === 0;
  });
};

Renderer.prototype.addRating = function (item) {
  var indicator = this.getIndicator(item.rating);
  indicator.text = item.text;
  indicator.identifier = item.getIdentifier();

  if (item.hasMarker()) {
    indicator.marker = item.getMarker();
  }

  return indicator;
};

Renderer.prototype.getOverallRating = function (overallScore) {
  var rating = 0;

  if (this.keyword === "") {
    return this.resultToRating({ score: rating });
  }

  if ((0, isNumber)(overallScore)) {
    rating = overallScore / 10;
  }

  return this.resultToRating({ score: rating });
};

Renderer.prototype.markAssessment = function (identifier, marker) {
  if (this._activeMarker === identifier) {
    this.removeAllMarks();
    this._activeMarker = false;
  } else {
    marker();
    this._activeMarker = identifier;
  }

  this.render();
};

/**
 * Disables the currently active marker in the UI.
 *
 * @returns {void}
 */
Renderer.prototype.disableMarker = function () {
  this._activeMarker = false;
  this.render();
};

Renderer.prototype.disableMarkerButtons = function () {
  this._disableMarkerButtons = true;
  this.render();
};

/**
 * Enables the marker buttons.
 *
 * @returns {void}
 */
Renderer.prototype.enableMarkerButtons = function () {
  this._disableMarkerButtons = false;
  this.render();
};

Renderer.prototype.addMarkerEventHandler = function (identifier, marker) {
  var container = document.getElementById(this.output);
  var markButton = container.getElementsByClassName("js-assessment-results__mark-" + identifier)[0];

  markButton.addEventListener("click", this.markAssessment.bind(this, identifier, marker));
};

/**
 * Renders out both the individual and the overall ratings.
 *
 * @returns {void}
 */
Renderer.prototype.render = function (results) {
  this.renderIndividualRatings(results);
  // this.renderOverallRating();
};

Renderer.prototype.bindMarkButtons = function (scores) {
  // Make sure the button works for every score with a marker.
  (0, lForEach)(scores, function (score) {
    if (score.hasOwnProperty("marker")) {
      this.addMarkerEventHandler(score.identifier, score.marker);
    }
  }.bind(this));
};

/**
 * Removes all marks currently on the text
 *
 * @returns {void}
 */
Renderer.prototype.removeAllMarks = function () {
  var marker = this.assessor.getSpecificMarker();

  marker(this.assessor.getPaper(), []);
};
// (0, _i18n.__)("%1$sPreviously used keyphrase%2$s: You've not used this keyphrase before, very good.", "wordpress-seo"), this.urlTitle, "</a>"),
Renderer.prototype.renderIndividualRatings = function (results) {
  var outputTarget = document.getElementById(this.output);
  var scores = this.getIndividualRatings(results);

  outputTarget.innerHTML = (0, _templates.assessmentPresenterResult)({
    scores: scores,
    i18n: {
      disabledMarkText: this.i18n.dgettext("js-text-analysis", "Marks are disabled in current view"),
      // disabledMarkText: (0, _i18n.__)("Marks are disabled in current view"),
      markInText: this.i18n.dgettext("js-text-analysis", "Mark this result in the text"),
      // markInText: (0, _i18n.__)("Mark this result in the text"),
      removeMarksInText: this.i18n.dgettext("js-text-analysis", "Remove marks in the text")
      // removeMarksInText: (0, _i18n.__)("Remove marks in the text")
    },
    activeMarker: this._activeMarker,
    markerButtonsDisabled: this._disableMarkerButtons
  });

  this.bindMarkButtons(scores);
};

Renderer.prototype.renderOverallRating = function () {
  var overallRating = this.getOverallRating(this.assessor.calculateOverallScore());
  var overallRatingElement = document.getElementById(this.overall);

  if (!overallRatingElement) {
    return;
  }

  overallRatingElement.className = "overallScore " + this.getIndicatorColorClass(overallRating.rating);
};

// export default  Renderer;
exports.default = Renderer;