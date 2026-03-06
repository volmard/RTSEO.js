<?php

/**
 * @file
 * Example Drupal integration for RTSEO module.
 *
 * This shows how to pass locale data from Drupal to the JavaScript App.
 * The locale setting controls BOTH:
 *   1. Which language-specific Researcher is loaded (e.g., lang-de.js)
 *   2. The locale used for analysis
 */

use Drupal\rtseo\LocaleDataBuilder;

/**
 * Implements hook_page_attachments().
 *
 * Attaches the SEO analysis library and passes locale data.
 */
function rtseo_page_attachments(array &$attachments) {
  // Only attach on node edit forms (adjust condition as needed)
  $route_match = \Drupal::routeMatch();
  if (!in_array($route_match->getRouteName(), ['entity.node.edit_form', 'node.add'])) {
    return;
  }

  // Get current language
  $language = \Drupal::languageManager()->getCurrentLanguage();
  $langcode = $language->getId(); // e.g., 'de', 'fr', 'en'

  // Build the locale string (e.g., 'de_DE', 'fr_FR')
  // This determines which Researcher is loaded!
  $locale = $langcode . '_' . strtoupper($langcode);

  // Build locale data for translations
  $locale_data_builder = \Drupal::service('rtseo.locale_data_builder');
  $locale_data = $locale_data_builder->getCurrentLocaleData();

  // Pass settings to JavaScript
  // The 'locale' setting is crucial - it determines:
  //   - Which researcher chunk loads (e.g., lang-de.js for German)
  //   - The locale used in Paper analysis
  $attachments['#attached']['drupalSettings']['rtseo'] = [
    'locale' => $locale,           // e.g., 'de_DE' -> loads German researcher
    'localeData' => $locale_data,  // Translations for UI messages
  ];

  // Attach the library
  $attachments['#attached']['library'][] = 'rtseo/seo-analysis';
}

/**
 * Get locale for a specific node (for multilingual sites).
 *
 * Use this when you need the content language, not the interface language.
 *
 * @param \Drupal\node\NodeInterface $node
 *   The node being edited.
 *
 * @return string
 *   The locale string (e.g., 'de_DE').
 */
function rtseo_get_node_locale($node) {
  // Get the node's language
  $langcode = $node->language()->getId();

  // Map language codes to full locales if needed
  $locale_map = [
    'en' => 'en_US',
    'de' => 'de_DE',
    'fr' => 'fr_FR',
    'es' => 'es_ES',
    'it' => 'it_IT',
    'nl' => 'nl_NL',
    'pt' => 'pt_PT',
    'pt-br' => 'pt_BR',
    'ru' => 'ru_RU',
    'ja' => 'ja_JP',
    'zh-hans' => 'zh_CN',
    'zh-hant' => 'zh_TW',
    'ar' => 'ar_SA',
    'he' => 'he_IL',
    'pl' => 'pl_PL',
    'sv' => 'sv_SE',
    'nb' => 'nb_NO',
    'tr' => 'tr_TR',
    'hu' => 'hu_HU',
    'cs' => 'cs_CZ',
    'sk' => 'sk_SK',
    'el' => 'el_GR',
    'id' => 'id_ID',
    'fa' => 'fa_IR',
    'ca' => 'ca_ES',
  ];

  return $locale_map[$langcode] ?? $langcode . '_' . strtoupper($langcode);
}

/**
 * Alternative: Load locale data directly from JSON file.
 */
function rtseo_get_locale_data_simple() {
  $langcode = \Drupal::languageManager()->getCurrentLanguage()->getId();
  $module_path = \Drupal::service('extension.list.module')->getPath('rtseo');

  $json_path = $module_path . '/translations/' . $langcode . '.json';

  if (file_exists($json_path)) {
    $content = file_get_contents($json_path);
    $locale_data = json_decode($content, TRUE);
    if (json_last_error() === JSON_ERROR_NONE) {
      return $locale_data;
    }
  }

  // Default: English, no translations
  return [
    '' => [
      'domain' => 'wordpress-seo',
      'lang' => $langcode,
      'plural_forms' => 'nplurals=2; plural=(n != 1);',
    ],
  ];
}

