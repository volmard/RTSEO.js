<?php

namespace Drupal\rtseo;

use Drupal\Core\Language\LanguageManagerInterface;

/**
 * Builds locale data for Yoast SEO JavaScript from .po files or Drupal's translation system.
 */
class LocaleDataBuilder {

  /**
   * Plural forms for common languages.
   *
   * Sources:
   * - GNU Gettext Manual: https://www.gnu.org/software/gettext/manual/html_node/Plural-forms.html
   * - Translate House: https://docs.translatehouse.org/projects/localization-guide/en/latest/l10n/pluralforms.html
   * - Drupal: https://api.drupal.org/api/drupal/core!lib!Drupal!Core!StringTranslation!PluralTranslatableMarkup.php
   */
  const PLURAL_FORMS = [
    // Germanic (1 singular, rest plural)
    'en' => 'nplurals=2; plural=(n != 1);',
    'de' => 'nplurals=2; plural=(n != 1);',
    'nl' => 'nplurals=2; plural=(n != 1);',
    'sv' => 'nplurals=2; plural=(n != 1);',
    'da' => 'nplurals=2; plural=(n != 1);',
    'no' => 'nplurals=2; plural=(n != 1);',
    // Romance
    'es' => 'nplurals=2; plural=(n != 1);',
    'it' => 'nplurals=2; plural=(n != 1);',
    'pt' => 'nplurals=2; plural=(n != 1);',
    'pt-br' => 'nplurals=2; plural=(n > 1);',
    'fr' => 'nplurals=2; plural=(n > 1);',
    // Slavic
    'ru' => 'nplurals=3; plural=(n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2);',
    'uk' => 'nplurals=3; plural=(n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2);',
    'pl' => 'nplurals=3; plural=(n==1 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2);',
    'cs' => 'nplurals=3; plural=(n==1) ? 0 : (n>=2 && n<=4) ? 1 : 2;',
    'sk' => 'nplurals=3; plural=(n==1) ? 0 : (n>=2 && n<=4) ? 1 : 2;',
    // Asian (no plurals)
    'ja' => 'nplurals=1; plural=0;',
    'zh' => 'nplurals=1; plural=0;',
    'ko' => 'nplurals=1; plural=0;',
    'vi' => 'nplurals=1; plural=0;',
    // Semitic
    'ar' => 'nplurals=6; plural=(n==0 ? 0 : n==1 ? 1 : n==2 ? 2 : n%100>=3 && n%100<=10 ? 3 : n%100>=11 ? 4 : 5);',
    'he' => 'nplurals=2; plural=(n != 1);',
    // Other
    'tr' => 'nplurals=2; plural=(n > 1);',
    'hu' => 'nplurals=2; plural=(n != 1);',
    'el' => 'nplurals=2; plural=(n != 1);',
    'fi' => 'nplurals=2; plural=(n != 1);',
  ];

  /**
   * The language manager.
   *
   * @var \Drupal\Core\Language\LanguageManagerInterface
   */
  protected $languageManager;

  /**
   * Constructs a LocaleDataBuilder.
   *
   * @param \Drupal\Core\Language\LanguageManagerInterface $language_manager
   *   The language manager.
   */
  public function __construct(LanguageManagerInterface $language_manager) {
    $this->languageManager = $language_manager;
  }

  /**
   * Build locale data from a .po file.
   *
   * @param string $po_file_path
   *   Path to the .po file.
   * @param string $langcode
   *   The language code (e.g., 'de', 'fr').
   *
   * @return array
   *   Locale data in Jed format for use with @wordpress/i18n.
   */
  public function buildFromPoFile(string $po_file_path, string $langcode): array {
    $localeData = [
      '' => [
        'domain' => 'wordpress-seo',
        'lang' => $langcode,
        'plural_forms' => self::PLURAL_FORMS[$langcode] ?? self::PLURAL_FORMS['en'],
      ],
    ];

    if (!file_exists($po_file_path)) {
      return $localeData;
    }

    $content = file_get_contents($po_file_path);
    $entries = $this->parsePoFile($content);

    foreach ($entries as $entry) {
      if (empty($entry['msgid'])) {
        continue;
      }

      $msgid = $entry['msgid'];
      $translations = [];

      // Add singular translation
      if (!empty($entry['msgstr'])) {
        $translations[] = $entry['msgstr'];
      }
      elseif (!empty($entry['msgstr'][0])) {
        $translations[] = $entry['msgstr'][0];
      }

      // Add plural translations if present
      if (!empty($entry['msgstr_plural'])) {
        foreach ($entry['msgstr_plural'] as $plural) {
          $translations[] = $plural;
        }
      }

      if (!empty($translations)) {
        $localeData[$msgid] = $translations;
      }
    }

    return $localeData;
  }

