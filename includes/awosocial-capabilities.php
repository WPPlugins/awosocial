<?php
/**
 * AwoSocial Capabilities & 10-Language Catalog Helper
 *
 * Provides the full, local feature capabilities map and 10-language (LTR/RTL/CJK)
 * catalog for AwoSocial.
 *
 * @package AwoSocial
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Return the 10-language global catalog for AwoSocial with script, direction (LTR/RTL), and CJK font stacks.
 *
 * @return array
 */
function awosocial_get_languages_catalog() {
	return array(
		'tr' => array(
			'code'       => 'tr',
			'name'       => 'Türkçe',
			'nameTr'     => 'Türkçe',
			'nameEn'     => 'Turkish',
			'nativeName' => 'Türkçe (TR)',
			'flag'       => '🇹🇷',
			'dir'        => 'ltr',
			'script'     => 'latin',
			'fontFamily' => '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
		),
		'en' => array(
			'code'       => 'en',
			'name'       => 'English',
			'nameTr'     => 'İngilizce',
			'nameEn'     => 'English',
			'nativeName' => 'English (EN)',
			'flag'       => '🇬🇧',
			'dir'        => 'ltr',
			'script'     => 'latin',
			'fontFamily' => '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
		),
		'de' => array(
			'code'       => 'de',
			'name'       => 'German',
			'nameTr'     => 'Almanca',
			'nameEn'     => 'German',
			'nativeName' => 'Deutsch (DE)',
			'flag'       => '🇩🇪',
			'dir'        => 'ltr',
			'script'     => 'latin',
			'fontFamily' => '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
		),
		'es' => array(
			'code'       => 'es',
			'name'       => 'Spanish',
			'nameTr'     => 'İspanyolca',
			'nameEn'     => 'Spanish',
			'nativeName' => 'Español (ES)',
			'flag'       => '🇪🇸',
			'dir'        => 'ltr',
			'script'     => 'latin',
			'fontFamily' => '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
		),
		'fr' => array(
			'code'       => 'fr',
			'name'       => 'French',
			'nameTr'     => 'Fransızca',
			'nameEn'     => 'French',
			'nativeName' => 'Français (FR)',
			'flag'       => '🇫🇷',
			'dir'        => 'ltr',
			'script'     => 'latin',
			'fontFamily' => '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
		),
		'ru' => array(
			'code'       => 'ru',
			'name'       => 'Russian',
			'nameTr'     => 'Rusça',
			'nameEn'     => 'Russian',
			'nativeName' => 'Русский (RU)',
			'flag'       => '🇷🇺',
			'dir'        => 'ltr',
			'script'     => 'cyrillic',
			'fontFamily' => '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
		),
		'ar' => array(
			'code'       => 'ar',
			'name'       => 'Arabic',
			'nameTr'     => 'Arapça (RTL)',
			'nameEn'     => 'Arabic (RTL)',
			'nativeName' => 'العربية (AR)',
			'flag'       => '🇸🇦',
			'dir'        => 'rtl',
			'script'     => 'arabic',
			'fontFamily' => '"Tahoma", "Segoe UI", "Geeza Pro", "Noto Sans Arabic", Arial, sans-serif',
		),
		'zh' => array(
			'code'       => 'zh',
			'name'       => 'Chinese',
			'nameTr'     => 'Çince (CJK)',
			'nameEn'     => 'Chinese (CJK)',
			'nativeName' => '中文 (ZH)',
			'flag'       => '🇨🇳',
			'dir'        => 'ltr',
			'script'     => 'cjk',
			'fontFamily' => '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Heiti SC", sans-serif',
		),
		'ja' => array(
			'code'       => 'ja',
			'name'       => 'Japanese',
			'nameTr'     => 'Japonca (CJK)',
			'nameEn'     => 'Japanese (CJK)',
			'nativeName' => '日本語 (JA)',
			'flag'       => '🇯🇵',
			'dir'        => 'ltr',
			'script'     => 'cjk',
			'fontFamily' => '"Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif',
		),
		'ko' => array(
			'code'       => 'ko',
			'name'       => 'Korean',
			'nameTr'     => 'Korece (CJK)',
			'nameEn'     => 'Korean (CJK)',
			'nativeName' => '한국어 (KO)',
			'flag'       => '🇰🇷',
			'dir'        => 'ltr',
			'script'     => 'cjk',
			'fontFamily' => '"Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
		),
	);
}

/**
 * Alias for awosocial_get_languages_catalog().
 *
 * @return array
 */
function awosocial_get_language_catalog() {
	return awosocial_get_languages_catalog();
}

/**
 * Return the local capabilities matrix for AwoSocial.
 *
 * @return array
 */
function awosocial_get_capabilities() {
	$catalog = awosocial_get_languages_catalog();
	$langs   = array_keys( $catalog );

	$base = array(
		'plugin_slug'                => 'awosocial',
		'productSlug'                => 'awosocial',
		'scope'                      => 'local',
		'language_catalog'           => $catalog,
		'allowed_languages'          => $langs,
		'bilingual_output'           => true,
		'max_active_trade_countries' => 50,
		'subdivision_holidays'       => true,
		'remote_calendar_sync'       => false,
		'max_custom_occasions'       => 200,
		'crm_country_segmentation'   => true,
		'brand_bridge'               => true,
		'export_banner_600'          => true,
	);

	return (array) apply_filters( 'awosocial_capabilities', $base );
}
