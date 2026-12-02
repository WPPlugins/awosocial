<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<div id="awosocial-root" data-theme="auto">
	<header class="aso-header">
		<div>
			<div class="aso-brand-row">
				<h1>Awo<span>Social</span></h1>
				<span class="aso-plan-badge" id="aso-plan-badge">STUDIO 2.2.0</span>
				<span class="aso-upcoming-pill" id="aso-upcoming-pill">🔔 Yaklaşan: 10 Kasım Atatürk'ü Anma Günü</span>
			</div>
			<p class="aso-subtitle" id="aso-subtitle">Ulusal &amp; Uluslararası Özel Günler İçin Kurumsal Sosyal Medya Post (1080×1080), Story (1080×1920) ve Kutlama Maili (600px) Stüdyosu</p>
		</div>
		<div class="aso-header-actions">
			<button type="button" id="aso-sync-awosign" class="aso-btn secondary" title="AwoSign eklentisindeki şirket adı, logo ve renkleri güvenli şekilde çeker">
				🔄 AwoSign'dan Kimliği Çek
			</button>
			<button type="button" id="aso-export-json" class="aso-btn secondary" title="Çalışma alanı ayarlarınızı JSON yedeği olarak indirin">
				📦 Yedek İndir (.JSON)
			</button>
			<button type="button" id="aso-import-json" class="aso-btn secondary" title="Önceden indirdiğiniz JSON yedeğini geri yükleyin">
				📂 Yedek Yükle
			</button>
			<input type="file" id="aso-import-file" accept="application/json,.json" class="hidden" aria-hidden="true">
			<button type="button" id="aso-restore-backup" class="aso-btn secondary" title="WordPress veritabanındaki önceki otomatik yedeğe geri dönün">
				⏪ Önceki Kayda Dön
			</button>
			<select id="aso-lang-select" aria-label="Arayüz ve İçerik Dili">
				<option value="tr">🇹🇷 Türkçe (TR)</option>
				<option value="en">🇬🇧 English (EN)</option>
				<option value="de">🇩🇪 Deutsch (DE)</option>
				<option value="es">🇪🇸 Español (ES)</option>
				<option value="fr">🇫🇷 Français (FR)</option>
				<option value="ru">🇷🇺 Русский (RU)</option>
				<option value="ar">🇸🇦 العربية (AR · RTL)</option>
				<option value="zh">🇨🇳 中文 (ZH · CJK)</option>
				<option value="ja">🇯🇵 日本語 (JA · CJK)</option>
				<option value="ko">🇰🇷 한국어 (KO · CJK)</option>
			</select>
			<select id="aso-secondary-lang-select" aria-label="İkinci Dil / Çift Dilli Çıktı" title="Çift Dilli (Bilingual) Post, Story, E-Posta ve Banner Çıktısı">
				<option value="">🌐 Tek Dilli (Varsayılan)</option>
				<option value="en">➕ İkinci Dil: 🇬🇧 English (EN)</option>
				<option value="tr">➕ İkinci Dil: 🇹🇷 Türkçe (TR)</option>
				<option value="de">➕ İkinci Dil: 🇩🇪 Deutsch (DE)</option>
				<option value="es">➕ İkinci Dil: 🇪🇸 Español (ES)</option>
				<option value="fr">➕ İkinci Dil: 🇫🇷 Français (FR)</option>
				<option value="ru">➕ İkinci Dil: 🇷🇺 Русский (RU)</option>
				<option value="ar">➕ İkinci Dil: 🇸🇦 العربية (AR)</option>
				<option value="zh">➕ İkinci Dil: 🇨🇳 中文 (ZH)</option>
				<option value="ja">➕ İkinci Dil: 🇯🇵 日本語 (JA)</option>
				<option value="ko">➕ İkinci Dil: 🇰🇷 한국어 (KO)</option>
			</select>
			<select id="aso-theme" aria-label="Görünüm Teması">
				<option value="auto">◐ Otomatik</option>
				<option value="dark">☾ Gece (Koyu)</option>
				<option value="light">☀ Gündüz (Açık)</option>
			</select>
			<button type="button" id="aso-save-wp" class="aso-btn primary">💾 Kaydet</button>
		</div>
	</header>

	<main class="aso-main">
		<!-- LEFT PANEL: OCCASION, COPY & BRAND EDITOR -->
		<section class="aso-panel aso-editor" aria-label="Özel Gün ve Marka Düzenleyici">
			<div class="aso-section-box">
				<div class="aso-section-head">
					<h2>📅 1. Özel Gün / Kutlama Şablonu Seçin</h2>
					<span class="aso-count-pill" id="aso-occasion-count">16 Özel Gün</span>
				</div>

				<!-- GLOBAL HOLIDAY & CULTURAL CALENDAR ENGINE (ADR-004) -->
				<div class="aso-two" style="margin-bottom:8px">
					<div>
						<label for="aso-country-select">🌍 Hedef Ülke Takvimi (ISO 3166-1)</label>
						<select id="aso-country-select" aria-label="Hedef ülke takvimi seçimi">
							<option value="TR">🇹🇷 Türkiye (TR)</option>
							<option value="DE">🇩🇪 Almanya (DE)</option>
							<option value="GB">🇬🇧 Birleşik Krallık (GB)</option>
							<option value="US">🇺🇸 ABD (US)</option>
							<option value="FR">🇫🇷 Fransa (FR)</option>
							<option value="NL">🇳🇱 Hollanda (NL)</option>
							<option value="IT">🇮🇹 İtalya (IT)</option>
							<option value="ES">🇪🇸 İspanya (ES)</option>
							<option value="CH">🇨🇭 İsviçre (CH)</option>
							<option value="AE">🇦🇪 BAE (AE)</option>
							<option value="SA">🇸🇦 Suudi Arabistan (SA)</option>
							<option value="CN">🇨🇳 Çin (CN)</option>
							<option value="JP">🇯🇵 Japonya (JP)</option>
							<option value="KR">🇰🇷 Güney Kore (KR)</option>
							<option value="RU">🇷🇺 Rusya (RU)</option>
							<option value="AZ">🇦🇿 Azerbaycan (AZ)</option>
						</select>
					</div>
					<div>
						<label for="aso-subdivision-select">🏛️ Eyalet / Bölge Kapsamı (ISO 3166-2)</label>
						<select id="aso-subdivision-select" aria-label="Eyalet veya bölge kapsamı">
							<option value="ALL">Ulusal Kapsam (Alt Bölge Farkı Yok)</option>
						</select>
					</div>
				</div>
				<div class="aso-date-meta-row" style="margin-bottom:8px">
					<span class="aso-meta-pill" id="aso-subdivision-scope-badge">Ulusal Kapsam (Alt Bölge Farkı Yok — 2429 Sayılı Kanun)</span>
					<span class="aso-meta-pill" id="aso-provider-scope-badge">Veri Sağlayıcı: Yerleşik Doğrulanmış Takvim Paketi (%100 Yerel)</span>
					<span class="aso-meta-pill" id="aso-unsupported-scope-badge">Kapsam Notu: İl kurtuluş günleri ve yerel belediye etkinlikleri ulusal resmi tatil kapsamında değildir.</span>
				</div>

				<div class="aso-cat-tabs" id="aso-cat-tabs" role="tablist" aria-label="Özel gün kategorileri">
					<button type="button" role="tab" aria-selected="true" tabindex="0" class="active" data-cat="all">Tümü (16)</button>
					<button type="button" role="tab" aria-selected="false" tabindex="-1" data-cat="national">🇹🇷 Ulusal &amp; Resmi</button>
					<button type="button" role="tab" aria-selected="false" tabindex="-1" data-cat="religious">🌙 Bayram &amp; Dini</button>
					<button type="button" role="tab" aria-selected="false" tabindex="-1" data-cat="global">🌍 Global &amp; Kampanya</button>
				</div>
				<select id="aso-occasion-select" aria-label="Özel gün seçimi"></select>
				<div class="aso-occasion-grid" id="aso-occasion-grid" role="region" aria-label="Özel gün şablon listesi"></div>

				<!-- DATE METADATA, 4 VERIFICATION CLASSES, UNCERTAINTY & USER OVERRIDE BOX (ADR-004) -->
				<div class="aso-date-meta-box" id="aso-date-meta-box">
					<div class="aso-date-meta-row">
						<span class="aso-meta-pill" id="aso-meta-country">Ülke/Kapsam: TR</span>
						<span class="aso-meta-pill" id="aso-meta-confidence" data-verify-class="VERIFIED_FIXED">VERIFIED_FIXED · Doğrulanmış Sabit Tarih</span>
						<span class="aso-meta-pill" id="aso-meta-source">Kaynak: Yerleşik Takvim (Doğrulandı: 2026-01-15)</span>
					</div>
					<div class="aso-date-warning hidden" id="aso-date-warning" role="alert"></div>
					<div class="aso-inline-row hidden" id="aso-variable-confirm-row" style="margin-top:6px;padding:6px 10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35)">
						<label class="aso-approval-toggle" for="aso-confirm-variable-date" style="margin:0;font-size:12px">
							<input type="checkbox" id="aso-confirm-variable-date">
							<span>🌙 Hicri / Ay Takvimi değişken tarihini hedef ülke resmi ilanına göre kontrol ettim ve onaylıyorum</span>
						</label>
					</div>
					<div class="aso-two" style="margin-top:6px">
						<div>
							<label for="aso-date-override">Kullanıcı Tarih Düzeltmesi (İsteğe Bağlı)</label>
							<input id="aso-date-override" placeholder="Örn: 20 Mart 2026 Cuma">
						</div>
						<div style="display:flex;align-items:flex-end">
							<button type="button" id="aso-clear-date-override" class="aso-btn secondary" style="width:100%;justify-content:center">↺ Varsayılan Tarihe Dön</button>
						</div>
					</div>
				</div>

				<!-- CORPORATE CUSTOM OCCASION CREATOR (USER_CUSTOM_UNVERIFIED) -->
				<div class="aso-date-meta-box" id="aso-custom-occ-box" style="margin-top:8px">
					<div class="aso-section-head" style="margin-bottom:4px">
						<strong style="font-size:12px">🏢 Kuruma Özel Gün Ekle (USER_CUSTOM_UNVERIFIED)</strong>
						<span class="aso-meta-pill" id="aso-custom-occ-quota">0 / 200 Özel Gün</span>
					</div>
					<div class="aso-two">
						<div>
							<input id="aso-custom-occ-title" placeholder="Örn: Kuruluş Yıl Dönümü / Bayi Zirvesi" aria-label="Kuruma özel gün başlığı">
						</div>
						<div class="aso-inline-row" style="margin-top:0">
							<input id="aso-custom-occ-date" placeholder="Örn: 15 Ekim 2026" aria-label="Kuruma özel gün tarihi" style="flex:1">
							<button type="button" id="aso-add-custom-occ" class="aso-btn secondary" style="white-space:nowrap">＋ Ekle</button>
						</div>
					</div>
				</div>
			</div>

			<div class="aso-section-box">
				<h2>🎨 2. Görsel Kompozisyon &amp; Arka Plan</h2>
				<div class="aso-two">
					<div>
						<label for="aso-layout-style">Çerçeve / Sahne Düzeni</label>
						<select id="aso-layout-style">
							<option value="prestige">✨ Prestij Sahne (Vektörel Motif + Alt Kurumsal Bant)</option>
							<option value="frame">🖼️ Lüks Çerçeve (Altın/Vurgu İç Çerçeveli)</option>
							<option value="minimal">📐 Modern Minimal (Sol Hizalı Kurumsal Kart)</option>
						</select>
					</div>
					<div>
						<label for="aso-color-mode">Renk Paleti Kaynağı</label>
						<select id="aso-color-mode">
							<option value="occasion">🎯 Özel Günün Kendi Atmosfer Rengi (Önerilen)</option>
							<option value="brand">🏢 Şirketimin Kurumsal Renkleri (Ana + Vurgu)</option>
						</select>
					</div>
				</div>
				<label for="aso-bg-file">Özel Arka Plan Fotoğrafı (İsteğe Bağlı — Boşsa Özel Gün Vektör Sanatı Kullanılır)</label>
				<div class="aso-inline-row">
					<button type="button" id="aso-wp-media-bg" class="aso-btn secondary">🖼️ Medya Kütüphanesinden Seç</button>
					<input id="aso-bg-file" type="file" accept="image/png,image/jpeg,image/webp">
					<button type="button" id="aso-clear-bg" class="aso-btn secondary">✕ Kaldır</button>
				</div>
			</div>

			<div class="aso-section-box">
				<div class="aso-section-head">
					<h2>✍️ 3. Görsel Metni &amp; Sektörel Slogan Üretici</h2>
					<button type="button" id="aso-ai-generate-btn" class="aso-btn gold" style="padding:6px 11px;font-size:12px">
						✨ Sektöre Özel Metin Üret
					</button>
				</div>
				<div class="aso-two">
					<div>
						<label for="aso-badge-text">Üst Tarih / Rozet Metni</label>
						<input id="aso-badge-text" placeholder="10 KASIM · 1881 - 193∞">
					</div>
					<div>
						<label for="aso-sector">Şirket Sektörü (Metin Tonu İçin)</label>
						<input id="aso-sector" value="Mühendislik, Üretim &amp; Teknoloji" placeholder="Örn: İnşaat, Sağlık, Lojistik">
					</div>
				</div>
				<label for="aso-headline">Görsel Ana Başlığı</label>
				<input id="aso-headline" placeholder="Saygı, Minnet ve Özlemle Anıyoruz">
				<label for="aso-subline">Görsel Alt Kutlama / Anma Mesajı</label>
				<textarea id="aso-subline" rows="3"></textarea>
				<label for="aso-caption">📋 Sosyal Medya Paylaşım Metni (Instagram / LinkedIn Caption &amp; Hashtag)</label>
				<textarea id="aso-caption" rows="3"></textarea>
				<div class="aso-inline-row" style="margin-top:8px">
					<button type="button" id="aso-copy-caption" class="aso-btn secondary">📋 Paylaşım Metnini &amp; Hashtag'leri Kopyala</button>
					<button type="button" id="aso-reset-occasion-text" class="aso-btn secondary">↺ Varsayılan Metne Dön</button>
				</div>
			</div>

			<div class="aso-section-box">
				<h2>🏢 4. Şirket Kimliği &amp; Alt İletişim Şeridi</h2>
				<label for="aso-logo-file">Şirket Logosu (PNG / JPEG / WebP — Şeffaf PNG Önerilir)</label>
				<div class="aso-inline-row">
					<button type="button" id="aso-wp-media-logo" class="aso-btn secondary">🖼️ Medya Kütüphanesinden Seç</button>
					<input id="aso-logo-file" type="file" accept="image/png,image/jpeg,image/webp">
					<button type="button" id="aso-generate-emblem" class="aso-btn secondary">⚡ Otomatik Amblem</button>
				</div>
				<div class="aso-two">
					<div>
						<label for="aso-company">Şirket / Marka Adı</label>
						<input id="aso-company" value="Örnek Teknoloji &amp; Mühendislik A.Ş.">
					</div>
					<div>
						<label for="aso-handle">Sosyal Medya Kullanıcı Adı</label>
						<input id="aso-handle" value="@ornekteknoloji">
					</div>
				</div>
				<div class="aso-two">
					<div>
						<label for="aso-primary-color">Kurumsal Ana Renk</label>
						<input id="aso-primary-color" type="color" value="#172e49">
					</div>
					<div>
						<label for="aso-accent-color">Kurumsal Vurgu Rengi</label>
						<input id="aso-accent-color" type="color" value="#e7b52e">
					</div>
				</div>
				<div class="aso-two">
					<div>
						<label for="aso-website">Web Sitesi (Alt Şerit)</label>
						<input id="aso-website" value="www.ornekteknoloji.com.tr">
					</div>
					<div>
						<label for="aso-phone">Telefon / İletişim (Alt Şerit)</label>
						<input id="aso-phone" value="+90 212 555 00 00">
					</div>
				</div>
			</div>
		</section>

		<!-- RIGHT PANEL: 3 LIVE OUTPUT TABS (1080x1080 POST | 1080x1920 STORY | 600px HTML EMAIL) -->
		<section class="aso-panel aso-preview" aria-label="Canlı Görsel ve E-Posta Önizleme">
			<!-- DRAFT -> PREVIEW -> USER APPROVAL GATE (KARAR 2) -->
			<div class="aso-approval-bar" id="aso-approval-bar">
				<div class="aso-approval-info">
					<span class="aso-approval-badge draft" id="aso-approval-badge">📝 TASLAK (Onay Bekliyor)</span>
					<span id="aso-approval-desc">Görsel önizlemesini, tarih bilgisini ve şirket iletişim şeridini kontrol ettikten sonra onaylayın.</span>
				</div>
				<label class="aso-approval-toggle" for="aso-approve-checkbox">
					<input type="checkbox" id="aso-approve-checkbox">
					<span>✅ İçeriği ve Tarihi Onaylıyorum</span>
				</label>
			</div>

			<div class="aso-tabs" id="aso-output-tabs" role="tablist" aria-label="Çıktı formatları">
				<button type="button" id="aso-tab-btn-post" role="tab" aria-selected="true" aria-controls="aso-view-post" tabindex="0" class="active" data-tab="post">📸 Kare Post (1080 × 1080 px)</button>
				<button type="button" id="aso-tab-btn-story" role="tab" aria-selected="false" aria-controls="aso-view-story" tabindex="-1" data-tab="story">📱 Story / WhatsApp Durum (1080 × 1920 px)</button>
				<button type="button" id="aso-tab-btn-email" role="tab" aria-selected="false" aria-controls="aso-view-email" tabindex="-1" data-tab="email">✉️ Kutlama &amp; Bülten Maili (600 px HTML)</button>
			</div>

			<!-- TAB 1: 1080x1080 SQUARE POST -->
			<div id="aso-view-post" class="aso-stage" role="tabpanel" aria-labelledby="aso-tab-btn-post">
				<div class="aso-stage-head">
					<div>
						<h3>Instagram, LinkedIn &amp; Facebook Kare Post — Tam 1080 × 1080 px</h3>
						<small>Logonuz, özel gün sanatı ve alt kurumsal iletişim şeridinizle yüksek çözünürlüklü PNG olarak üretilir.</small>
					</div>
					<div class="aso-inline-row">
						<button type="button" id="aso-download-post-png" class="aso-btn primary">📥 1080×1080 Post PNG İndir</button>
						<button type="button" id="aso-copy-post-clipboard" class="aso-btn secondary">📋 Görseli Panoya Kopyala</button>
					</div>
				</div>
				<div class="aso-canvas-wrap">
					<canvas id="aso-post-canvas" width="1080" height="1080"></canvas>
				</div>
			</div>

			<!-- TAB 2: 1080x1920 STORY / WHATSAPP STATUS -->
			<div id="aso-view-story" class="aso-stage hidden" role="tabpanel" aria-labelledby="aso-tab-btn-story">
				<div class="aso-stage-head">
					<div>
						<h3>Instagram Story, Reels Kapak &amp; WhatsApp Durum — Tam 1080 × 1920 px (9:16 Dikey)</h3>
						<small>Mobil tam ekran dikey hikaye ve WhatsApp durum paylaşımları için özel kompozisyon.</small>
					</div>
					<div class="aso-inline-row">
						<button type="button" id="aso-download-story-png" class="aso-btn primary">📥 1080×1920 Story PNG İndir</button>
					</div>
				</div>
				<div class="aso-canvas-wrap aso-story-wrap">
					<canvas id="aso-story-canvas" width="1080" height="1920"></canvas>
				</div>
			</div>

			<!-- TAB 3: 600px HTML EMAIL GREETING + AWOCRM BRIDGE -->
			<div id="aso-view-email" class="aso-stage hidden" role="tabpanel" aria-labelledby="aso-tab-btn-email">
				<div class="aso-stage-head">
					<div>
						<h3>Kurumsal Kutlama &amp; Özel Gün Tebrik E-Postası — 600 px HTML (Gmail / Outlook Uyumlu)</h3>
						<small>Üst görsel banner'ı, şirket logonuz, kutlama metniniz ve iletişim butonunuzla hazır HTML e-posta şablonu.</small>
					</div>
					<div class="aso-inline-row">
						<button type="button" id="aso-copy-email-html" class="aso-btn primary">📋 E-Postayı Kopyala (Gmail/Outlook)</button>
						<button type="button" id="aso-download-email-html" class="aso-btn secondary">📄 .HTML İndir</button>
						<button type="button" id="aso-pull-crm-emails" class="aso-btn gold">👥 AwoCRM Müşterilerini Çek</button>
						<button type="button" id="aso-send-sig-banner" class="aso-btn secondary" style="border-color:#eab308;color:#facc15" title="Bu özel günü AwoSign personel e-posta imzalarının altına kampanya şeridi olarak kaydeder">💌 AwoSign İmza Altına Banner Gönder</button>
					</div>
				</div>
				<div id="aso-crm-recipients-bar" class="aso-crm-bar hidden"></div>
				<div id="aso-email-preview" class="aso-email-box"></div>
			</div>

			<div id="aso-status" class="aso-status" role="status" aria-live="polite"></div>
		</section>
	</main>

</div>
