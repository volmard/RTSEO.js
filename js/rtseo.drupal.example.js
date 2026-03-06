/**
 * @file
 * Example Drupal JavaScript integration for RTSEO.
 *
 * This shows how to initialize the App with locale data from Drupal.
 *
 * The 'locale' setting controls which language-specific Researcher is loaded:
 *   - 'de_DE' -> loads lang-de.js (German researcher)
 *   - 'fr_FR' -> loads lang-fr.js (French researcher)
 *   - 'en_US' -> loads lang-en.js (English researcher)
 */

(function (Drupal, drupalSettings) {
  'use strict';

  Drupal.behaviors.rtseoAnalysis = {
    attach: function (context, settings) {
      // Only run once
      if (context !== document) {
        return;
      }

      // Import the App (adjust path based on your build setup)
      import('/modules/custom/rtseo/js/app.js').then(({ default: App }) => {

        // Get settings from Drupal
        // These are set in PHP via hook_page_attachments()
        const locale = drupalSettings.rtseo?.locale || 'en_US';
        const localeData = drupalSettings.rtseo?.localeData || null;

        console.log('[Drupal RTSEO] Initializing with locale:', locale);
        console.log('[Drupal RTSEO] This will load researcher: lang-' + locale.split('_')[0] + '.js');

        // Initialize the App
        const app = new App({
          // The locale determines which Researcher chunk is loaded!
          // e.g., 'de_DE' -> extracts 'de' -> loads lang-de.js
          locale: locale,

          // Locale data for translations (from JSON file or Drupal DB)
          localeData: localeData,

          // Target element for rendering results
          targets: {
            output: 'rtseo-output',
          },

          // Callbacks to get data from your form
          callbacks: {
            getData: function () {
              return {
                text: document.querySelector('.ck-editor__editable')?.innerHTML || '',
                keyword: document.querySelector('[name="field_focus_keyword[0][value]"]')?.value || '',
                meta: document.querySelector('[name="field_meta_description[0][value]"]')?.value || '',
                metaTitle: document.querySelector('[name="field_meta_title[0][value]"]')?.value || '',
                url: window.location.pathname,
                permalink: window.location.href,
              };
            },
          },
        });

        // Initialize the worker - this triggers:
        // 1. Loading the Web Worker (yoast_worker.js)
        // 2. Sending locale data for translations
        // 3. Loading the correct language researcher (e.g., lang-de.js)
        app.initWorker();

        // Run analysis when content changes (debounced)
        let debounceTimer;
        const runAnalysis = () => {
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            app.getData();
            app.runAnalyzer();
          }, 500);
        };

        // Listen to editor changes
        const editor = document.querySelector('.ck-editor__editable');
        if (editor) {
          editor.addEventListener('input', runAnalysis);
        }

        // Listen to meta field changes
        document.querySelectorAll('[name^="field_focus_keyword"], [name^="field_meta_"]').forEach(input => {
          input.addEventListener('input', runAnalysis);
        });

        // Initial analysis
        runAnalysis();
      });
    },
  };

})(Drupal, drupalSettings);
