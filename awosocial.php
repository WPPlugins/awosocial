<?php
/**
 * Plugin Name:       AwoSocial
 * Description:       Generate branded 10-language corporate holiday and special-day social media posts (1080x1080), stories (1080x1920), and 600px HTML greeting emails locally in WordPress.
 * Version:           2.2.0
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            AwoScan
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       awosocial
 * Domain Path:       /languages
 *
 * @package AwoSocial
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'AWOSOCIAL_VERSION', '2.2.0' );
define( 'AWOSOCIAL_SCHEMA_VERSION', 2 );
define( 'AWOSOCIAL_OPTION_KEY', 'awosocial_workspace_v1' );
define( 'AWOSOCIAL_BACKUP_OPTION_KEY', 'awosocial_workspace_backup_v1' );
define( 'AWOSOCIAL_BANNER_OPTION_KEY', 'awosocial_active_banner_v1' );

require_once __DIR__ . '/includes/awosocial-capabilities.php';
require_once __DIR__ . '/includes/awo-calendar-engine.php';

/**
 * Sanitize an HTTP/HTTPS URL or clean domain display string while strictly blocking dangerous schemes.
 *
 * @param string $raw Raw URL or domain input.
 * @param bool   $require_scheme Whether to require http/https scheme.
 * @return string
 */
function awosocial_sanitize_http_url( $raw, $require_scheme = false ) {
	$url = trim( wp_strip_all_tags( (string) $raw ) );
	if ( '' === $url ) {
		return '';
	}
	if ( preg_match( '/^(javascript|data|vbscript|file):/i', $url ) ) {
		return '';
	}
	if ( false !== strpos( $url, '<' ) || false !== strpos( $url, '>' ) || false !== strpos( $url, '"' ) || false !== strpos( $url, "'" ) ) {
		return '';
	}
	if ( preg_match( '/^https?:\/\//i', $url ) ) {
		$clean  = esc_url_raw( $url, array( 'http', 'https' ) );
		$parsed = wp_parse_url( $clean );
		if ( empty( $parsed['scheme'] ) || ! in_array( strtolower( $parsed['scheme'] ), array( 'http', 'https' ), true ) || empty( $parsed['host'] ) ) {
			return '';
		}
		return $clean;
	}
	if ( $require_scheme ) {
		$prefixed = 'https://' . ltrim( $url, '/' );
		$clean    = esc_url_raw( $prefixed, array( 'http', 'https' ) );
		$parsed   = wp_parse_url( $clean );
		return ( ! empty( $parsed['host'] ) ) ? $clean : '';
	}
	return sanitize_text_field( $url );
}

/**
 * Sanitize an image source (PNG/JPEG/WebP base64 data URI up to 2.5MB or valid HTTP/HTTPS URL).
 * Blocks inline SVG data URIs and script schemes to prevent XSS.
 *
 * @param string $raw Raw image URL or data URI.
 * @return string
 */
function awosocial_sanitize_image_source( $raw ) {
	$val = trim( (string) $raw );
	if ( '' === $val ) {
		return '';
	}
	if ( preg_match( '/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+\/=]+$/', $val ) && strlen( $val ) < 2500000 ) {
		return $val;
	}
	return awosocial_sanitize_http_url( $val, true );
}

/**
 * Resolve WordPress Custom Logo or Site Icon URL if available.
 *
 * @return string
 */
function awosocial_get_wp_site_logo_url() {
	$custom_logo_id = get_theme_mod( 'custom_logo' );
	if ( $custom_logo_id ) {
		$url = wp_get_attachment_image_url( $custom_logo_id, 'full' );
		if ( $url ) {
			return awosocial_sanitize_http_url( $url, true );
		}
	}
	$site_icon = get_site_icon_url( 512 );
	return $site_icon ? awosocial_sanitize_http_url( $site_icon, true ) : '';
}

/**
 * Pull shared corporate identity from AwoSign if installed, or fallback to WP site info.
 *
 * @return array
 */
