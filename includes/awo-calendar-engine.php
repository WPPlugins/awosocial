<?php
/**
 * AwoSocial Global Holiday & Cultural Calendar Engine (ADR-004)
 *
 * Provides the 3-Layer Hybrid Calendar Data Model, 4 Verification Classes,
 * and 16-Country ISO 3166-1 / ISO 3166-2 Catalog with Verification & Subdivision Metadata
 * without ever hiding accuracy/uncertainty warnings.
 *
 * @package AwoSocial
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'AWOSOCIAL_VERIFY_FIXED', 'VERIFIED_FIXED' );
define( 'AWOSOCIAL_VERIFY_RULE', 'VERIFIED_RULE' );
define( 'AWOSOCIAL_VERIFY_VARIABLE', 'VARIABLE_REQUIRES_CONFIRMATION' );
define( 'AWOSOCIAL_VERIFY_CUSTOM', 'USER_CUSTOM_UNVERIFIED' );

/**
 * Return the 4 official calendar verification class definitions (ADR-004).
 *
 * @return array
 */
function awosocial_get_verification_classes() {
	return array(
		AWOSOCIAL_VERIFY_FIXED    => array(
			'code'                 => AWOSOCIAL_VERIFY_FIXED,
			'badgeTr'              => 'Doğrulanmış Sabit Tarih',
			'badgeEn'              => 'Verified Fixed Date',
			'requiresConfirmation' => false,
			'badgeTone'            => 'emerald',
		),
		AWOSOCIAL_VERIFY_RULE     => array(
			'code'                 => AWOSOCIAL_VERIFY_RULE,
			'badgeTr'              => 'Kurallı Hesaplanan Tarih',
			'badgeEn'              => 'Rule-Computed Date',
			'requiresConfirmation' => false,
			'badgeTone'            => 'blue',
		),
		AWOSOCIAL_VERIFY_VARIABLE => array(
			'code'                 => AWOSOCIAL_VERIFY_VARIABLE,
			'badgeTr'              => 'Değişken Tarih — Resmi Gözlem / İlan Onayı Gerekir',
			'badgeEn'              => 'Variable Date — Official Sighting / Confirmation Required',
			'requiresConfirmation' => true,
			'badgeTone'            => 'amber',
		),
		AWOSOCIAL_VERIFY_CUSTOM   => array(
			'code'                 => AWOSOCIAL_VERIFY_CUSTOM,
			'badgeTr'              => 'Kuruma Özel — Kullanıcı Tarafından Tanımlandı',
			'badgeEn'              => 'Corporate Custom — Defined by User',
			'requiresConfirmation' => false,
			'badgeTone'            => 'purple',
		),
	);
}

/**
 * Return the 16-country ISO 3166-1 alpha-2 catalog with ISO 3166-2 subdivision
 * and official source coverage metadata (ADR-004 Section 4).
 *
 * Unitary countries without regional public holiday variation have hasSubdivisions = false.
 *
 * @return array
 */
