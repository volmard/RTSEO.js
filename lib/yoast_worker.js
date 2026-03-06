import { AnalysisWebWorker } from "yoastseo";
import { setLocaleData } from '@wordpress/i18n';
import getResearcher from './getResearcher';

console.log('[Worker] Script loaded');

let workerInitialized = false;

// Listen for messages from main thread (app.js)
self.addEventListener('message', async (e) => {
  console.log('[Worker] Message received:', e.data?.type || 'unknown');

  // Handle locale data
  if (e.data && e.data.type === 'setLocaleData') {
    const { localeData, domain } = e.data;
    console.log('[Worker] Setting locale data for domain:', domain);
    console.log('[Worker] Locale language:', localeData?.['']?.lang || 'not set');
    console.log('[Worker] Translation keys count:', Object.keys(localeData).length - 1);
    setLocaleData(localeData, domain);
    console.log('[Worker] ✅ Locale data set successfully');
    return;
  }

  // Handle worker initialization with language
  if (e.data && e.data.type === 'initWorker' && !workerInitialized) {
    const language = e.data.language || 'en';
    console.log('[Worker] Initializing with language:', language);

    try {
      // Dynamically load the correct Researcher for the language
      console.log('[Worker] Calling getResearcher...');
      const Researcher = await getResearcher(language);
      console.log('[Worker] Got Researcher class, creating AnalysisWebWorker...');

      const worker = new AnalysisWebWorker(self, new Researcher());
      worker.register();
      workerInitialized = true;

      console.log('[Worker] ✅ Initialized successfully with language:', language);
    } catch (error) {
      console.error('[Worker] ❌ Failed to initialize:', error);
      // Fallback to default researcher
      console.log('[Worker] Falling back to default researcher...');
      const { default: DefaultResearcher } = await import(
        'yoastseo/build/languageProcessing/languages/_default/Researcher'
      );
      const worker = new AnalysisWebWorker(self, new DefaultResearcher());
      worker.register();
      workerInitialized = true;
      console.log('[Worker] ✅ Initialized with default researcher');
    }
  }
});