function awosocial_get_awosign_bridge_brand() {
	$site_name = sanitize_text_field( get_bloginfo( 'name' ) );
	$site_url  = awosocial_sanitize_http_url( home_url( '/' ), true );
	$awosign   = get_option( 'awosocial_brand_bridge_v1', null );

	if ( is_array( $awosign ) && ! empty( $awosign['brand'] ) && is_array( $awosign['brand'] ) ) {
		$b        = $awosign['brand'];
		$prof     = ( ! empty( $awosign['profiles'][0] ) && is_array( $awosign['profiles'][0] ) ) ? $awosign['profiles'][0] : array();
		$company  = sanitize_text_field( isset( $b['company'] ) ? (string) $b['company'] : $site_name );
		$primary  = sanitize_hex_color( isset( $b['brand'] ) ? (string) $b['brand'] : '#172e49' );
		$accent   = sanitize_hex_color( isset( $b['accent'] ) ? (string) $b['accent'] : '#e7b52e' );
		$logo_raw = ! empty( $b['logo'] ) ? (string) $b['logo'] : ( ! empty( $b['logoUrl'] ) ? (string) $b['logoUrl'] : awosocial_get_wp_site_logo_url() );

		return array(
			'company' => $company ? $company : 'Örnek Teknoloji & Mühendislik A.Ş.',
			'primary' => $primary ? $primary : '#172e49',
			'accent'  => $accent ? $accent : '#e7b52e',
			'website' => awosocial_sanitize_http_url( isset( $b['website'] ) ? (string) $b['website'] : $site_url ),
			'phone'   => sanitize_text_field( isset( $prof['phone'] ) ? (string) $prof['phone'] : ( isset( $b['billingPhone'] ) ? (string) $b['billingPhone'] : '+90 212 555 00 00' ) ),
			'email'   => sanitize_email( isset( $prof['email'] ) ? (string) $prof['email'] : ( isset( $b['billingEmail'] ) ? (string) $b['billingEmail'] : (string) get_option( 'admin_email' ) ) ),
			'logo'    => awosocial_sanitize_image_source( $logo_raw ),
			'bgImage' => '',
			'handle'  => '@' . sanitize_title( $company ? $company : 'kurumsal' ),
			'sector'  => 'Mühendislik, Üretim & Teknoloji',
		);
	}

	return array(
		'company' => $site_name ? $site_name : 'Örnek Teknoloji & Mühendislik A.Ş.',
		'primary' => '#172e49',
		'accent'  => '#e7b52e',
		'website' => $site_url ? $site_url : 'www.ornekteknoloji.com.tr',
		'phone'   => '+90 212 555 00 00',
		'email'   => sanitize_email( (string) get_option( 'admin_email', 'info@ornekteknoloji.com.tr' ) ),
		'logo'    => awosocial_get_wp_site_logo_url(),
		'bgImage' => '',
		'handle'  => '@ornekteknoloji',
		'sector'  => 'Mühendislik, Üretim & Teknoloji',
	);
}

/**
 * Default AwoSocial workspace state.
 *
 * @return array
 */
function awosocial_get_default_workspace() {
	return array(
		'version'                    => 1,
		'schemaVersion'              => AWOSOCIAL_SCHEMA_VERSION,
		'theme'                      => 'auto',
		'language'                   => 'tr',
		'secondaryLanguage'          => '',
		'preservedLanguage'          => '',
		'preservedSecondaryLanguage' => '',
		'activeCountry'              => 'TR',
		'activeSubdivision'          => 'ALL',
		'tradeCountries'             => array( 'TR' ),
		'activeOccasion'             => '10_kasim',
		'categoryFilter'             => 'all',
		'layoutStyle'                => 'prestige',
		'colorMode'                  => 'occasion',
		'approvalStatus'             => 'draft',
		'approvedAt'                 => '',
		'dateOverrides'              => array(),
		'confirmedOccasions'         => array(),
		'customOccasions'            => array(),
		'brand'                      => awosocial_get_awosign_bridge_brand(),
		'customOverrides'            => array(),
		'updatedAt'                  => '',
	);
}

/**
 * Sanitize and normalize a raw workspace payload (supports both v1 legacy flat/nested and v2 schema).
 *
 * @param array      $decoded        Raw decoded array.
 * @param array|null $existing_saved Optional existing saved workspace for vault preservation.
 * @return array
 */
