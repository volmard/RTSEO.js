'use strict';

Object.defineProperty(exports, '__esModule', {
  value: true,
});
exports.default = void 0;
const _filter = require('lodash/filter');

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

// The maximum score of individual assessment is 9. This is why we set the "score rating" here to 9.
const ScoreRating = 9;

/**
 * Creates the Assessor.
 *
 * @param {Object} results   The researcher results.
 * @param {Object?} options         The options for this assessor.
 * @param {Function} options.marker The marker to pass the list of marks to.
 *
 * @constructor
 */
const Assessor = function (results, paper, options) {
  this.type = 'assessor';
  this._results = results;
  this._lastPaper = paper;
  this._assessments = [];
  this._options = options || {};
};

/**
 * Returns the specific marker for this assessor.
 *
 * @returns {Function} The specific marker for this assessor.
 */
Assessor.prototype.getSpecificMarker = function () {
  return this._options.marker;
};

/**
 * Returns the paper that was most recently assessed.
 *
 * @returns {Paper} The paper that was most recently assessed.
 */
Assessor.prototype.getPaper = function () {
  return this._lastPaper;
};

/**
 * Filters out all assessment results that have no score and no text.
 *
 * @returns {Array<AssessmentResult>} The array with all the valid assessments.
 */
Assessor.prototype.getValidResults = function () {
  return (0, _filter)(this._results, function (result) {
    return this.isValidResult(result);
  }.bind(this));
};

/**
 * Returns if an assessmentResult is valid.
 *
 * @param {object} assessmentResult The assessmentResult to validate.
 * @returns {boolean} whether or not the result is valid.
 */
Assessor.prototype.isValidResult = function (assessmentResult) {
  return assessmentResult.hasScore() && assessmentResult.hasText();
};

/**
 * Returns the overall score. Calculates the total score by adding all scores and dividing these
 * by the number of results times the ScoreRating.
 *
 * @returns {number} The overall score.
 */
Assessor.prototype.calculateOverallScore = function () {
  const results = this.getValidResults();
  const totalScore = results.reduce((total, assessmentResult) => total + assessmentResult.getScore(), 0);
  return Math.round(totalScore / (results.length * ScoreRating) * 100) || 0;
};

const _default = exports.default = Assessor;


