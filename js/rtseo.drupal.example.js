/**
 * @file
 * Example Drupal JavaScript integration for RTSEO.
 *
 * This shows how to initialize the App with locale data from Drupal.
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
      import('/modules/custom/rtseo/dist/app.js').then(({ default: App }) => {

        // Get locale data from Drupal settings
        // This was set in PHP via hook_page_attachments()
        const localeData = drupalSettings.rtseo?.localeData || null;

        // Initialize the App
        const app = new App({
          // Pass locale data from Drupal
          localeData: localeData,

          // Locale code (e.g., 'de_DE', 'en_US')
          locale: drupalSettings.rtseo?.locale || 'en',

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

        // Initialize the worker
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