function awosocial_sanitize_workspace_payload( $decoded, $existing_saved = null ) {
	$defaults = awosocial_get_default_workspace();
	if ( ! is_array( $decoded ) ) {
		return $defaults;
	}

	if ( null === $existing_saved ) {
		$existing_saved = get_option( AWOSOCIAL_OPTION_KEY, null );
	}
	$capabilities = awosocial_get_capabilities();
	$countries    = awosocial_get_countries_catalog();

	$brand_in = isset( $decoded['brand'] ) && is_array( $decoded['brand'] ) ? $decoded['brand'] : array();

	$company_raw = isset( $brand_in['company'] ) ? $brand_in['company'] : ( isset( $decoded['company'] ) ? $decoded['company'] : $defaults['brand']['company'] );
	$primary_raw = isset( $brand_in['primary'] ) ? $brand_in['primary'] : ( isset( $decoded['primaryColor'] ) ? $decoded['primaryColor'] : $defaults['brand']['primary'] );
	$accent_raw  = isset( $brand_in['accent'] ) ? $brand_in['accent'] : ( isset( $decoded['accentColor'] ) ? $decoded['accentColor'] : $defaults['brand']['accent'] );
	$website_raw = isset( $brand_in['website'] ) ? $brand_in['website'] : ( isset( $decoded['website'] ) ? $decoded['website'] : $defaults['brand']['website'] );
	$phone_raw   = isset( $brand_in['phone'] ) ? $brand_in['phone'] : ( isset( $decoded['phone'] ) ? $decoded['phone'] : $defaults['brand']['phone'] );
	$email_raw   = isset( $brand_in['email'] ) ? $brand_in['email'] : ( isset( $decoded['email'] ) ? $decoded['email'] : $defaults['brand']['email'] );
	$handle_raw  = isset( $brand_in['handle'] ) ? $brand_in['handle'] : ( isset( $decoded['handle'] ) ? $decoded['handle'] : $defaults['brand']['handle'] );
	$sector_raw  = isset( $brand_in['sector'] ) ? $brand_in['sector'] : ( isset( $decoded['sector'] ) ? $decoded['sector'] : $defaults['brand']['sector'] );
	$logo_raw    = isset( $brand_in['logo'] ) ? $brand_in['logo'] : ( isset( $decoded['logoDataUrl'] ) ? $decoded['logoDataUrl'] : '' );
	$bg_raw      = isset( $brand_in['bgImage'] ) ? $brand_in['bgImage'] : ( isset( $decoded['bgDataUrl'] ) ? $decoded['bgDataUrl'] : '' );

	$primary_clean = sanitize_hex_color( (string) $primary_raw );
	$accent_clean  = sanitize_hex_color( (string) $accent_raw );

	$clean_brand = array(
		'company' => sanitize_text_field( (string) $company_raw ),
		'primary' => $primary_clean ? $primary_clean : '#172e49',
		'accent'  => $accent_clean ? $accent_clean : '#e7b52e',
		'website' => awosocial_sanitize_http_url( (string) $website_raw, false ),
		'phone'   => sanitize_text_field( (string) $phone_raw ),
		'email'   => sanitize_email( (string) $email_raw ),
		'handle'  => sanitize_text_field( (string) $handle_raw ),
		'sector'  => sanitize_text_field( (string) $sector_raw ),
		'logo'    => awosocial_sanitize_image_source( (string) $logo_raw ),
		'bgImage' => awosocial_sanitize_image_source( (string) $bg_raw ),
	);

	// Country & Subdivision validation against honest 16-country catalog (ADR-004).
	$active_country_raw = isset( $decoded['activeCountry'] ) ? strtoupper( sanitize_text_field( (string) $decoded['activeCountry'] ) ) : 'TR';
	$active_country     = isset( $countries[ $active_country_raw ] ) ? $active_country_raw : 'TR';
	$country_meta       = $countries[ $active_country ];

	$active_subdiv = 'ALL';
	if ( ! empty( $country_meta['hasSubdivisions'] ) && ! empty( $capabilities['subdivision_holidays'] ) ) {
		$sub_raw = isset( $decoded['activeSubdivision'] ) ? strtoupper( sanitize_text_field( (string) $decoded['activeSubdivision'] ) ) : 'ALL';
		if ( isset( $country_meta['subdivisions'][ $sub_raw ] ) ) {
			$active_subdiv = $sub_raw;
		}
	}

	// Trade Countries Portfolio.
	$trade_in    = isset( $decoded['tradeCountries'] ) && is_array( $decoded['tradeCountries'] ) ? $decoded['tradeCountries'] : array( $active_country );
	$clean_trade = array();
	foreach ( array_slice( $trade_in, 0, 50 ) as $tc ) {
		$code = strtoupper( sanitize_text_field( (string) $tc ) );
		if ( isset( $countries[ $code ] ) && ! in_array( $code, $clean_trade, true ) ) {
			$clean_trade[] = $code;
		}
	}
	if ( empty( $clean_trade ) ) {
		$clean_trade = array( $active_country );
	}

	$active_occ_raw = isset( $decoded['activeOccasion'] ) ? $decoded['activeOccasion'] : ( isset( $decoded['occasionId'] ) ? $decoded['occasionId'] : '10_kasim' );
	$active_occ     = preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $active_occ_raw );
	if ( '' === $active_occ ) {
		$active_occ = '10_kasim';
	}

	$all_lang_codes  = array_keys( awosocial_get_languages_catalog() );
	$overrides_in    = isset( $decoded['customOverrides'] ) && is_array( $decoded['customOverrides'] ) ? $decoded['customOverrides'] : array();
	$clean_overrides = array();
	foreach ( array_slice( $overrides_in, 0, 200 ) as $occ_key => $ov ) {
		$k = preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $occ_key );
		if ( $k && is_array( $ov ) ) {
			$by_lang_clean = array();
			if ( ! empty( $ov['byLang'] ) && is_array( $ov['byLang'] ) ) {
				foreach ( $ov['byLang'] as $l_code => $l_ov ) {
					$lc = strtolower( sanitize_text_field( (string) $l_code ) );
					if ( in_array( $lc, $all_lang_codes, true ) && is_array( $l_ov ) ) {
						$by_lang_clean[ $lc ] = array(
							'badge'    => sanitize_text_field( isset( $l_ov['badge'] ) ? (string) $l_ov['badge'] : '' ),
							'headline' => sanitize_text_field( isset( $l_ov['headline'] ) ? (string) $l_ov['headline'] : '' ),
							'subline'  => sanitize_textarea_field( isset( $l_ov['subline'] ) ? (string) $l_ov['subline'] : '' ),
							'caption'  => sanitize_textarea_field( isset( $l_ov['caption'] ) ? (string) $l_ov['caption'] : '' ),
						);
					}
				}
			}
			$clean_overrides[ $k ] = array(
				'badge'     => sanitize_text_field( isset( $ov['badge'] ) ? (string) $ov['badge'] : '' ),
				'headline'  => sanitize_text_field( isset( $ov['headline'] ) ? (string) $ov['headline'] : '' ),
				'subline'   => sanitize_textarea_field( isset( $ov['subline'] ) ? (string) $ov['subline'] : '' ),
				'caption'   => sanitize_textarea_field( isset( $ov['caption'] ) ? (string) $ov['caption'] : '' ),
				'dateLabel' => sanitize_text_field( isset( $ov['dateLabel'] ) ? (string) $ov['dateLabel'] : '' ),
				'byLang'    => $by_lang_clean,
			);
		}
	}

	// Preserve existing customOverrides (and per-language byLang maps) in vault if omitted by partial client update.
	if ( is_array( $existing_saved ) && ! empty( $existing_saved['customOverrides'] ) && is_array( $existing_saved['customOverrides'] ) ) {
		foreach ( $existing_saved['customOverrides'] as $ex_k => $ex_ov ) {
			$k = preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $ex_k );
			if ( ! $k || ! is_array( $ex_ov ) ) {
				continue;
			}
			if ( ! isset( $clean_overrides[ $k ] ) ) {
				$clean_overrides[ $k ] = $ex_ov;
			} elseif ( ! empty( $ex_ov['byLang'] ) && is_array( $ex_ov['byLang'] ) ) {
				if ( empty( $clean_overrides[ $k ]['byLang'] ) || ! is_array( $clean_overrides[ $k ]['byLang'] ) ) {
					$clean_overrides[ $k ]['byLang'] = array();
				}
				foreach ( $ex_ov['byLang'] as $ex_lc => $ex_lov ) {
					if ( ! isset( $clean_overrides[ $k ]['byLang'][ $ex_lc ] ) && is_array( $ex_lov ) ) {
						$clean_overrides[ $k ]['byLang'][ $ex_lc ] = $ex_lov;
					}
				}
			}
		}
	}

	// Preserve flat legacy text fields if present on top-level object.
	if ( empty( $clean_overrides[ $active_occ ] ) && ( ! empty( $decoded['headline'] ) || ! empty( $decoded['subline'] ) || ! empty( $decoded['badgeText'] ) ) ) {
		$clean_overrides[ $active_occ ] = array(
			'badge'     => sanitize_text_field( isset( $decoded['badgeText'] ) ? (string) $decoded['badgeText'] : '' ),
			'headline'  => sanitize_text_field( isset( $decoded['headline'] ) ? (string) $decoded['headline'] : '' ),
			'subline'   => sanitize_textarea_field( isset( $decoded['subline'] ) ? (string) $decoded['subline'] : '' ),
			'caption'   => sanitize_textarea_field( isset( $decoded['caption'] ) ? (string) $decoded['caption'] : '' ),
			'dateLabel' => sanitize_text_field( isset( $decoded['dateOverride'] ) ? (string) $decoded['dateOverride'] : '' ),
			'byLang'    => array(),
		);
	}

	$date_overrides_in    = isset( $decoded['dateOverrides'] ) && is_array( $decoded['dateOverrides'] ) ? $decoded['dateOverrides'] : array();
	$clean_date_overrides = array();
	foreach ( array_slice( $date_overrides_in, 0, 200 ) as $occ_key => $date_val ) {
		$k = preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $occ_key );
		$v = sanitize_text_field( (string) $date_val );
		if ( $k && '' !== $v ) {
			$clean_date_overrides[ $k ] = $v;
		}
	}
	// Vault preservation: merge any existing saved dateOverrides not explicitly cleared.
	if ( is_array( $existing_saved ) && ! empty( $existing_saved['dateOverrides'] ) && is_array( $existing_saved['dateOverrides'] ) && empty( $decoded['clearDateOverrides'] ) ) {
		foreach ( $existing_saved['dateOverrides'] as $ex_k => $ex_val ) {
			$k = preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $ex_k );
			if ( $k && ! isset( $clean_date_overrides[ $k ] ) && '' !== (string) $ex_val ) {
				$clean_date_overrides[ $k ] = sanitize_text_field( (string) $ex_val );
			}
		}
	}

	// Sanitize user-confirmed variable occasions (Hijri/Lunar confirmation tracking).
	$confirmed_in    = isset( $decoded['confirmedOccasions'] ) && is_array( $decoded['confirmedOccasions'] ) ? $decoded['confirmedOccasions'] : array();
	$clean_confirmed = array();
	foreach ( array_slice( $confirmed_in, 0, 100 ) as $occ_id ) {
		$cid = preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $occ_id );
		if ( '' !== $cid && ! in_array( $cid, $clean_confirmed, true ) ) {
			$clean_confirmed[] = $cid;
		}
	}

	// Custom Corporate Occasions (up to max_custom_occasions; preserve existing items on partial update).
	$custom_occ_in    = isset( $decoded['customOccasions'] ) && is_array( $decoded['customOccasions'] ) ? $decoded['customOccasions'] : null;
	$clean_custom_occ = array();
	$by_id            = array();
	$max_custom       = isset( $capabilities['max_custom_occasions'] ) ? (int) $capabilities['max_custom_occasions'] : 200;

	if ( is_array( $custom_occ_in ) ) {
		foreach ( array_slice( $custom_occ_in, 0, $max_custom ) as $item ) {
			if ( ! is_array( $item ) ) {
				continue;
			}
			$cid   = isset( $item['id'] ) ? preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $item['id'] ) : '';
			$title = isset( $item['title'] ) ? sanitize_text_field( (string) $item['title'] ) : '';
			if ( '' === $cid || '' === $title ) {
				continue;
			}
			$by_id[ $cid ] = array(
				'id'                => $cid,
				'title'             => $title,
				'dateLabel'         => sanitize_text_field( isset( $item['dateLabel'] ) ? (string) $item['dateLabel'] : '' ),
				'badge'             => sanitize_text_field( isset( $item['badge'] ) ? (string) $item['badge'] : 'KURUMSAL ÖZEL GÜN' ),
				'headline'          => sanitize_text_field( isset( $item['headline'] ) ? (string) $item['headline'] : $title ),
				'subline'           => sanitize_textarea_field( isset( $item['subline'] ) ? (string) $item['subline'] : '' ),
				'verificationClass' => AWOSOCIAL_VERIFY_CUSTOM,
				'updatedAt'         => current_time( 'Y-m-d' ),
			);
		}
	}

	if ( null === $custom_occ_in && is_array( $existing_saved ) && ! empty( $existing_saved['customOccasions'] ) && is_array( $existing_saved['customOccasions'] ) ) {
		foreach ( $existing_saved['customOccasions'] as $ex_item ) {
			if ( ! is_array( $ex_item ) || empty( $ex_item['id'] ) ) {
				continue;
			}
			$ex_id = preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $ex_item['id'] );
			if ( '' !== $ex_id && ! isset( $by_id[ $ex_id ] ) ) {
				$by_id[ $ex_id ] = array(
					'id'                => $ex_id,
					'title'             => sanitize_text_field( isset( $ex_item['title'] ) ? (string) $ex_item['title'] : '' ),
					'dateLabel'         => sanitize_text_field( isset( $ex_item['dateLabel'] ) ? (string) $ex_item['dateLabel'] : '' ),
					'badge'             => sanitize_text_field( isset( $ex_item['badge'] ) ? (string) $ex_item['badge'] : 'KURUMSAL ÖZEL GÜN' ),
					'headline'          => sanitize_text_field( isset( $ex_item['headline'] ) ? (string) $ex_item['headline'] : '' ),
					'subline'           => sanitize_textarea_field( isset( $ex_item['subline'] ) ? (string) $ex_item['subline'] : '' ),
					'verificationClass' => AWOSOCIAL_VERIFY_CUSTOM,
					'updatedAt'         => sanitize_text_field( isset( $ex_item['updatedAt'] ) ? (string) $ex_item['updatedAt'] : '2026-01-15' ),
				);
			}
		}
	}
	$clean_custom_occ = array_values( $by_id );

	$theme        = isset( $decoded['theme'] ) && in_array( $decoded['theme'], array( 'auto', 'light', 'dark' ), true ) ? $decoded['theme'] : 'auto';
	$allowed_lang = isset( $capabilities['allowed_languages'] ) && is_array( $capabilities['allowed_languages'] )
		? $capabilities['allowed_languages']
		: $all_lang_codes;

	$req_lang = isset( $decoded['language'] ) ? strtolower( sanitize_text_field( (string) $decoded['language'] ) ) : 'tr';
	$language = in_array( $req_lang, $allowed_lang, true ) ? $req_lang : 'tr';
	$preserved_lang = '';

	// Bilingual Secondary Language.
	$req_sec_lang       = isset( $decoded['secondaryLanguage'] ) ? strtolower( sanitize_text_field( (string) $decoded['secondaryLanguage'] ) ) : '';
	$secondary_lang     = ( '' !== $req_sec_lang && in_array( $req_sec_lang, $allowed_lang, true ) && $req_sec_lang !== $language )
		? $req_sec_lang
		: '';
	$preserved_sec_lang = '';

	$cat_filter      = isset( $decoded['categoryFilter'] ) && in_array( $decoded['categoryFilter'], array( 'all', 'national', 'religious', 'global', 'cultural', 'sectoral', 'corporate_custom' ), true ) ? $decoded['categoryFilter'] : 'all';
	$layout_style    = isset( $decoded['layoutStyle'] ) && in_array( $decoded['layoutStyle'], array( 'prestige', 'frame', 'minimal' ), true ) ? $decoded['layoutStyle'] : 'prestige';
	$color_mode      = isset( $decoded['colorMode'] ) && in_array( $decoded['colorMode'], array( 'occasion', 'brand' ), true ) ? $decoded['colorMode'] : 'occasion';
	$approval_status = isset( $decoded['approvalStatus'] ) && 'approved' === $decoded['approvalStatus'] ? 'approved' : 'draft';

	// Server-side Variable Date Confirmation Gate (ADR-004 Priority 5):
	// An occasion with VARIABLE_REQUIRES_CONFIRMATION cannot be marked 'approved' unless the user
	// has explicitly confirmed the variable date (in confirmedOccasions) or set a manual dateOverride.
	if ( 'approved' === $approval_status ) {
		$occ_catalog = awosocial_get_occasions_catalog();
		if ( isset( $occ_catalog[ $active_occ ] ) && ! empty( $occ_catalog[ $active_occ ]['requiresUserConfirmation'] ) ) {
			$has_explicit_confirm = in_array( $active_occ, $clean_confirmed, true ) || ! empty( $clean_date_overrides[ $active_occ ] );
			if ( ! $has_explicit_confirm ) {
				$approval_status = 'draft';
			}
		}
	}

	$approved_at = 'approved' === $approval_status ? sanitize_text_field( isset( $decoded['approvedAt'] ) && '' !== $decoded['approvedAt'] ? (string) $decoded['approvedAt'] : current_time( 'mysql' ) ) : '';

	return array(
		'version'                    => 1,
		'schemaVersion'              => AWOSOCIAL_SCHEMA_VERSION,
		'theme'                      => $theme,
		'language'                   => $language,
		'secondaryLanguage'          => $secondary_lang,
		'preservedLanguage'          => $preserved_lang,
		'preservedSecondaryLanguage' => $preserved_sec_lang,
		'activeCountry'              => $active_country,
		'activeSubdivision'          => $active_subdiv,
		'tradeCountries'             => $clean_trade,
		'activeOccasion'             => $active_occ,
		'categoryFilter'             => $cat_filter,
		'layoutStyle'                => $layout_style,
		'colorMode'                  => $color_mode,
		'approvalStatus'             => $approval_status,
		'approvedAt'                 => $approved_at,
		'dateOverrides'              => $clean_date_overrides,
		'confirmedOccasions'         => $clean_confirmed,
		'customOccasions'            => $clean_custom_occ,
		'brand'                      => $clean_brand,
		'customOverrides'            => $clean_overrides,
		'updatedAt'                  => current_time( 'mysql' ),
	);
}