// [
//   {
//     "_hasScore": true,
//     "_identifier": "introductionKeyword",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 3,
//     "text": "<a href='https://yoa.st/33e' target='_blank'>Keyphrase in introduction</a>: Your keyphrase or its synonyms do not appear in the first paragraph. <a href='https://yoa.st/33f' target='_blank'>Make sure the topic is clear immediately</a>.",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "keyphraseLength",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 9,
//     "text": "<a href='https://yoa.st/33i' target='_blank'>Keyphrase length</a>: Good job!",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "keyphraseDensity",
//     "_hasMarks": true,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 4,
//     "text": "<a href='https://yoa.st/33v' target='_blank'>Keyphrase density</a>: The keyphrase was found 68 times. That's less than the recommended minimum of 132 times for a text of this length. <a href='https://yoa.st/33w' target='_blank'>Focus on your keyphrase</a>!",
//     "marks": [
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 1057,
//             "endOffset": 1061,
//             "startOffsetBlock": 0,
//             "endOffsetBlock": 4,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": "<yoastmark class='yoast-text-mark'>Test</yoastmark> title",
//           "original": "Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 4003,
//             "endOffset": 4012,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 6953,
//             "endOffset": 6962,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 9903,
//             "endOffset": 9912,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 12853,
//             "endOffset": 12862,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 15803,
//             "endOffset": 15812,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 18753,
//             "endOffset": 18762,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 21703,
//             "endOffset": 21712,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 24653,
//             "endOffset": 24662,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 27603,
//             "endOffset": 27612,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 30553,
//             "endOffset": 30562,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 33503,
//             "endOffset": 33512,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 36453,
//             "endOffset": 36462,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 39403,
//             "endOffset": 39412,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 42353,
//             "endOffset": 42362,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 45303,
//             "endOffset": 45312,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 48253,
//             "endOffset": 48262,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 51203,
//             "endOffset": 51212,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 54153,
//             "endOffset": 54162,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 57103,
//             "endOffset": 57112,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 60053,
//             "endOffset": 60062,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 63003,
//             "endOffset": 63012,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 65953,
//             "endOffset": 65962,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 68903,
//             "endOffset": 68912,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 71853,
//             "endOffset": 71862,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 74803,
//             "endOffset": 74812,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 77753,
//             "endOffset": 77762,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 80703,
//             "endOffset": 80712,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 83653,
//             "endOffset": 83662,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 86603,
//             "endOffset": 86612,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 89553,
//             "endOffset": 89562,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 92503,
//             "endOffset": 92512,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 95453,
//             "endOffset": 95462,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 98403,
//             "endOffset": 98412,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 101353,
//             "endOffset": 101362,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 104303,
//             "endOffset": 104312,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 107253,
//             "endOffset": 107262,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 110203,
//             "endOffset": 110212,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 113153,
//             "endOffset": 113162,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 116103,
//             "endOffset": 116112,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 119053,
//             "endOffset": 119062,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 122003,
//             "endOffset": 122012,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 124953,
//             "endOffset": 124962,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 127903,
//             "endOffset": 127912,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 130853,
//             "endOffset": 130862,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 133803,
//             "endOffset": 133812,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 136753,
//             "endOffset": 136762,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 139703,
//             "endOffset": 139712,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 142653,
//             "endOffset": 142662,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 145603,
//             "endOffset": 145612,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 148553,
//             "endOffset": 148562,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 151503,
//             "endOffset": 151512,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 154453,
//             "endOffset": 154462,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 157403,
//             "endOffset": 157412,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 160353,
//             "endOffset": 160362,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 163303,
//             "endOffset": 163312,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 166253,
//             "endOffset": 166262,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 169203,
//             "endOffset": 169212,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 172153,
//             "endOffset": 172162,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 175103,
//             "endOffset": 175112,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 178053,
//             "endOffset": 178062,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 181003,
//             "endOffset": 181012,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 183953,
//             "endOffset": 183962,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 186903,
//             "endOffset": 186912,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 189853,
//             "endOffset": 189862,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 192803,
//             "endOffset": 192812,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 195753,
//             "endOffset": 195762,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       },
//       {
//         "_properties": {
//           "position": {
//             "startOffset": 198703,
//             "endOffset": 198712,
//             "startOffsetBlock": 296,
//             "endOffsetBlock": 305,
//             "clientId": "",
//             "attributeId": "",
//             "isFirstSection": false
//           },
//           "marked": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a <yoastmark class='yoast-text-mark'>orci.Test</yoastmark> title",
//           "original": " Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci.Test title",
//           "fieldsToMark": []
//         }
//       }
//     ],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "metaDescriptionKeyword",
//     "_hasMarks": false,
//     "_hasJumps": true,
//     "_hasEditFieldName": true,
//     "_hasBetaBadge": false,
//     "score": 3,
//     "text": "<a href='https://yoa.st/33k' target='_blank'>Keyphrase in meta description</a>: The meta description has been specified, but it does not contain the keyphrase. <a href='https://yoa.st/33l' target='_blank'>Fix that</a>!",
//     "marks": [],
//     "editFieldName": "meta description"
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "metaDescriptionLength",
//     "_hasMarks": false,
//     "_hasJumps": true,
//     "_hasEditFieldName": true,
//     "_hasBetaBadge": false,
//     "score": 6,
//     "text": "<a href='https://yoa.st/34d' target='_blank'>Meta description length</a>: The meta description is over 156 characters. To ensure the entire description will be visible, <a href='https://yoa.st/34e' target='_blank'>you should reduce the length</a>!",
//     "marks": [],
//     "editFieldName": "meta description"
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "subheadingsKeyword",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 3,
//     "text": "<a href='https://yoa.st/33m' target='_blank'>Keyphrase in subheading</a>: <a href='https://yoa.st/33n' target='_blank'>Use more keyphrases or synonyms in your H2 and H3 subheadings</a>!",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "images",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 3,
//     "text": "<a href='https://yoa.st/4f4' target='_blank'>Images</a>: No images appear on this page. <a href='https://yoa.st/4f5' target='_blank'>Add some</a>!",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "textLength",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 9,
//     "text": "<a href='https://yoa.st/34n' target='_blank'>Text length</a>: The text contains 27133 words. Good job!",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "externalLinks",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 3,
//     "text": "<a href='https://yoa.st/34f' target='_blank'>Outbound links</a>: No outbound links appear in this page. <a href='https://yoa.st/34g' target='_blank'>Add some</a>!",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "keyphraseInSEOTitle",
//     "_hasMarks": false,
//     "_hasJumps": true,
//     "_hasEditFieldName": true,
//     "_hasBetaBadge": false,
//     "score": 2,
//     "text": "<a href='https://yoa.st/33g' target='_blank'>Keyphrase in SEO title</a>: Not all the words from your keyphrase \"test\" appear in the SEO title. <a href='https://yoa.st/33h' target='_blank'>For the best SEO results write the exact match of your keyphrase in the SEO title, and put the keyphrase at the beginning of the title</a>.",
//     "marks": [],
//     "editFieldName": "SEO title"
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "internalLinks",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 3,
//     "text": "<a href='https://yoa.st/33z' target='_blank'>Internal links</a>: No internal links appear in this page, <a href='https://yoa.st/34a' target='_blank'>make sure to add some</a>!",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "titleWidth",
//     "_hasMarks": false,
//     "_hasJumps": false,
//     "_hasEditFieldName": false,
//     "_hasBetaBadge": false,
//     "score": 9,
//     "text": "<a href='https://yoa.st/34h' target='_blank'>SEO title width</a>: Good job!",
//     "marks": [],
//     "editFieldName": ""
//   },
//   {
//     "_hasScore": true,
//     "_identifier": "slugKeyword",
//     "_hasMarks": false,
//     "_hasJumps": true,
//     "_hasEditFieldName": true,
//     "_hasBetaBadge": false,
//     "score": 6,
//     "text": "<a href='https://yoa.st/33o' target='_blank'>Keyphrase in slug</a>: (Part of) your keyphrase does not appear in the slug. <a href='https://yoa.st/33p' target='_blank'>Change that</a>!",
//     "marks": [],
//     "editFieldName": "slug"
//   }
// ]