function awosocial_get_countries_catalog() {
	return array(
		'TR' => array(
			'iso2'              => 'TR',
			'nameTr'            => 'Türkiye',
			'nameEn'            => 'Türkiye',
			'defaultLang'       => 'tr',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Alt Bölge Farkı Yok — 2429 Sayılı Kanun)',
			'subdivisions'      => array(),
			'localSource'       => '2429 Sayılı Ulusal Bayram ve Genel Tatiller Kanunu & Diyanet İşleri Başkanlığı',
			'externalProviders' => array(),
			'unsupportedScope'  => 'İl kurtuluş günleri ve yerel belediye etkinlikleri ulusal resmi tatil kapsamında değildir.',
		),
		'DE' => array(
			'iso2'              => 'DE',
			'nameTr'            => 'Almanya',
			'nameEn'            => 'Germany',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => true,
			'subdivisionNotice' => '16 Eyalet (Bundesländer — ISO 3166-2:DE; 5 Ana Eyalet + Federal Ortak)',
			'subdivisions'      => array(
				'ALL'   => 'Tüm Almanya (Federal Ortak)',
				'DE-BY' => 'Bavyera (Bayern — DE-BY)',
				'DE-BE' => 'Berlin (DE-BE)',
				'DE-NW' => 'Kuzey Ren-Vestfalya (NRW — DE-NW)',
				'DE-BW' => 'Baden-Württemberg (DE-BW)',
				'DE-HE' => 'Hessen (DE-HE)',
			),
			'localSource'       => 'Bundesministerium des Innern (BMI) & Landesfeiertagsgesetze',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Belediye/ilçe bazlı istisnalar (örn. Augsburg Friedensfest ve Katolik/Protestan belediye ayrımı) kapsam dışıdır; 5 ana eyalet + Federal ortak takvim modellenmiştir.',
		),
		'GB' => array(
			'iso2'              => 'GB',
			'nameTr'            => 'Birleşik Krallık',
			'nameEn'            => 'United Kingdom',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => true,
			'subdivisionNotice' => '4 Kurucu Ülke (UK Nations — ISO 3166-2:GB)',
			'subdivisions'      => array(
				'ALL'    => 'Birleşik Krallık Genel (UK-Wide)',
				'GB-ENG' => 'İngiltere (England — GB-ENG)',
				'GB-SCT' => 'İskoçya (Scotland — GB-SCT)',
				'GB-WLS' => 'Galler (Wales — GB-WLS)',
				'GB-NIR' => 'Kuzey İrlanda (Northern Ireland — GB-NIR)',
			),
			'localSource'       => 'UK GOV.UK Bank Holidays Official Registry',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Taç Toprakları (Jersey, Guernsey, Isle of Man) ve İskoçya yerel belediye (Local Autumn/Spring) tatilleri kapsam dışıdır.',
		),
		'US' => array(
			'iso2'              => 'US',
			'nameTr'            => 'Amerika Birleşik Devletleri',
			'nameEn'            => 'United States',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => true,
			'subdivisionNotice' => 'Federal + 3 Ana Eyalet Tatilleri (ISO 3166-2:US)',
			'subdivisions'      => array(
				'ALL'   => 'ABD Federal (US Federal)',
				'US-CA' => 'Kaliforniya (California — US-CA)',
				'US-NY' => 'New York (US-NY)',
				'US-TX' => 'Teksas (Texas — US-TX)',
			),
			'localSource'       => '5 U.S.C. 6103 Federal Holidays & State Government Calendars',
			'externalProviders' => array(),
			'unsupportedScope'  => '50 eyaletin tamamı yerine Federal tatiller ve 3 ana ticaret eyaleti (US-CA, US-NY, US-TX) modellenmiştir; ilçe (county) tatilleri kapsam dışıdır.',
		),
		'FR' => array(
			'iso2'              => 'FR',
			'nameTr'            => 'Fransa',
			'nameEn'            => 'France',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Code du travail Art. L3133-1)',
			'subdivisions'      => array(),
			'localSource'       => 'Service-Public.fr — Jours fériés en France (Code du travail Art. L3133-1)',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Alsace-Moselle (Bas-Rhin, Haut-Rhin, Moselle) yerel hukuk tatilleri ve Denizaşırı Bölgeler (DOM-TOM) kapsam dışıdır.',
		),
		'NL' => array(
			'iso2'              => 'NL',
			'nameTr'            => 'Hollanda',
			'nameEn'            => 'Netherlands',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Alt Bölge Farkı Yok — Rijksoverheid)',
			'subdivisions'      => array(),
			'localSource'       => 'Rijksoverheid.nl — Officiële feestdagen (Algemene termijnenwet)',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Karayip Hollandası (BES adaları) ve sektörel toplu iş sözleşmesi (CAO) izin günleri kapsam dışıdır.',
		),
		'IT' => array(
			'iso2'              => 'IT',
			'nameTr'            => 'İtalya',
			'nameEn'            => 'Italy',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Presidenza del Consiglio dei Ministri)',
			'subdivisions'      => array(),
			'localSource'       => 'Governo Italiano — Giorni festivi nazionali (Legge 260/1949)',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Şehir bazlı koruyucu aziz günleri (Santo Patrono — Roma 29 Haziran, Milano 7 Aralık vb.) kapsam dışıdır.',
		),
		'ES' => array(
			'iso2'              => 'ES',
			'nameTr'            => 'İspanya',
			'nameEn'            => 'Spain',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => true,
			'subdivisionNotice' => 'Ulusal + 3 Ana Özerk Topluluk (ISO 3166-2:ES)',
			'subdivisions'      => array(
				'ALL'   => 'İspanya Ulusal (Nacional)',
				'ES-MD' => 'Madrid (Comunidad de Madrid — ES-MD)',
				'ES-CT' => 'Katalonya (Catalunya — ES-CT)',
				'ES-AN' => 'Endülüs (Andalucía — ES-AN)',
			),
			'localSource'       => 'Boletín Oficial del Estado (BOE) Calendario Laboral',
			'externalProviders' => array(),
			'unsupportedScope'  => '17 özerk topluluktan 3 ana bölge (ES-MD, ES-CT, ES-AN) + Ulusal takvim modellenmiştir; belediye (Fiestas Locales) tatilleri kapsam dışıdır.',
		),
		'CH' => array(
			'iso2'              => 'CH',
			'nameTr'            => 'İsviçre',
			'nameEn'            => 'Switzerland',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => true,
			'subdivisionNotice' => 'Federal + 3 Ana Kanton (ISO 3166-2:CH)',
			'subdivisions'      => array(
				'ALL'   => 'İsviçre Federal (Bundesfeiertag)',
				'CH-ZH' => 'Zürih (Zürich — CH-ZH)',
				'CH-GE' => 'Cenevre (Genève — CH-GE)',
				'CH-BE' => 'Bern (CH-BE)',
			),
			'localSource'       => 'Schweizerische Bundeskanzlei Feiertagsliste',
			'externalProviders' => array(),
			'unsupportedScope'  => '26 kantondan 3 ana kanton (CH-ZH, CH-GE, CH-BE) + Federal takvim modellenmiştir; komün bazlı tatiller kapsam dışıdır.',
		),
		'AE' => array(
			'iso2'              => 'AE',
			'nameTr'            => 'Birleşik Arap Emirlikleri',
			'nameEn'            => 'United Arab Emirates',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (BAE Kabine Kararı — Yerel Paket)',
			'subdivisions'      => array(),
			'localSource'       => 'UAE Cabinet Official Public Holidays Resolution (Local Verified Pack)',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Hicri tatil tarihleri BAE Hilal Gözlem Komitesi resmi ilanına bağlıdır.',
		),
		'SA' => array(
			'iso2'              => 'SA',
			'nameTr'            => 'Suudi Arabistan',
			'nameEn'            => 'Saudi Arabia',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Ümmü\'l-Kura & Kraliyet Kararnamesi — Yerel Paket)',
			'subdivisions'      => array(),
			'localSource'       => 'Saudi Ministry of Human Resources & Umm al-Qura Calendar (Local Verified Pack)',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Ramazan ve Kurban Bayramı tatil süreleri Kraliyet/Bakanlık genelgesine göre değişebilir.',
		),
		'CN' => array(
			'iso2'              => 'CN',
			'nameTr'            => 'Çin',
			'nameEn'            => 'China',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Çin Devlet Konseyi Yıllık Tatil Kararnamesi)',
			'subdivisions'      => array(),
			'localSource'       => 'State Council of the PRC Holiday Circular',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Hong Kong (HK), Makao (MO) ve özerk bölge yerel tatilleri ile hafta sonu telafi çalışma günleri (Tiaoxiu) kapsam dışıdır.',
		),
		'JP' => array(
			'iso2'              => 'JP',
			'nameTr'            => 'Japonya',
			'nameEn'            => 'Japan',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Kokumin no Shukujitsu — Japonya Kabine Ofisi)',
			'subdivisions'      => array(),
			'localSource'       => 'Cabinet Office of Japan (Naikakufu) National Holidays Act (Act No. 178 of 1948)',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Şirket bazlı Obon ve Yılbaşı (Nenmatsu Nenshi) idari izin günleri resmi yasal tatil kapsamında değildir.',
		),
		'KR' => array(
			'iso2'              => 'KR',
			'nameTr'            => 'Güney Kore',
			'nameEn'            => 'South Korea',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (Kore Kamu Tatilleri Yasası)',
			'subdivisions'      => array(),
			'localSource'       => 'Ministry of Personnel Management (MPM) Korea — Act on Public Holidays',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Hükümet tarafından geçici ilan edilen ikame tatiller (Substitute Holidays) manuel tarih onayı gerektirir.',
		),
		'RU' => array(
			'iso2'              => 'RU',
			'nameTr'            => 'Rusya',
			'nameEn'            => 'Russia',
			'defaultLang'       => 'en',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (RF İş Kanunu Madde 112)',
			'subdivisions'      => array(),
			'localSource'       => 'Labor Code of the Russian Federation Art. 112',
			'externalProviders' => array(),
			'unsupportedScope'  => 'Federal cumhuriyetlerin (Tataristan, Başkurdistan vb.) bölgesel tatilleri ve yıllık köprü tatil kararnameleri kapsam dışıdır.',
		),
		'AZ' => array(
			'iso2'              => 'AZ',
			'nameTr'            => 'Azerbaycan',
			'nameEn'            => 'Azerbaijan',
			'defaultLang'       => 'tr',
			'hasSubdivisions'   => false,
			'subdivisionNotice' => 'Ulusal Kapsam (AZ Bakanlar Kurulu Kararı — Yerel Paket)',
			'subdivisions'      => array(),
			'localSource'       => 'Azərbaycan Respublikası Əmək Məcəlləsi Maddə 105 & Nazirlər Kabineti (Local Verified Pack)',
			'externalProviders' => array(),
			'unsupportedScope'  => 'İş günü değişimleri Bakanlar Kurulu yıllık kararına bağlıdır.',
		),
	);
}