/**
 * Retrieve saved workspace merged with defaults, performing non-destructive backup & migration if needed.
 *
 * @return array
 */
function awosocial_get_workspace() {
	$defaults = awosocial_get_default_workspace();
	$saved    = get_option( AWOSOCIAL_OPTION_KEY, null );
	if ( ! is_array( $saved ) ) {
		return $defaults;
	}

	// Non-destructive upgrade: back up legacy v1 option before migrating to schemaVersion 2.
	if ( empty( $saved['schemaVersion'] ) || (int) $saved['schemaVersion'] < AWOSOCIAL_SCHEMA_VERSION ) {
		if ( null === get_option( AWOSOCIAL_BACKUP_OPTION_KEY, null ) ) {
			update_option( AWOSOCIAL_BACKUP_OPTION_KEY, $saved, false );
		}
		$migrated = awosocial_sanitize_workspace_payload( $saved );
		update_option( AWOSOCIAL_OPTION_KEY, $migrated, false );
		return $migrated;
	}

	$saved['brand'] = array_merge(
		$defaults['brand'],
		isset( $saved['brand'] ) && is_array( $saved['brand'] ) ? $saved['brand'] : array()
	);
	return array_merge( $defaults, $saved );
}

/**
 * Plugin activation hook: ensure non-autoloaded option storage and safe migration.
 */
