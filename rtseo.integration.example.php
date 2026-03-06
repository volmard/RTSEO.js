<?php

/**
 * @file
 * Example Drupal integration for RTSEO module.
 *
 * This shows how to pass locale data from Drupal to the JavaScript App.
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
  $langcode = \Drupal::languageManager()->getCurrentLanguage()->getId();

  // Build locale data
  $locale_data_builder = \Drupal::service('rtseo.locale_data_builder');
  $locale_data = $locale_data_builder->getCurrentLocaleData();

  // Pass settings to JavaScript
  $attachments['#attached']['drupalSettings']['rtseo'] = [
    'localeData' => $locale_data,
    'locale' => $langcode,
    // Other settings...
  ];

  // Attach the library
  $attachments['#attached']['library'][] = 'rtseo/seo-analysis';
}

/**
 * Alternative: Load locale data directly from JSON file in a render array.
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

