// import "babel-polyfill";
import { AnalysisWebWorker } from 'yoastseo';

self.onmessage = (e) => {
  /*
	 * Use the right researcher depending on the language set. If no specific researcher is available for the language,
	 * use the default researcher.
	 */
  importScripts(`languages/${e.data.language}.js`);
  // importScripts(`init.js`);
  // console.log(self.yoast);
  const Researcher = self.yoast.Researcher.default;
  const worker = new AnalysisWebWorker(self, new Researcher());
  worker.register();
};