function awosocial_activate_plugin() {
	$existing = get_option( AWOSOCIAL_OPTION_KEY, null );
	if ( is_array( $existing ) ) {
		awosocial_get_workspace();
	}
}
register_activation_hook( __FILE__, 'awosocial_activate_plugin' );

/**
 * Register WordPress Privacy Policy content (GDPR / KVKK transparency).
 */
function awosocial_register_privacy_policy() {
	if ( ! function_exists( 'wp_add_privacy_policy_content' ) ) {
		return;
	}
	$content = sprintf(
		'<h2>%s</h2><p>%s</p>',
		esc_html__( 'AwoSocial — Kurumsal Özel Gün Görsel ve Kutlama E-Postası Stüdyosu', 'awosocial' ),
		esc_html__( 'AwoSocial tüm sosyal medya görsellerini (1080x1080 Post ve 1080x1920 Story) ve 600px HTML kutlama e-postalarını doğrudan tarayıcınız içinde yerel HTML5 Canvas teknolojisiyle üretir. Şirket kimliği ve şablon ayarlarınız yalnızca kendi WordPress veritabanınızda (wp_options) saklanır; hiçbir kişisel veri dış sunuculara aktarılmaz.', 'awosocial' )
	);
	wp_add_privacy_policy_content( 'AwoSocial', wp_kses_post( $content ) );
}
add_action( 'admin_init', 'awosocial_register_privacy_policy' );

