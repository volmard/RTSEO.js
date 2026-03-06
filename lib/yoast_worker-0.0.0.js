// import { AnalysisWebWorker, Researcher } from "yoastseo";
// import "babel-polyfill";
import { AnalysisWebWorker } from "yoastseo";
// import getResearcher from "./getResearcher";
import { addFilter } from '@wordpress/hooks';
import { __, setLocaleData } from '@wordpress/i18n';
setLocaleData({
  '': {
    'domain': 'wordpress-seo', // Replace with your actual text domain
    'lang': 'de',
  },
  "%1$sKeyphrase density%2$s: The keyphrase was found %5$d time. That's less than the recommended minimum of %3$d times for a text of this length. %4$sFocus on your keyphrase%2$s!": [ 'Un artículo', '%5$d artículos' ],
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
//           return 'Leer Más (Adjusted)';
//         // Add more cases as needed
//       }
//     }
//     return translatedText;
//   }
// );
addFilter(
  'i18n.ngettext',
  'wordpress-seo',
  (translation, single, plural, number, domain) => {
    // console.log('domain', domain);
    // console.log('text', text);
    console.log('translation', translation);
    // console.log('text', text);
    console.log('single', single);
    console.log('plural', plural);
    console.log('number', number);

    return translation;
  }
);

addFilter(
  'i18n.has_translation',
  'wordpress-seo',
  (result, single, context, domain) => {
    // console.log('domain', domain);
    // console.log('text', text);
    console.log('has_translation', result);
    console.log('single', single);
    console.log('context', context);

  }
);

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