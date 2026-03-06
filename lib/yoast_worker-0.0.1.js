import { AnalysisWebWorker } from "yoastseo";
import { setLocaleData } from '@wordpress/i18n';
import Researcher from 'yoastseo/build/languageProcessing/languages/_default/Researcher';

// Listen for locale data from main thread (app.js)
// This allows you to define all translations in app.js
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'setLocaleData') {
    const { localeData, domain } = e.data;
    setLocaleData(localeData, domain);
    console.log('Worker: Locale data received for domain:', domain);
  }
});

// Initialize the worker
const yoast_worker = new AnalysisWebWorker(self, new Researcher());
yoast_worker.register();