/**
 * Register WP Admin Menu.
 */
function awosocial_register_menu() {
	add_menu_page(
		esc_html__( 'AwoSocial — Özel Günler Sosyal Medya & Kutlama Stüdyosu', 'awosocial' ),
		'AwoSocial',
		'manage_options',
		'awosocial',
		'awosocial_render_admin_page',
		'dashicons-share-alt',
		62
	);
}
add_action( 'admin_menu', 'awosocial_register_menu' );

/**
 * Sanitize CRM customer list before localizing to admin studio.
 *
 * @return array
 */
function awosocial_get_sanitized_crm_customers() {
	$crm_data = get_option( 'awosocial_crm_bridge_v1', null );
	if ( ! is_array( $crm_data ) || empty( $crm_data['customers'] ) || ! is_array( $crm_data['customers'] ) ) {
		return array();
	}
	$clean = array();
	foreach ( array_slice( $crm_data['customers'], 0, 200 ) as $c ) {
		if ( ! is_array( $c ) ) {
			continue;
		}
		$email = sanitize_email( isset( $c['email'] ) ? (string) $c['email'] : '' );
		if ( '' === $email ) {
			continue;
		}
		$clean[] = array(
			'name'    => sanitize_text_field( isset( $c['name'] ) ? (string) $c['name'] : '' ),
			'company' => sanitize_text_field( isset( $c['company'] ) ? (string) $c['company'] : '' ),
			'email'   => $email,
			'country' => strtoupper( sanitize_text_field( isset( $c['country'] ) ? (string) $c['country'] : 'TR' ) ),
		);
	}
	return $clean;
}

/**
 * Enqueue Admin Studio Assets.
 *
 * @param string $hook Current admin page hook.
 */