  /**
   * Build locale data from Drupal's translation database.
   *
   * @param string $langcode
   *   The language code.
   * @param array $strings
   *   Array of source strings to translate.
   *
   * @return array
   *   Locale data in Jed format.
   */
  public function buildFromDrupalTranslations(string $langcode, array $strings): array {
    $localeData = [
      '' => [
        'domain' => 'wordpress-seo',
        'lang' => $langcode,
        'plural_forms' => self::PLURAL_FORMS[$langcode] ?? self::PLURAL_FORMS['en'],
      ],
    ];

    foreach ($strings as $source) {
      // Use Drupal's t() function to get translation
      $translation = \Drupal::translation()->translate($source, [], ['langcode' => $langcode]);
      if ($translation != $source) {
        $localeData[$source] = [(string) $translation];
      }
    }

    return $localeData;
  }

  /**
   * Build locale data from a JSON file.
   *
   * This is the easiest approach - just maintain a JSON file per language.
   *
   * @param string $json_file_path
   *   Path to the JSON file.
   *
   * @return array
   *   Locale data in Jed format.
   */
  public function buildFromJsonFile(string $json_file_path): array {
    $defaultLocaleData = [
      '' => [
        'domain' => 'wordpress-seo',
        'lang' => 'en',
        'plural_forms' => 'nplurals=2; plural=(n != 1);',
      ],
    ];

    if (!file_exists($json_file_path)) {
      return $defaultLocaleData;
    }

    $content = file_get_contents($json_file_path);
    $data = json_decode($content, TRUE);

    if (json_last_error() !== JSON_ERROR_NONE || !is_array($data)) {
      return $defaultLocaleData;
    }

    return $data;
  }

  /**
   * Get the current language's locale data.
   *
   * @return array
   *   Locale data for the current language.
   */
  public function getCurrentLocaleData(): array {
    $langcode = $this->languageManager->getCurrentLanguage()->getId();
    $module_path = \Drupal::service('extension.list.module')->getPath('rtseo');

    // Try JSON file first (easiest to maintain)
    $json_path = $module_path . '/translations/' . $langcode . '.json';
    if (file_exists($json_path)) {
      return $this->buildFromJsonFile($json_path);
    }

    // Try .po file
    $po_path = $module_path . '/translations/' . $langcode . '.po';
    if (file_exists($po_path)) {
      return $this->buildFromPoFile($po_path, $langcode);
    }

    // Return default (no translations)
    return [
      '' => [
        'domain' => 'wordpress-seo',
        'lang' => $langcode,
        'plural_forms' => self::PLURAL_FORMS[$langcode] ?? self::PLURAL_FORMS['en'],
      ],
    ];
  }

  /**
   * Parse a .po file content into entries.
   *
   * @param string $content
   *   The .po file content.
   *
   * @return array
   *   Array of translation entries.
   */
  protected function parsePoFile(string $content): array {
    $entries = [];
    $current = [];
    $lines = explode("\n", $content);
    $key = '';

    foreach ($lines as $line) {
      $line = trim($line);

      // Skip comments
      if (strpos($line, '#') === 0) {
        continue;
      }

      // Empty line = end of entry
      if (empty($line)) {
        if (!empty($current)) {
          $entries[] = $current;
          $current = [];
        }
        continue;
      }

      // msgid
      if (strpos($line, 'msgid ') === 0) {
        $key = 'msgid';
        $current[$key] = $this->extractString($line, 'msgid ');
      }
      // msgid_plural
      elseif (strpos($line, 'msgid_plural ') === 0) {
        $key = 'msgid_plural';
        $current[$key] = $this->extractString($line, 'msgid_plural ');
      }
      // msgstr[n]
      elseif (preg_match('/^msgstr\[(\d+)\] /', $line, $matches)) {
        $index = (int) $matches[1];
        $key = 'msgstr_plural';
        if (!isset($current[$key])) {
          $current[$key] = [];
        }
        $current[$key][$index] = $this->extractString($line, 'msgstr[' . $index . '] ');
      }
      // msgstr
      elseif (strpos($line, 'msgstr ') === 0) {
        $key = 'msgstr';
        $current[$key] = $this->extractString($line, 'msgstr ');
      }
      // Continuation line
      elseif (strpos($line, '"') === 0) {
        $value = trim($line, '"');
        $value = stripcslashes($value);
        if ($key === 'msgstr_plural') {
          $lastIndex = max(array_keys($current[$key]));
          $current[$key][$lastIndex] .= $value;
        }
        elseif (isset($current[$key])) {
          $current[$key] .= $value;
        }
      }
    }

    // Don't forget the last entry
    if (!empty($current)) {
      $entries[] = $current;
    }

    return $entries;
  }

  /**
   * Extract string value from a .po line.
   *
   * @param string $line
   *   The line.
   * @param string $prefix
   *   The prefix to remove.
   *
   * @return string
   *   The extracted string.
   */
  protected function extractString(string $line, string $prefix): string {
    $value = substr($line, strlen($prefix));
    $value = trim($value, '"');
    return stripcslashes($value);
  }

}