/**
 * Return the built-in Layer-1 Offline Canonical Occasions Catalog with full ADR-004 metadata.
 *
 * Every occasion includes:
 * - countries: ISO 3166-1 alpha-2 array (or 'GLOBAL')
 * - subdivisions: ISO 3166-2 array ('ALL' if nationwide)
 * - category: 'national' | 'religious' | 'cultural' | 'sectoral' | 'corporate_custom'
 * - verificationClass: VERIFIED_FIXED | VERIFIED_RULE | VARIABLE_REQUIRES_CONFIRMATION | USER_CUSTOM_UNVERIFIED
 * - requiresUserConfirmation: bool
 * - source: authoritative statutory or astronomical source
 * - lastVerified: ISO date string
 * - uncertaintyNoteTr / uncertaintyNoteEn: explicit explanation for variable/regional dates
 *
 * @return array
 */
function awosocial_get_occasions_catalog() {
	return array(
		'10_kasim'         => array(
			'id'                       => '10_kasim',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'T.C. Resmi Anma Günü (10 Kasım)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '11-10',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'29_ekim'          => array(
			'id'                       => '29_ekim',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '2429 Sayılı Kanun Madde 1 (Cumhuriyet Bayramı)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '10-29',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'30_agustos'       => array(
			'id'                       => '30_agustos',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '2429 Sayılı Kanun Madde 2/A (Zafer Bayramı)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '08-30',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'19_mayis'         => array(
			'id'                       => '19_mayis',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '2429 Sayılı Kanun Madde 2/A (19 Mayıs)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '05-19',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'23_nisan'         => array(
			'id'                       => '23_nisan',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '2429 Sayılı Kanun Madde 2/A (23 Nisan)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '04-23',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'15_temmuz'        => array(
			'id'                       => '15_temmuz',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '6752 Sayılı Kanun / 2429 Sayılı Kanun (15 Temmuz)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '07-15',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'18_mart'          => array(
			'id'                       => '18_mart',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '4768 Sayılı Kanun (18 Mart Şehitler Günü)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '03-18',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'ramazan_bayrami'  => array(
			'id'                       => 'ramazan_bayrami',
			'countries'                => array( 'TR', 'AE', 'SA', 'AZ' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'religious',
			'verificationClass'        => AWOSOCIAL_VERIFY_VARIABLE,
			'requiresUserConfirmation' => true,
			'source'                   => 'Hicri 1 Şevval — Diyanet İşleri / Ümmü\'l-Kura / Hilal Gözlemi',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '03-20',
			'uncertaintyNoteTr'        => 'Hicri takvimde Ramazan Bayramı (Eid al-Fitr) her yıl miladi takvimde ~11 gün geri gelir ve Türkiye (hesaplama) ile BAE/Suudi Arabistan (hilal gözlemi) arasında ±1 gün fark oluşabilir. Paylaşım öncesi hedef ülke resmi tarihini onaylayın.',
			'uncertaintyNoteEn'        => 'Eid al-Fitr shifts ~11 days earlier each Gregorian year and may vary by ±1 day between astronomical calculation (TR) and local moon sighting (AE/SA). Please confirm the target country date before publishing.',
		),
		'kurban_bayrami'   => array(
			'id'                       => 'kurban_bayrami',
			'countries'                => array( 'TR', 'AE', 'SA', 'AZ' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'religious',
			'verificationClass'        => AWOSOCIAL_VERIFY_VARIABLE,
			'requiresUserConfirmation' => true,
			'source'                   => 'Hicri 10 Zilhicce — Diyanet İşleri / Ümmü\'l-Kura / Hilal Gözlemi',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '05-27',
			'uncertaintyNoteTr'        => 'Kurban Bayramı (Eid al-Adha) Hicri 10 Zilhicce günüdür; miladi karşılığı her yıl değişir ve yerel Zilhicce hilal gözlemine göre ülkeler arasında ±1 gün farklılık gösterebilir.',
			'uncertaintyNoteEn'        => 'Eid al-Adha falls on 10 Dhu al-Hijjah; its Gregorian date shifts annually and may vary by ±1 day depending on official sighting.',
		),
		'kandil_ozel'      => array(
			'id'                       => 'kandil_ozel',
			'countries'                => array( 'TR', 'AZ' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'religious',
			'verificationClass'        => AWOSOCIAL_VERIFY_VARIABLE,
			'requiresUserConfirmation' => true,
			'source'                   => 'Diyanet İşleri Başkanlığı Dini Günler Listesi (Hicri Takvim)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '02-15',
			'uncertaintyNoteTr'        => 'Mevlid, Regaip, Miraç, Berat ve Kadir Gecesi tarihleri Hicri takvime göre her yıl değişir. Lütfen ilgili kandil adını ve miladi tarihi kontrol ederek onaylayın.',
			'uncertaintyNoteEn'        => 'Islamic holy nights shift every year according to the Hijri calendar. Verify the specific night and Gregorian date before publishing.',
		),
		'cuma_mesaji'      => array(
			'id'                       => 'cuma_mesaji',
			'countries'                => array( 'TR', 'AE', 'SA', 'AZ' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'religious',
			'verificationClass'        => AWOSOCIAL_VERIFY_RULE,
			'requiresUserConfirmation' => false,
			'source'                   => 'Haftalık Cuma Günü (Weekly Friday Rule)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '01-02',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'yeni_yil'         => array(
			'id'                       => 'yeni_yil',
			'countries'                => array( 'TR', 'DE', 'GB', 'US', 'FR', 'NL', 'IT', 'ES', 'CH', 'AE', 'SA', 'CN', 'JP', 'KR', 'RU', 'AZ' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'cultural',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Miladi Yılbaşı (1 Ocak — ISO 8601)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '01-01',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'1_mayis'          => array(
			'id'                       => '1_mayis',
			'countries'                => array( 'TR', 'DE', 'FR', 'IT', 'ES', 'CN', 'RU' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'sectoral',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Uluslararası Emek ve Dayanışma Günü (1 Mayıs)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '05-01',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'8_mart'           => array(
			'id'                       => '8_mart',
			'countries'                => array( 'TR', 'DE', 'GB', 'US', 'FR', 'NL', 'IT', 'ES', 'CH', 'RU', 'AZ' ),
			'subdivisions'             => array( 'ALL', 'DE-BE' ),
			'category'                 => 'cultural',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Birleşmiş Milletler 8 Mart Dünya Kadınlar Günü (Berlin DE-BE Resmi Tatil)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '03-08',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'24_kasim'         => array(
			'id'                       => '24_kasim',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'sectoral',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '2566 Sayılı Kanun (24 Kasım Öğretmenler Günü)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '11-24',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'14_mart'          => array(
			'id'                       => '14_mart',
			'countries'                => array( 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'sectoral',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'T.C. Sağlık Bakanlığı 14 Mart Tıp Bayramı',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '03-14',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'anneler_gunu'     => array(
			'id'                       => 'anneler_gunu',
			'countries'                => array( 'TR', 'DE', 'US', 'NL', 'IT', 'CH', 'JP' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'cultural',
			'verificationClass'        => AWOSOCIAL_VERIFY_RULE,
			'requiresUserConfirmation' => false,
			'source'                   => 'Mayıs Ayının 2. Pazar Günü (TR/DE/US/NL/IT/CH/JP Kuralı)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '05-10',
			'uncertaintyNoteTr'        => 'Not: TR, DE, ABD ve çoğu ülkede Mayıs\'ın 2. Pazarı kutlanır; Birleşik Krallık\'ta (Mothering Sunday) ve İspanya\'da (Mayıs\'ın 1. Pazarı) farklı tarihtedir.',
			'uncertaintyNoteEn'        => 'Note: Celebrated on the 2nd Sunday of May in TR/DE/US; falls on the 1st Sunday of May in Spain and Mothering Sunday in the UK.',
		),
		'babalar_gunu'     => array(
			'id'                       => 'babalar_gunu',
			'countries'                => array( 'TR', 'GB', 'US', 'FR', 'NL', 'JP' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'cultural',
			'verificationClass'        => AWOSOCIAL_VERIFY_RULE,
			'requiresUserConfirmation' => false,
			'source'                   => 'Haziran Ayının 3. Pazar Günü (TR/GB/US/FR/NL/JP Kuralı)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '06-21',
			'uncertaintyNoteTr'        => 'Not: TR, İngiltere, ABD ve Fransa\'da Haziran\'ın 3. Pazarı kutlanır; Almanya\'da Christi Himmelfahrt gününde, İtalya ve İspanya\'da 19 Mart\'ta kutlanır.',
			'uncertaintyNoteEn'        => 'Note: Celebrated on the 3rd Sunday of June in TR/UK/US/FR; celebrated on Ascension Day in Germany and March 19 in Italy/Spain.',
		),
		// Regional & International Global Calendar Occasions (ADR-004):
		'de_einheit'       => array(
			'id'                       => 'de_einheit',
			'countries'                => array( 'DE' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Einigungsvertrag Art. 2 (Tag der Deutschen Einheit — 3 Ekim)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '10-03',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'de_by_fronleichnam' => array(
			'id'                       => 'de_by_fronleichnam',
			'countries'                => array( 'DE' ),
			'subdivisions'             => array( 'DE-BY', 'DE-NW', 'DE-BW', 'DE-HE' ),
			'category'                 => 'religious',
			'verificationClass'        => AWOSOCIAL_VERIFY_RULE,
			'requiresUserConfirmation' => false,
			'source'                   => 'Bayerisches Feiertagsgesetz Art. 1 (Paskalya + 60 Gün — Eyalet Tatili)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '06-04',
			'uncertaintyNoteTr'        => 'Bölgesel Tatil (ISO 3166-2): Yalnızca Bavyera (DE-BY), NRW (DE-NW), Baden-Württemberg (DE-BW) ve Hessen (DE-HE) eyaletlerinde resmi tatildir; Berlin (DE-BE) kapsam dışıdır.',
			'uncertaintyNoteEn'        => 'Regional Holiday (ISO 3166-2): Public holiday only in Bavaria (DE-BY), NRW (DE-NW), BW (DE-BW), and Hesse (DE-HE); not observed in Berlin (DE-BE).',
		),
		'gb_sct_st_andrews' => array(
			'id'                       => 'gb_sct_st_andrews',
			'countries'                => array( 'GB' ),
			'subdivisions'             => array( 'GB-SCT' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'St Andrew\'s Day Bank Holiday (Scotland) Act 2007 (30 Kasım)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '11-30',
			'uncertaintyNoteTr'        => 'Bölgesel Tatil: Yalnızca İskoçya (GB-SCT) içinde resmi banka tatilidir.',
			'uncertaintyNoteEn'        => 'Regional Bank Holiday: Observed officially in Scotland (GB-SCT).',
		),
		'us_independence'  => array(
			'id'                       => 'us_independence',
			'countries'                => array( 'US' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => '5 U.S.C. 6103 (US Independence Day — July 4)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '07-04',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'us_thanksgiving'  => array(
			'id'                       => 'us_thanksgiving',
			'countries'                => array( 'US' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'cultural',
			'verificationClass'        => AWOSOCIAL_VERIFY_RULE,
			'requiresUserConfirmation' => false,
			'source'                   => '5 U.S.C. 6103 (Kasım Ayının 4. Perşembe Günü)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '11-26',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'es_ct_diada'      => array(
			'id'                       => 'es_ct_diada',
			'countries'                => array( 'ES' ),
			'subdivisions'             => array( 'ES-CT' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Llei 1/1980 Parlament de Catalunya (Diada Nacional — 11 Eylül)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '09-11',
			'uncertaintyNoteTr'        => 'Bölgesel Tatil: Yalnızca Katalonya (ES-CT) özerk bölgesinde resmi tatildir.',
			'uncertaintyNoteEn'        => 'Regional Holiday: Official holiday in Catalonia (ES-CT).',
		),
		'ae_national_day'  => array(
			'id'                       => 'ae_national_day',
			'countries'                => array( 'AE' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'UAE Cabinet Resolution (Eid Al Etihad / UAE National Day — 2 Aralık)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '12-02',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'sa_national_day'  => array(
			'id'                       => 'sa_national_day',
			'countries'                => array( 'SA' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Saudi Royal Decree (Al-Yawm Al-Watani — 23 Eylül)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '09-23',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'az_zefer_gunu'    => array(
			'id'                       => 'az_zefer_gunu',
			'countries'                => array( 'AZ', 'TR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Azərbaycan Respublikası Prezidentinin Sərəncamı (Zəfər Günü — 8 Kasım)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '11-08',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'cn_spring_festival' => array(
			'id'                       => 'cn_spring_festival',
			'countries'                => array( 'CN', 'KR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'cultural',
			'verificationClass'        => AWOSOCIAL_VERIFY_VARIABLE,
			'requiresUserConfirmation' => true,
			'source'                   => 'Çin Ay-Güneş Takvimi (Chunjie / Seollal) & Çin Devlet Konseyi Kararnamesi',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '02-17',
			'uncertaintyNoteTr'        => 'Ay-Güneş takvimine göre Bahar Festivali (Çin Yeni Yılı) her yıl 21 Ocak – 20 Şubat arasında değişir ve resmi tatil süresi Devlet Konseyi kararnamesiyle ilan edilir.',
			'uncertaintyNoteEn'        => 'Lunar New Year (Spring Festival) moves annually between Jan 21 and Feb 20; confirm the official State Council holiday dates before publishing.',
		),
		'fr_bastille'        => array(
			'id'                       => 'fr_bastille',
			'countries'                => array( 'FR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Code du travail Art. L3133-1 (14 Juillet — Fête Nationale)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '07-14',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'nl_koningsdag'      => array(
			'id'                       => 'nl_koningsdag',
			'countries'                => array( 'NL' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_RULE,
			'requiresUserConfirmation' => false,
			'source'                   => 'Koninklijk Besluit / Algemene termijnenwet (27 Nisan; Pazar ise 26 Nisan)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '04-27',
			'uncertaintyNoteTr'        => 'Hollanda Kral Günü (Koningsdag) 27 Nisan\'dadır; 27 Nisan Pazar gününe denk gelirse 26 Nisan Cumartesi kutlanır.',
			'uncertaintyNoteEn'        => 'Koningsdag is observed on April 27, or April 26 if April 27 falls on a Sunday.',
		),
		'it_repubblica'      => array(
			'id'                       => 'it_repubblica',
			'countries'                => array( 'IT' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Legge 260/1949 & Legge 336/2000 (2 Giugno — Festa della Repubblica)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '06-02',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'ch_bundesfeiertag'  => array(
			'id'                       => 'ch_bundesfeiertag',
			'countries'                => array( 'CH' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Bundesverfassung der Schweizerischen Eidgenossenschaft Art. 110 Abs. 3 (1 Ağustos)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '08-01',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'jp_foundation'      => array(
			'id'                       => 'jp_foundation',
			'countries'                => array( 'JP' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Cabinet Office of Japan — Act on National Holidays (Kenkoku Kinen no Hi — 11 Şubat)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '02-11',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'kr_hangul'          => array(
			'id'                       => 'kr_hangul',
			'countries'                => array( 'KR' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Ministry of Personnel Management Korea (Hangul Day — 9 Ekim)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '10-09',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
		'ru_russia_day'      => array(
			'id'                       => 'ru_russia_day',
			'countries'                => array( 'RU' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'national',
			'verificationClass'        => AWOSOCIAL_VERIFY_FIXED,
			'requiresUserConfirmation' => false,
			'source'                   => 'Labor Code of the Russian Federation Art. 112 (Den Rossii — 12 Haziran)',
			'lastVerified'             => '2026-01-15',
			'dateSortable'             => '06-12',
			'uncertaintyNoteTr'        => '',
			'uncertaintyNoteEn'        => '',
		),
	);
}

/**
 * Resolve the effective calendar metadata and occasion rules for the current workspace and capability state.
 *
 * Strictly preserves all verificationClass and uncertainty warnings across all calendar entries.
 *
 * @param array $workspace    Sanitized workspace array.
 * @param array $capabilities Local capabilities from awosocial_get_capabilities().
 * @return array
 */
function awosocial_resolve_calendar_state( $workspace, $capabilities ) {
	$countries      = awosocial_get_countries_catalog();
	$occasions      = awosocial_get_occasions_catalog();
	$verify_classes = awosocial_get_verification_classes();
	$allow_subdiv   = ! empty( $capabilities['subdivision_holidays'] );
	$max_custom     = isset( $capabilities['max_custom_occasions'] ) ? (int) $capabilities['max_custom_occasions'] : 200;
	$max_trade      = isset( $capabilities['max_active_trade_countries'] ) ? (int) $capabilities['max_active_trade_countries'] : 50;

	$active_country = isset( $workspace['activeCountry'] ) && isset( $countries[ $workspace['activeCountry'] ] )
		? $workspace['activeCountry']
		: 'TR';

	$country_meta = $countries[ $active_country ];

	// Subdivision resolution when country supports regional calendars.
	$active_subdiv = 'ALL';
	if ( ! empty( $country_meta['hasSubdivisions'] ) && $allow_subdiv ) {
		$req_sub = isset( $workspace['activeSubdivision'] ) ? (string) $workspace['activeSubdivision'] : 'ALL';
		if ( isset( $country_meta['subdivisions'][ $req_sub ] ) ) {
			$active_subdiv = $req_sub;
		}
	}

	// Stored and active trade countries.
	$stored_trade = isset( $workspace['tradeCountries'] ) && is_array( $workspace['tradeCountries'] )
		? array_values( array_intersect( $workspace['tradeCountries'], array_keys( $countries ) ) )
		: array( $active_country );
	if ( empty( $stored_trade ) ) {
		$stored_trade = array( $active_country );
	}
	$active_trade = array_slice( $stored_trade, 0, $max_trade );

	// Custom corporate occasions.
	$stored_custom = isset( $workspace['customOccasions'] ) && is_array( $workspace['customOccasions'] )
		? $workspace['customOccasions']
		: array();
	$active_custom = array_slice( $stored_custom, 0, $max_custom );

	foreach ( $active_custom as $custom_item ) {
		if ( empty( $custom_item['id'] ) ) {
			continue;
		}
		$cid               = $custom_item['id'];
		$occasions[ $cid ] = array(
			'id'                       => $cid,
			'countries'                => array( $active_country, 'GLOBAL' ),
			'subdivisions'             => array( 'ALL' ),
			'category'                 => 'corporate_custom',
			'verificationClass'        => AWOSOCIAL_VERIFY_CUSTOM,
			'requiresUserConfirmation' => false,
			'source'                   => 'Kullanıcı / Şirket Özel Tanımı (Kurumsal Takvim)',
			'lastVerified'             => isset( $custom_item['updatedAt'] ) ? (string) $custom_item['updatedAt'] : '2026-01-15',
			'dateSortable'             => isset( $custom_item['dateLabel'] ) ? (string) $custom_item['dateLabel'] : '01-01',
			'uncertaintyNoteTr'        => 'Bu özel gün kurumunuz tarafından tanımlanmıştır; resmi tatil takvimlerinden bağımsızdır.',
			'uncertaintyNoteEn'        => 'This custom occasion is defined by your organization and is independent of statutory holiday calendars.',
			'customMeta'               => $custom_item,
		);
	}

	return array(
		'activeCountry'        => $active_country,
		'activeSubdivision'    => $active_subdiv,
		'countryMeta'          => $country_meta,
		'storedTradeCountries' => $stored_trade,
		'activeTradeCountries' => $active_trade,
		'storedCustomCount'    => count( $stored_custom ),
		'activeCustomCount'    => count( $active_custom ),
		'countriesCatalog'     => $countries,
		'languagesCatalog'     => awosocial_get_languages_catalog(),
		'verificationClasses'  => $verify_classes,
		'occasionsCatalog'     => $occasions,
	);
}

/*
 * Canonical awosocial_get_languages_catalog() is defined in includes/awosocial-capabilities.php
 * (loaded before this file by awosocial.php).
 */

