import {
  AnalysisWorkerWrapper,
  AnalysisWebWorker,
  Researcher,
  createWorker,
  Paper,
} from 'yoastseo';

const isObject = require('lodash/isObject');

import Renderer from './renderer';
import Jed from 'jed';
import App from './app';

const Lib = function (args) {

};

App.prototype.AnalysisWorkerWrapper = function (args) {
  return AnalysisWorkerWrapper(args);
};

App.prototype.createWorker = function (args) {
  return createWorker(args);
};
App.prototype.Paper = function (args) {
  return Paper(args);
};
App.prototype.isObject = function (args) {
  return isObject(args);
};
App.prototype.Renderer = function (args) {
  return Renderer(args);
};

App.prototype.AnalysisWebWorker = function (args) {
  return AnalysisWebWorker(args);
};
App.prototype.Researcher = function (args) {
  return Researcher(args);
};


export default Lib;