function awosocial_enqueue_assets( $hook ) {
	if ( 'toplevel_page_awosocial' !== $hook || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	wp_enqueue_media();
	wp_enqueue_style( 'awosocial-css', plugins_url( 'assets/awosocial.css', __FILE__ ), array(), AWOSOCIAL_VERSION );
	wp_enqueue_script( 'awosocial-js', plugins_url( 'assets/awosocial.js', __FILE__ ), array(), AWOSOCIAL_VERSION, true );

	$workspace    = awosocial_get_workspace();
	$capabilities = awosocial_get_capabilities();

	wp_localize_script(
		'awosocial-js',
		'awosocialWpConfig',
		array(
			'ajaxUrl'        => admin_url( 'admin-ajax.php' ),
			'nonce'          => wp_create_nonce( 'awosocial_save_nonce' ),
			'hasBackup'      => null !== get_option( AWOSOCIAL_BACKUP_OPTION_KEY, null ),
			'workspace'      => $workspace,
			'capabilities'   => $capabilities,
			'calendarEngine' => awosocial_resolve_calendar_state( $workspace, $capabilities ),
			'awosignBrand'   => awosocial_get_awosign_bridge_brand(),
			'crmCustomers'   => awosocial_get_sanitized_crm_customers(),
		)
	);
}
add_action( 'admin_enqueue_scripts', 'awosocial_enqueue_assets' );

/**
 * Render Admin Page.
 */
function awosocial_render_admin_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Bu sayfaya erişim yetkiniz yok.', 'awosocial' ) );
	}
	require __DIR__ . '/social-view.php';
}

/**
 * AJAX Handler: Save AwoSocial Workspace.
 */
function awosocial_ajax_save_workspace() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_send_json_error( array( 'message' => esc_html__( 'Yetkisiz işlem.', 'awosocial' ) ), 403 );
	}
	check_ajax_referer( 'awosocial_save_nonce', 'nonce' );

	$raw     = isset( $_POST['workspace'] ) ? sanitize_textarea_field( wp_unslash( $_POST['workspace'] ) ) : '';
	$decoded = json_decode( $raw, true );
	if ( ! is_array( $decoded ) ) {
		wp_send_json_error( array( 'message' => esc_html__( 'Geçersiz veri formatı.', 'awosocial' ) ), 400 );
	}
	$decoded = map_deep( $decoded, 'sanitize_textarea_field' );

	// Keep a rolling backup of the previous valid workspace before overwriting.
	$previous = get_option( AWOSOCIAL_OPTION_KEY, null );
	if ( is_array( $previous ) ) {
		update_option( AWOSOCIAL_BACKUP_OPTION_KEY, $previous, false );
	}

	$to_save = awosocial_sanitize_workspace_payload( $decoded, $previous );
	update_option( AWOSOCIAL_OPTION_KEY, $to_save, false );

	// Optional AwoSign campaign banner sync if sent by administrator.
	if ( isset( $decoded['activeBanner'] ) && is_array( $decoded['activeBanner'] ) ) {
		$b_in        = $decoded['activeBanner'];
		$b_lang      = isset( $to_save['language'] ) ? $to_save['language'] : 'tr';
		$banner_save = array(
			'enabled'           => ! empty( $b_in['enabled'] ),
			'occasionId'        => preg_replace( '/[^a-zA-Z0-9_-]/', '', isset( $b_in['occasionId'] ) ? (string) $b_in['occasionId'] : '' ),
			'occasionName'      => sanitize_text_field( isset( $b_in['occasionName'] ) ? (string) $b_in['occasionName'] : '' ),
			'language'          => $b_lang,
			'secondaryLanguage' => isset( $to_save['secondaryLanguage'] ) ? $to_save['secondaryLanguage'] : '',
			'dir'               => 'ar' === $b_lang ? 'rtl' : 'ltr',
			'headline'          => sanitize_text_field( isset( $b_in['headline'] ) ? (string) $b_in['headline'] : '' ),
			'secondaryHeadline' => sanitize_text_field( isset( $b_in['secondaryHeadline'] ) ? (string) $b_in['secondaryHeadline'] : '' ),
			'badgeText'         => sanitize_text_field( isset( $b_in['badgeText'] ) ? (string) $b_in['badgeText'] : '' ),
			'website'           => awosocial_sanitize_http_url( isset( $b_in['website'] ) ? (string) $b_in['website'] : '', true ),
			'dataUrl'           => awosocial_sanitize_image_source( isset( $b_in['dataUrl'] ) ? (string) $b_in['dataUrl'] : '' ),
			'updatedAt'         => current_time( 'mysql' ),
		);
		update_option( AWOSOCIAL_BANNER_OPTION_KEY, $banner_save, false );
	}

	$capabilities = awosocial_get_capabilities();

	wp_send_json_success(
		array(
			'message'        => esc_html__( 'AwoSocial kurumsal özel gün stüdyosu WordPress veritabanına kaydedildi.', 'awosocial' ),
			'workspace'      => $to_save,
			'capabilities'   => $capabilities,
			'calendarEngine' => awosocial_resolve_calendar_state( $to_save, $capabilities ),
			'hasBackup'      => true,
		)
	);
}
add_action( 'wp_ajax_awosocial_save_workspace', 'awosocial_ajax_save_workspace' );

/**
 * AJAX Handler: Restore Previous Workspace Backup.
 */
function awosocial_ajax_restore_backup() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_send_json_error( array( 'message' => esc_html__( 'Yetkisiz işlem.', 'awosocial' ) ), 403 );
	}
	check_ajax_referer( 'awosocial_save_nonce', 'nonce' );

	$backup = get_option( AWOSOCIAL_BACKUP_OPTION_KEY, null );
	if ( ! is_array( $backup ) ) {
		wp_send_json_error( array( 'message' => esc_html__( 'Geri yüklenecek yedek bulunamadı.', 'awosocial' ) ), 404 );
	}

	$restored = awosocial_sanitize_workspace_payload( $backup );
	update_option( AWOSOCIAL_OPTION_KEY, $restored, false );

	$capabilities = awosocial_get_capabilities();

	wp_send_json_success(
		array(
			'message'        => esc_html__( 'Önceki AwoSocial çalışma alanı yedeği başarıyla geri yüklendi.', 'awosocial' ),
			'workspace'      => $restored,
			'capabilities'   => $capabilities,
			'calendarEngine' => awosocial_resolve_calendar_state( $restored, $capabilities ),
		)
	);
}
add_action( 'wp_ajax_awosocial_restore_backup', 'awosocial_ajax_restore_backup' );

