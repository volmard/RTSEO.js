/**
 * Dynamically imports the correct Researcher based on language code.
 * Webpack creates separate chunks for each language - only needed one loads.
 *
 * @param {string} language - Language code (e.g., 'en', 'de', 'fr')
 * @returns {Promise<Researcher>} - The Researcher class for the language
 */
export default async function getResearcher( language ) {
	console.log('[getResearcher] Requested language:', language);

	const supportedLangs = ['ar','ca','cs','de','el','en','es','fa','fr','he','hu','id','it','ja','nb','nl','pl','pt','ru','sk','sv','tr'];
	const isSupported = supportedLangs.includes(language);

	console.log('[getResearcher] Is supported:', isSupported);
	console.log('[getResearcher] Supported languages:', supportedLangs.join(', '));

	const researchers = {
		ar: () => import( /* webpackChunkName: "lang-ar" */ 'yoastseo/build/languageProcessing/languages/ar/Researcher' ),
		ca: () => import( /* webpackChunkName: "lang-ca" */ 'yoastseo/build/languageProcessing/languages/ca/Researcher' ),
		cs: () => import( /* webpackChunkName: "lang-cs" */ 'yoastseo/build/languageProcessing/languages/cs/Researcher' ),
		de: () => import( /* webpackChunkName: "lang-de" */ 'yoastseo/build/languageProcessing/languages/de/Researcher' ),
		el: () => import( /* webpackChunkName: "lang-el" */ 'yoastseo/build/languageProcessing/languages/el/Researcher' ),
		en: () => import( /* webpackChunkName: "lang-en" */ 'yoastseo/build/languageProcessing/languages/en/Researcher' ),
		es: () => import( /* webpackChunkName: "lang-es" */ 'yoastseo/build/languageProcessing/languages/es/Researcher' ),
		fa: () => import( /* webpackChunkName: "lang-fa" */ 'yoastseo/build/languageProcessing/languages/fa/Researcher' ),
		fr: () => import( /* webpackChunkName: "lang-fr" */ 'yoastseo/build/languageProcessing/languages/fr/Researcher' ),
		he: () => import( /* webpackChunkName: "lang-he" */ 'yoastseo/build/languageProcessing/languages/he/Researcher' ),
		hu: () => import( /* webpackChunkName: "lang-hu" */ 'yoastseo/build/languageProcessing/languages/hu/Researcher' ),
		id: () => import( /* webpackChunkName: "lang-id" */ 'yoastseo/build/languageProcessing/languages/id/Researcher' ),
		it: () => import( /* webpackChunkName: "lang-it" */ 'yoastseo/build/languageProcessing/languages/it/Researcher' ),
		ja: () => import( /* webpackChunkName: "lang-ja" */ 'yoastseo/build/languageProcessing/languages/ja/Researcher' ),
		nb: () => import( /* webpackChunkName: "lang-nb" */ 'yoastseo/build/languageProcessing/languages/nb/Researcher' ),
		nl: () => import( /* webpackChunkName: "lang-nl" */ 'yoastseo/build/languageProcessing/languages/nl/Researcher' ),
		pl: () => import( /* webpackChunkName: "lang-pl" */ 'yoastseo/build/languageProcessing/languages/pl/Researcher' ),
		pt: () => import( /* webpackChunkName: "lang-pt" */ 'yoastseo/build/languageProcessing/languages/pt/Researcher' ),
		ru: () => import( /* webpackChunkName: "lang-ru" */ 'yoastseo/build/languageProcessing/languages/ru/Researcher' ),
		sk: () => import( /* webpackChunkName: "lang-sk" */ 'yoastseo/build/languageProcessing/languages/sk/Researcher' ),
		sv: () => import( /* webpackChunkName: "lang-sv" */ 'yoastseo/build/languageProcessing/languages/sv/Researcher' ),
		tr: () => import( /* webpackChunkName: "lang-tr" */ 'yoastseo/build/languageProcessing/languages/tr/Researcher' ),
	};

	const loader = researchers[ language ] ||
		( () => import( /* webpackChunkName: "lang-default" */ 'yoastseo/build/languageProcessing/languages/_default/Researcher' ) );

	const loadingLang = researchers[ language ] ? language : '_default';
	console.log('[getResearcher] Loading chunk: lang-' + loadingLang + '.js');

	try {
		const module = await loader();
		console.log('[getResearcher] ✅ Successfully loaded researcher for:', loadingLang);
		console.log('[getResearcher] Researcher class name:', module.default?.name || 'Researcher');
		return module.default;
	} catch ( error ) {
		console.error('[getResearcher] ❌ Failed to load researcher for:', language);
		console.error('[getResearcher] Error:', error);
		console.log('[getResearcher] Falling back to default...');
		const defaultModule = await import(
			/* webpackChunkName: "lang-default" */ 'yoastseo/build/languageProcessing/languages/_default/Researcher'
		);
		console.log('[getResearcher] ✅ Loaded default researcher');
		return defaultModule.default;
	}
}

/**
 * List of supported languages
 */
export const supportedLanguages = [
	'ar','ca','cs','de','el','en','es','fa','fr','he','hu','id','it','ja','nb','nl','pl','pt','ru','sk','sv','tr'
];
