// import { AnalysisWebWorker, Researcher } from "yoastseo";
// import "babel-polyfill";
import { AnalysisWebWorker } from "yoastseo";
// import getResearcher from "./getResearcher";

// getResearcher https://github.com/Yoast/wordpress-seo/blob/b9286be41120b684d892a12c72ddd3a1169230a1/packages/yoastseo/spec/specHelpers/getResearcher.js#L4
import Researcher from 'yoastseo/build/languageProcessing/languages/_default/Researcher';
const yoast_worker = new AnalysisWebWorker( self, new Researcher() );
yoast_worker.register();


// self.onmessage = (e) => {
//   // const language = e.data.language;
//   // const language = e.data.language;
//   const language = 'en';
//   console.log('language', language);
//   console.log(e.data);
//   /*
// 	 * Use the right researcher depending on the language set. If no specific researcher is available for the language,
// 	 * use the default researcher.
// 	 */
//   const Researcher = getResearcher( language );
//   const worker = new AnalysisWebWorker( self, new Researcher() );
//   worker.register();
//
//   // console.log(e);
//   // if (e.data.type !== 'customMessage') {
//   //   yoast_worker.handleMessage(e);
//   //   return;
//   // }
//   // console.log("Message received from main script");
//   // console.log(e);
//   // console.log(document.getElementById('gin_sidebar'));
// };