/**
 * Shortcode: [awosocial]
 * Prevents private workspace/CRM data leakage to unauthenticated visitors.
 * Only renders full studio to administrators; renders escaped read-only greeting card to visitors when approved.
 *
 * @return string
 */
function awosocial_render_shortcode() {
	$workspace = awosocial_get_workspace();

	if ( current_user_can( 'manage_options' ) ) {
		$capabilities = awosocial_get_capabilities();
		wp_enqueue_media();
		wp_enqueue_style( 'awosocial-css', plugins_url( 'assets/awosocial.css', __FILE__ ), array(), AWOSOCIAL_VERSION );
		wp_enqueue_script( 'awosocial-js', plugins_url( 'assets/awosocial.js', __FILE__ ), array(), AWOSOCIAL_VERSION, true );
		wp_localize_script(
			'awosocial-js',
			'awosocialWpConfig',
			array(
				'ajaxUrl'        => admin_url( 'admin-ajax.php' ),
				'nonce'          => wp_create_nonce( 'awosocial_save_nonce' ),
				'hasBackup'      => null !== get_option( AWOSOCIAL_BACKUP_OPTION_KEY, null ),
				'workspace'      => $workspace,
				'capabilities'   => $capabilities,
				'calendarEngine' => awosocial_resolve_calendar_state( $workspace, $capabilities ),
				'awosignBrand'   => awosocial_get_awosign_bridge_brand(),
				'crmCustomers'   => awosocial_get_sanitized_crm_customers(),
			)
		);
		ob_start();
		require __DIR__ . '/social-view.php';
		return (string) ob_get_clean();
	}

	// Public visitor view: Never expose studio inputs, nonces, CRM emails, or unapproved drafts.
	if ( empty( $workspace['approvalStatus'] ) || 'approved' !== $workspace['approvalStatus'] ) {
		return '';
	}

	$occ_id   = isset( $workspace['activeOccasion'] ) ? $workspace['activeOccasion'] : '10_kasim';
	$lang     = isset( $workspace['language'] ) ? $workspace['language'] : 'tr';
	$dir      = 'ar' === $lang ? 'rtl' : 'ltr';
	$override = isset( $workspace['customOverrides'][ $occ_id ] ) && is_array( $workspace['customOverrides'][ $occ_id ] )
		? $workspace['customOverrides'][ $occ_id ]
		: array();
	$brand    = isset( $workspace['brand'] ) && is_array( $workspace['brand'] ) ? $workspace['brand'] : array();

	$badge    = ! empty( $override['badge'] ) ? $override['badge'] : esc_html__( 'KURUMSAL ÖZEL GÜN MESAJI', 'awosocial' );
	$headline = ! empty( $override['headline'] ) ? $override['headline'] : esc_html__( 'Özel Gününüz Kutlu Olsun', 'awosocial' );
	$subline  = ! empty( $override['subline'] ) ? $override['subline'] : '';
	$company  = ! empty( $brand['company'] ) ? $brand['company'] : get_bloginfo( 'name' );
	$primary  = ! empty( $brand['primary'] ) ? $brand['primary'] : '#172e49';
	$accent   = ! empty( $brand['accent'] ) ? $brand['accent'] : '#e7b52e';

	$sec_lang = isset( $workspace['secondaryLanguage'] ) ? $workspace['secondaryLanguage'] : '';
	ob_start();
	?>
	<div class="awosocial-public-greeting" lang="<?php echo esc_attr( $lang ); ?>" dir="<?php echo esc_attr( $dir ); ?>" data-secondary-lang="<?php echo esc_attr( $sec_lang ); ?>" style="max-width:600px;margin:20px auto;padding:28px 32px;border-radius:14px;background:<?php echo esc_attr( $primary ); ?>;color:#ffffff;border-bottom:4px solid <?php echo esc_attr( $accent ); ?>;font-family:system-ui,-apple-system,'Segoe UI','Microsoft YaHei','Hiragino Sans','Malgun Gothic',sans-serif;text-align:center;line-break:strict;word-break:break-word;">
		<div style="display:inline-block;padding:4px 12px;border-radius:999px;border:1px solid <?php echo esc_attr( $accent ); ?>;color:<?php echo esc_attr( $accent ); ?>;font-size:12px;font-weight:700;margin-bottom:12px;">
			<?php echo esc_html( $badge ); ?>
		</div>
		<h3 style="margin:0 0 12px;font-size:24px;color:#ffffff;"><?php echo esc_html( $headline ); ?></h3>
		<?php if ( '' !== $subline ) : ?>
			<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#e2e8f0;"><?php echo esc_html( $subline ); ?></p>
		<?php endif; ?>
		<div style="font-size:13px;font-weight:700;color:<?php echo esc_attr( $accent ); ?>;"><?php echo esc_html( $company ); ?></div>
	</div>
	<?php
	return (string) ob_get_clean();
}
add_shortcode( 'awosocial', 'awosocial_render_shortcode' );
