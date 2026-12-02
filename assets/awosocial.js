(function () {
    "use strict";

    var STORAGE_KEY = "awosocial_workspace_v1";

    var OCCASIONS = [
        {
            id: "10_kasim",
            cat: "national",
            country: "TR",
            region: "TR-ALL",
            confidence: "exact",
            source: "T.C. Resmî Anma Günü Takvimi",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "🖤",
            name: "10 Kasım Atatürk'ü Anma",
            dateLabel: "10 Kasım",
            badgeText: "10 KASIM · 1881 - 193∞",
            headline: "Saygı, Minnet ve Özlemle Anıyoruz",
            subline: "Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk'ü, ebediyete intikalinin yıl dönümünde sonsuz saygı, rahmet ve minnetle anıyoruz.",
            caption: "Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk'ü, aramızdan ayrılışının yıl dönümünde saygı, özlem ve minnetle anıyoruz. Fikirleri ve eserleri daima yolumuzu aydınlatmaya devam edecek. 🇹🇷🖤\n\n#10Kasım #MustafaKemalAtatürk #1881_1938 #SaygıVeÖzlemle #AtatürküAnma",
            bg1: "#090b10",
            bg2: "#181d27",
            accent: "#e2b857",
            motif: "infinity_10kasim"
        },
        {
            id: "29_ekim",
            cat: "national",
            country: "TR",
            region: "TR-ALL",
            confidence: "exact",
            source: "2429 Sayılı Ulusal Bayram ve Genel Tatiller Kanunu",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "🇹🇷",
            name: "29 Ekim Cumhuriyet Bayramı",
            dateLabel: "29 Ekim",
            badgeText: "29 EKİM · CUMHURİYET BAYRAMI",
            headline: "Cumhuriyetimizin Bayramı Kutlu Olsun!",
            subline: "Gazi Mustafa Kemal Atatürk ve silah arkadaşları başta olmak üzere tüm kahramanlarımızı saygıyla anıyor, 29 Ekim Cumhuriyet Bayramımızı gururla kutluyoruz.",
            caption: "Bağımsızlığımızın ve aydınlık geleceğimizin en büyük teminatı olan Cumhuriyetimizin yıl dönümü kutlu olsun! Başta Gazi Mustafa Kemal Atatürk olmak üzere tüm kahramanlarımızı saygı ve minnetle anıyoruz. 🇹🇷✨\n\n#29Ekim #CumhuriyetBayramı #YaşasınCumhuriyet #MustafaKemalAtatürk",
            bg1: "#4a0810",
            bg2: "#8f111d",
            accent: "#f7d06b",
            motif: "crescent_star"
        },
        {
            id: "yeni_yil",
            cat: "global",
            country: "GLOBAL",
            region: "ALL",
            confidence: "exact",
            source: "Miladi Takvim (ISO 8601)",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "🎄",
            name: "Yeni Yıl / Yılbaşı Kutlaması",
            dateLabel: "1 Ocak",
            badgeText: "MUTLU YILLAR · YENİ YILINIZ KUTLU OLSUN",
            headline: "Sağlık, Başarı ve Bereket Dolu Bir Yıl Dileriz",
            subline: "Yeni yılın ülkemize, iş dünyamıza ve tüm değerli iş ortaklarımıza sağlık, huzur, mutluluk ve yeni başarılar getirmesini temenni ederiz.",
            caption: "Geride bıraktığımız yılda bizimle olan tüm iş ortaklarımıza ve müşterilerimize teşekkür eder; yeni yılın sağlık, huzur, bereket ve büyük başarılar getirmesini dileriz! ✨🎉\n\n#MutluYıllar #YeniYıl #HoşgeldinYeniYıl #HappyNewYear #KurumsalKutlama",
            bg1: "#0b1a2e",
            bg2: "#143554",
            accent: "#f4c95d",
            motif: "fireworks_newyear"
        },
        {
            id: "ramazan_bayrami",
            cat: "religious",
            country: "TR / MENA",
            region: "ALL",
            confidence: "lunar_hijri_variable",
            source: "Diyanet İşleri Başkanlığı / Umm al-Qura Hicri Takvim",
            lastVerified: "2026-11-05",
            uncertaintyNote: "Hicri Takvim Uyarısı: Ramazan Bayramı Miladi takvimde her yıl ~11 gün erken gelir ve Türkiye (astronomik hesap) ile Körfez/MENA ülkeleri (hilal gözlemi) arasında ±1 gün fark oluşabilir. Yayın öncesi tarihi doğrulayın.",
            icon: "🌙",
            name: "Ramazan Bayramı",
            dateLabel: "Hicri 1-3 Şevval",
            badgeText: "RAMAZAN BAYRAMINIZ MÜBAREK OLSUN",
            headline: "İyi Bayramlar Dileriz",
            subline: "Birlik, beraberlik ve paylaşma duygularının çoğaldığı mübarek Ramazan Bayramı'nın size ve sevdiklerinize sağlık, huzur ve mutluluk getirmesini dileriz.",
            caption: "Gönüllerin birleştiği, sevgi ve kardeşlik bağlarının güçlendiği mübarek Ramazan Bayramınızı en içten dileklerimizle kutlar; sevdiklerinizle birlikte huzurlu bir bayram geçirmenizi dileriz. 🌙✨\n\n#RamazanBayramı #İyiBayramlar #HayırlıBayramlar #BayramKutlaması",
            bg1: "#0b2924",
            bg2: "#134b41",
            accent: "#e8c468",
            motif: "mosque_lantern"
        },
        {
            id: "kurban_bayrami",
            cat: "religious",
            country: "TR / MENA",
            region: "ALL",
            confidence: "lunar_hijri_variable",
            source: "Diyanet İşleri Başkanlığı / Umm al-Qura Hicri Takvim",
            lastVerified: "2026-11-05",
            uncertaintyNote: "Hicri Takvim Uyarısı: Kurban Bayramı (10-13 Zilhicce) Miladi takvimde her yıl değişir ve ülkelere göre ±1 gün farklılık gösterebilir. Yayın öncesi tarihi doğrulayın.",
            icon: "🕌",
            name: "Kurban Bayramı",
            dateLabel: "Hicri 10-13 Zilhicce",
            badgeText: "KURBAN BAYRAMINIZ MÜBAREK OLSUN",
            headline: "Sevdiklerinizle Huzurlu Bayramlar Dileriz",
            subline: "Paylaşmanın, dayanışmanın ve kardeşliğin simgesi olan Kurban Bayramı'nın tüm insanlığa barış, sağlık ve bereket getirmesini temenni ederiz.",
            caption: "Paylaşmanın ve dayanışmanın en güzel örneği olan mübarek Kurban Bayramınızı içtenlikle kutlar; aileniz ve sevdiklerinizle birlikte sağlık, huzur ve mutluluk dolu bir bayram dileriz. 🕌🌙\n\n#KurbanBayramı #HayırlıBayramlar #İyiBayramlar #BayramMesajı",
            bg1: "#13263a",
            bg2: "#1f4363",
            accent: "#dfb960",
            motif: "mosque_lantern"
        },
        {
            id: "23_nisan",
            cat: "national",
            country: "TR",
            region: "TR-ALL",
            confidence: "exact",
            source: "2429 Sayılı Ulusal Bayram ve Genel Tatiller Kanunu",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "🎈",
            name: "23 Nisan Ulusal Egemenlik",
            dateLabel: "23 Nisan",
            badgeText: "23 NİSAN · ULUSAL EGEMENLİK VE ÇOCUK BAYRAMI",
            headline: "Egemenliğimizin ve Geleceğimizin Bayramı Kutlu Olsun",
            subline: "Türkiye Büyük Millet Meclisi'nin açılışının yıl dönümünü ve Gazi Mustafa Kemal Atatürk'ün tüm dünya çocuklarına armağan ettiği 23 Nisan'ı coşkuyla kutluyoruz.",
            caption: "Geleceğimizin teminatı çocuklarımızın ve milletimizin egemenlik bayramı olan 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı kutlu olsun! 🇹🇷🎈\n\n#23Nisan #UlusalEgemenlikVeÇocukBayramı #MustafaKemalAtatürk #TBMM",
            bg1: "#5e0b16",
            bg2: "#9e1928",
            accent: "#f8d36c",
            motif: "crescent_star"
        },
        {
            id: "19_mayis",
            cat: "national",
            country: "TR",
            region: "TR-ALL",
            confidence: "exact",
            source: "2429 Sayılı Ulusal Bayram ve Genel Tatiller Kanunu",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "🔥",
            name: "19 Mayıs Gençlik ve Spor",
            dateLabel: "19 Mayıs",
            badgeText: "19 MAYIS · ATATÜRK'Ü ANMA, GENÇLİK VE SPOR BAYRAMI",
            headline: "19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı Kutlu Olsun",
            subline: "Kurtuluş mücadelemizin meşalesinin yakıldığı 19 Mayıs 1919'un yıl dönümünde, başta Gazi Mustafa Kemal Atatürk olmak üzere tüm kahramanlarımızı minnetle anıyoruz.",
            caption: "Bağımsızlık meşalesinin Samsun'da yakıldığı 19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramımız kutlu olsun! Geleceğimiz gençlerimizin enerjisiyle yükseliyor. 🇹🇷🔥\n\n#19Mayıs #GençlikVeSporBayramı #AtatürküAnma #19Mayıs1919",
            bg1: "#490a14",
            bg2: "#851423",
            accent: "#f5cb5c",
            motif: "crescent_star"
        },
        {
            id: "30_agustos",
            cat: "national",
            country: "TR",
            region: "TR-ALL",
            confidence: "exact",
            source: "2429 Sayılı Ulusal Bayram ve Genel Tatiller Kanunu",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "⭐",
            name: "30 Ağustos Zafer Bayramı",
            dateLabel: "30 Ağustos",
            badgeText: "30 AĞUSTOS · ZAFER BAYRAMIMIZ KUTLU OLSUN",
            headline: "Büyük Zaferin Yıl Dönümü Kutlu Olsun!",
            subline: "Başkomutan Gazi Mustafa Kemal Atatürk ve kahraman ordumuzun eşsiz destanı olan 30 Ağustos Zafer Bayramı'nı büyük bir gurur ve minnetle kutluyoruz.",
            caption: "Bağımsızlık ve özgürlük mücadelemizin zaferle taçlandığı 30 Ağustos Zafer Bayramımız kutlu olsun! Başta Gazi Mustafa Kemal Atatürk olmak üzere tüm şehit ve gazilerimizi rahmet ve minnetle anıyoruz. 🇹🇷⭐\n\n#30Ağustos #ZaferBayramı #BüyükTaarruz #MustafaKemalAtatürk",
            bg1: "#450810",
            bg2: "#83101d",
            accent: "#f2c659",
            motif: "crescent_star"
        },
        {
            id: "18_mart",
            cat: "national",
            country: "TR",
            region: "TR-ALL",
            confidence: "exact",
            source: "T.C. Resmî Anma Günü Takvimi",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "⚓",
            name: "18 Mart Çanakkale Zaferi",
            dateLabel: "18 Mart",
            badgeText: "18 MART · ÇANAKKALE ZAFERİ VE ŞEHİTLERİ ANMA GÜNÜ",
            headline: "Çanakkale Geçilmez! Şehitlerimizi Rahmetle Anıyoruz",
            subline: "Vatan toprağını canları pahasına koruyarak tarihe 'Çanakkale Geçilmez' destanını yazdıran Gazi Mustafa Kemal Atatürk ve tüm aziz şehitlerimizi minnetle anıyoruz.",
            caption: "Tarihe altın harflerle yazılan 18 Mart Çanakkale Zaferi'nin yıl dönümünde, başta Gazi Mustafa Kemal Atatürk olmak üzere tüm aziz şehitlerimizi ve kahraman gazilerimizi rahmet, saygı ve minnetle anıyoruz. 🇹🇷⚓\n\n#18Mart #ÇanakkaleZaferi #ÇanakkaleGeçilmez #ŞehitlerimiziAnıyoruz",
            bg1: "#121822",
            bg2: "#2c161b",
            accent: "#dfb658",
            motif: "crescent_star"
        },
        {
            id: "8_mart",
            cat: "global",
            country: "GLOBAL",
            region: "ALL (DE-BE / DE-MV Resmî Tatil)",
            confidence: "exact",
            source: "BM Uluslararası Günler Takvimi",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "🌸",
            name: "8 Mart Dünya Kadınlar Günü",
            dateLabel: "8 Mart",
            badgeText: "8 MART · DÜNYA EMEKÇİ KADINLAR GÜNÜ",
            headline: "8 Mart Dünya Kadınlar Günü Kutlu Olsun",
            subline: "Emeği, vizyonu, cesareti ve sevgisiyle dünyamızı ve iş hayatımızı güzelleştiren, geleceğe yön veren tüm kadınların 8 Mart Dünya Kadınlar Günü'nü kutluyoruz.",
            caption: "Üretimi, bilgisi, emeği ve ilham veren gücüyle hayatın her alanında değer yaratan tüm kadınların 8 Mart Dünya Kadınlar Günü kutlu olsun! 🌸💜\n\n#8Mart #DünyaKadınlarGünü #KadınlarGünü #WomensDay #GüçlüKadınlar",
            bg1: "#2d123d",
            bg2: "#54206e",
            accent: "#f3c178",
            motif: "floral_8mart"
        },
        {
            id: "1_mayis",
            cat: "global",
            country: "GLOBAL",
            region: "TR / EU / CN / LATAM",
            confidence: "exact",
            source: "Uluslararası Emek ve Dayanışma Günü Takvimi",
            lastVerified: "2026-11-05",
            uncertaintyNote: "Ülke Farkı Notu: Türkiye, Avrupa ve Çin'de 1 Mayıs'ta kutlanırken; ABD ve Kanada'da Labor Day Eylül ayının ilk Pazartesi günü kutlanır.",
            icon: "🛠️",
            name: "1 Mayıs Emek ve Dayanışma",
            dateLabel: "1 Mayıs",
            badgeText: "1 MAYIS · EMEK VE DAYANIŞMA GÜNÜ",
            headline: "Alın Teriyle Değer Üreten Tüm Emekçilerin Günü Kutlu Olsun",
            subline: "Ülkemizin ve şirketimizin büyümesinde en büyük paya sahip olan, emeği ve özverisiyle geleceği inşa eden tüm çalışanların 1 Mayıs Emek ve Dayanışma Günü'nü kutlarız.",
            caption: "Emeği, alın teri ve özverisiyle üretime ve geleceğe değer katan tüm çalışanlarımızın ve emekçilerin 1 Mayıs Emek ve Dayanışma Günü kutlu olsun! 🛠️🤝\n\n#1Mayıs #EmekVeDayanışmaGünü #İşçiBayramı #EmekEnYüceDeğerdir",
            bg1: "#10253f",
            bg2: "#1d4570",
            accent: "#f1c453",
            motif: "handshake_corp"
        },
        {
            id: "anneler_gunu",
            cat: "global",
            country: "TR / US / DE",
            region: "Ülkeye Göre Değişken",
            confidence: "nth_weekday",
            source: "Algoritmik Kural (Mayıs 2. Pazar — TR/DE/US)",
            lastVerified: "2026-11-05",
            uncertaintyNote: "Ülke Farkı Uyarısı: Türkiye, Almanya ve ABD'de Mayıs'ın 2. Pazarı kutlanırken; Birleşik Krallık'ta (GB) Mart ayında, Arap ülkelerinde (AE/SA) 21 Mart'ta, Fransa'da Mayıs sonu/Haziran başında kutlanır.",
            icon: "💐",
            name: "Anneler Günü",
            dateLabel: "Mayıs (2. Pazar)",
            badgeText: "ANNELER GÜNÜNÜZ KUTLU OLSUN",
            headline: "Sevgisiyle Hayatımıza Işık Tutan Tüm Annelerimizin Günü Kutlu Olsun",
            subline: "Koşulsuz sevgisi, sabrı ve şefkatiyle dünyamızı ısıtan, geleceğimizi yetiştiren tüm annelerimizin Anneler Günü'nü en içten dileklerimizle kutlarız.",
            caption: "Sonsuz sevgisi, fedakarlığı ve şefkatiyle hayatımıza anlam katan başta şehit annelerimiz olmak üzere tüm annelerimizin Anneler Günü kutlu olsun! 💐❤️\n\n#AnnelerGünü #MothersDay #CanımAnnem #AnnelerGünüKutluOlsun",
            bg1: "#3c142a",
            bg2: "#6b234a",
            accent: "#f6cf7c",
            motif: "floral_8mart"
        },
        {
            id: "babalar_gunu",
            cat: "global",
            country: "TR / US / GB / FR",
            region: "Ülkeye Göre Değişken",
            confidence: "nth_weekday",
            source: "Algoritmik Kural (Haziran 3. Pazar — TR/US/GB/FR)",
            lastVerified: "2026-11-05",
            uncertaintyNote: "Ülke Farkı Uyarısı: Türkiye, ABD, İngiltere ve Fransa'da Haziran'ın 3. Pazarı kutlanırken; Almanya'da (Vatertag) Christi Himmelfahrt gününde, İspanya ve İtalya'da 19 Mart'ta kutlanır.",
            icon: "👔",
            name: "Babalar Günü",
            dateLabel: "Haziran (3. Pazar)",
            badgeText: "BABALAR GÜNÜNÜZ KUTLU OLSUN",
            headline: "Güveni ve Desteğiyle Her Zaman Yanımızda Olan Babalarımızın Günü Kutlu Olsun",
            subline: "Tecrübesi, sevgisi ve sarsılmaz desteğiyle ailesine her zaman güç veren tüm babalarımızın Babalar Günü'nü sevgi ve saygıyla kutluyoruz.",
            caption: "Varlığıyla güven veren, tecrübesiyle yol gösteren tüm babalarımızın Babalar Günü kutlu olsun! 👔💙\n\n#BabalarGünü #FathersDay #BabalarGünüKutluOlsun",
            bg1: "#0e2238",
            bg2: "#1b3f66",
            accent: "#e4be62",
            motif: "handshake_corp"
        },
        {
            id: "black_friday",
            cat: "global",
            country: "GLOBAL",
            region: "ALL",
            confidence: "nth_weekday",
            source: "Algoritmik Kural (Kasım 4. Perşembe Ertesi Cuma)",
            lastVerified: "2026-11-05",
            uncertaintyNote: "",
            icon: "🏷️",
            name: "Efsane Cuma / Kampanya",
            dateLabel: "Kasım Kampanyası",
            badgeText: "YILIN EN BÜYÜK KURUMSAL FIRSAT GÜNLERİ",
            headline: "Efsane Cuma'ya Özel Kurumsal Avantajlar Başladı!",
            subline: "Yılın en avantajlı döneminde ürün ve hizmetlerimizdeki özel indirim fırsatlarını kaçırmayın. Detaylı bilgi ve teklif için bizimle iletişime geçin.",
            caption: "🔥 Yılın beklenen Efsane Cuma kampanyası başladı! Kurumsal çözümlerimizde ve seçili ürünlerimizde sınırlı süreli özel avantajlardan yararlanmak için hemen web sitemizi ziyaret edin veya bizimle iletişime geçin. 🏷️✨\n\n#EfsaneCuma #BlackFriday #Kampanya #KurumsalFırsat #İndirim",
            bg1: "#09090d",
            bg2: "#1f142e",
            accent: "#f7c948",
            motif: "gift_sale"
        },
        {
            id: "hayirli_cumalar",
            cat: "religious",
            country: "TR / MENA",
            region: "ALL",
            confidence: "lunar_hijri_variable",
            source: "Haftalık Cuma & Hicri Kandil Takvimi",
            lastVerified: "2026-11-05",
            uncertaintyNote: "Kandil geceleri (Mevlid, Regaip, Miraç, Berat, Kadir Gecesi) Hicri takvime göre her yıl değişir. Özel bir kandil tebriği için üst rozet ve tarih düzeltme alanını güncelleyebilirsiniz.",
            icon: "🌿",
            name: "Hayırlı Cumalar / Kandil",
            dateLabel: "Her Cuma & Kandil",
            badgeText: "HAYIRLI VE BEREKETLİ CUMALAR DİLERİZ",
            headline: "Cumanız Mübarek, İşleriniz Bereketli Olsun",
            subline: "Duaların kabul olduğu, gönüllerin huzur bulduğu bu mübarek günün ülkemize, iş dünyamıza ve tüm sevdiklerinize sağlık, huzur ve bereket getirmesini dileriz.",
            caption: "Huzur, sağlık, birlik ve bereket dolu bir gün geçirmeniz dileğiyle; Hayırlı Cumalar dileriz. 🌿✨\n\n#HayırlıCumalar #CumaMesajı #BereketliCumalar #HuzurluCumalar",
            bg1: "#0d2822",
            bg2: "#18473c",
            accent: "#e3bf66",
            motif: "mosque_lantern"
        },
        {
            id: "kurumsal_duyuru",
            cat: "global",
            country: "GLOBAL",
            region: "Şirkete Özel",
            confidence: "campaign_variable",
            verificationClass: "USER_CUSTOM_UNVERIFIED",
            source: "Şirket İçi Kurumsal İletişim Şablonu",
            lastVerified: "2026-01-15",
            uncertaintyNote: "Şirkete özel duyuru, yıl dönümü veya resmî tatil çalışma saatleri bilgilendirmesi için tarih etiketini aşağıdan özelleştirebilirsiniz.",
            icon: "🏢",
            name: "Kurumsal Tebrik & İş Birliği",
            dateLabel: "Kurumsal Duyuru",
            badgeText: "KURUMSAL DUYURU & İŞ BİRLİĞİ",
            headline: "Güçlü İş Birlikleriyle Geleceği Birlikte İnşa Ediyoruz",
            subline: "Yenilikçi vizyonumuz, yüksek kalite standartlarımız ve güvenilir kadromuzla müşterilerimize ve iş ortaklarımıza sürdürülebilir değer üretmeye devam ediyoruz.",
            caption: "Kalite, güven ve yenilikçi mühendislik vizyonumuzla iş ortaklarımıza en yüksek standartlarda çözümler sunmaya devam ediyoruz. Bizimle büyüyen tüm paydaşlarımıza teşekkür ederiz. 🤝🏢\n\n#Kurumsal #İşBirliği #Teknoloji #Mühendislik #KaliteVeGüven",
            bg1: "#0f2034",
            bg2: "#1d3d61",
            accent: "#e7b52e",
            motif: "handshake_corp"
        },
        {
            id: "de_einheit",
            cat: "national",
            country: "DE",
            region: "DE-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Einigungsvertrag Art. 2 (3 Ekim)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇩🇪",
            name: "Tag der Deutschen Einheit (Almanya)",
            dateLabel: "3 Ekim",
            badgeText: "3. OKTOBER · TAG DER DEUTSCHEN EINHEIT",
            headline: "Herzlichen Glückwunsch zum Tag der Deutschen Einheit",
            subline: "Almanya'daki tüm iş ortaklarımızın ve paydaşlarımızın 3 Ekim Alman Birliği Günü'nü içtenlikle kutlar, güçlü ticari iş birliğimizin devamını dileriz.",
            caption: "Almanya'daki tüm iş ortaklarımızın 3 Ekim Alman Birliği Günü'nü (Tag der Deutschen Einheit) kutlarız! 🇩🇪🤝\n\n#TagDerDeutschenEinheit #3Oktober #Germany #BusinessPartnership",
            bg1: "#141821",
            bg2: "#2c1d11",
            accent: "#f5c542",
            motif: "handshake_corp"
        },
        {
            id: "de_by_fronleichnam",
            cat: "religious",
            country: "DE",
            region: "DE-BY / DE-NW / DE-BW / DE-HE",
            confidence: "nth_weekday",
            verificationClass: "VERIFIED_RULE",
            source: "Bayerisches Feiertagsgesetz Art. 1 (Paskalya + 60 Gün)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "Bölgesel Tatil (ISO 3166-2): Yalnızca Bavyera (DE-BY), NRW (DE-NW), Baden-Württemberg (DE-BW) ve Hessen (DE-HE) eyaletlerinde resmî tatildir; Berlin (DE-BE) kapsam dışıdır.",
            icon: "🏛️",
            name: "Fronleichnam (Bavyera & NRW Eyalet Tatili)",
            dateLabel: "Paskalya + 60 Gün",
            badgeText: "FEIERTAGSGRUSS · BAYERN & NRW",
            headline: "Schönen Feiertag unseren Partnern in Bayern & NRW",
            subline: "Bavyera, Kuzey Ren-Vestfalya, Baden-Württemberg ve Hessen eyaletlerindeki iş ortaklarımıza huzurlu bir resmî tatil günü dileriz.",
            caption: "Bavyera (DE-BY) ve NRW (DE-NW) başta olmak üzere bölgesel tatil kapsamındaki tüm Alman iş ortaklarımıza iyi tatiller dileriz. 🇩🇪✨\n\n#Bayern #NRW #Feiertag #B2B",
            bg1: "#0e2238",
            bg2: "#1b3f66",
            accent: "#e4be62",
            motif: "handshake_corp"
        },
        {
            id: "gb_sct_st_andrews",
            cat: "national",
            country: "GB",
            region: "GB-SCT",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "St Andrew's Day Bank Holiday (Scotland) Act 2007",
            lastVerified: "2026-01-15",
            uncertaintyNote: "Bölgesel Tatil: Yalnızca İskoçya (GB-SCT) içinde resmî banka tatilidir.",
            icon: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
            name: "St. Andrew's Day (İskoçya GB-SCT)",
            dateLabel: "30 Kasım",
            badgeText: "30 NOVEMBER · ST. ANDREW'S DAY (SCOTLAND)",
            headline: "Happy St. Andrew's Day to Our Partners in Scotland",
            subline: "Birleşik Krallık ve İskoçya'daki tüm değerli iş ortaklarımızın 30 Kasım St. Andrew's Günü'nü en içten dileklerimizle kutlarız.",
            caption: "Happy St. Andrew's Day to all our clients and business partners across Scotland! 🇬🇧🤝\n\n#StAndrewsDay #Scotland #UKBusiness",
            bg1: "#0a2246",
            bg2: "#143e7a",
            accent: "#f3c852",
            motif: "handshake_corp"
        },
        {
            id: "us_independence",
            cat: "national",
            country: "US",
            region: "US-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "5 U.S.C. 6103 (July 4 Federal Holiday)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇺🇸",
            name: "4th of July — ABD Bağımsızlık Günü",
            dateLabel: "4 Temmuz",
            badgeText: "JULY 4 · HAPPY INDEPENDENCE DAY",
            headline: "Wishing Our U.S. Partners a Happy 4th of July",
            subline: "Amerika Birleşik Devletleri'ndeki tüm iş ortaklarımızın ve müşterilerimizin 4 Temmuz Bağımsızlık Günü'nü kutlarız.",
            caption: "Happy 4th of July to all our partners and clients in the United States! 🇺🇸🎇\n\n#FourthOfJuly #IndependenceDay #USBusiness",
            bg1: "#0b1a36",
            bg2: "#3b1224",
            accent: "#f4c95d",
            motif: "fireworks_newyear"
        },
        {
            id: "us_thanksgiving",
            cat: "global",
            country: "US",
            region: "US-ALL",
            confidence: "nth_weekday",
            verificationClass: "VERIFIED_RULE",
            source: "5 U.S.C. 6103 (Kasım Ayının 4. Perşembe Günü)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🍁",
            name: "Thanksgiving — Şükran Günü (ABD)",
            dateLabel: "Kasım (4. Perşembe)",
            badgeText: "HAPPY THANKSGIVING · GRATEFUL FOR OUR PARTNERSHIP",
            headline: "Warm Thanksgiving Wishes to Our Valued Partners",
            subline: "İş birliğimiz ve karşılıklı güveniniz için teşekkür eder, ABD'deki tüm paydaşlarımıza huzurlu bir Şükran Günü dileriz.",
            caption: "We are grateful for your trust and partnership. Wishing all our U.S. partners a wonderful Thanksgiving! 🍁🤝\n\n#HappyThanksgiving #Gratitude #BusinessPartners",
            bg1: "#2b160c",
            bg2: "#542a14",
            accent: "#f3c162",
            motif: "handshake_corp"
        },
        {
            id: "ae_national_day",
            cat: "national",
            country: "AE",
            region: "AE-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "UAE Cabinet Official Resolution (2 Aralık — Yerel Paket)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇦🇪",
            name: "Eid Al Etihad — BAE Ulusal Günü",
            dateLabel: "2 Aralık",
            badgeText: "2 DECEMBER · EID AL ETIHAD (UAE NATIONAL DAY)",
            headline: "Happy UAE National Day to Our Valued Partners",
            subline: "Birleşik Arap Emirlikleri'ndeki tüm değerli iş ortaklarımızın 2 Aralık BAE Ulusal Günü'nü (Eid Al Etihad) içtenlikle kutlarız.",
            caption: "Warm congratulations to our partners and clients in the United Arab Emirates on the occasion of Eid Al Etihad (UAE National Day)! 🇦🇪✨\n\n#UAENationalDay #EidAlEtihad #UAEBusiness",
            bg1: "#0c261e",
            bg2: "#164636",
            accent: "#e8c468",
            motif: "handshake_corp"
        },
        {
            id: "sa_national_day",
            cat: "national",
            country: "SA",
            region: "SA-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Saudi Royal Decree (23 Eylül — Yerel Paket)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇸🇦",
            name: "Suudi Arabistan Milli Günü",
            dateLabel: "23 Eylül",
            badgeText: "23 SEPTEMBER · SAUDI NATIONAL DAY",
            headline: "Warm Wishes on Saudi National Day",
            subline: "Suudi Arabistan'daki tüm iş ortaklarımızın ve müşterilerimizin 23 Eylül Suudi Arabistan Milli Günü'nü tebrik ederiz.",
            caption: "Wishing prosperity and continued success to all our partners in the Kingdom of Saudi Arabia on Saudi National Day! 🇸🇦✨\n\n#SaudiNationalDay #KSA #BusinessPartnership",
            bg1: "#0a291b",
            bg2: "#134e35",
            accent: "#e8c468",
            motif: "handshake_corp"
        },
        {
            id: "az_zefer_gunu",
            cat: "national",
            country: "AZ",
            region: "AZ-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Azərbaycan Respublikası Prezidentinin Sərəncamı (8 Kasım)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇦🇿",
            name: "8 Noyabr — Azerbaycan Zafer Günü",
            dateLabel: "8 Kasım",
            badgeText: "8 NOYABR · ZƏFƏR GÜNÜNÜZ MÜBARƏK",
            headline: "Qardaş Azərbaycanın 8 Noyabr Zəfər Günü Mübarək Olsun!",
            subline: "Kardeş Azerbaycan'ın 8 Kasım Zafer Günü'nü en içten dileklerimizle kutlar, tüm şehitlerimizi rahmet ve minnetle anarız.",
            caption: "Tek millet, iki devlet! Kardeş Azerbaycan'ın 8 Kasım Zafer Günü (Zəfər Günü) kutlu olsun! 🇦🇿🇹🇷⭐\n\n#ZəfərGünü #8Noyabr #Azerbaycan #QarabağAzərbaycandır",
            bg1: "#0c223b",
            bg2: "#18435a",
            accent: "#f4c95d",
            motif: "crescent_star"
        },
        {
            id: "cn_spring_festival",
            cat: "global",
            country: "CN",
            region: "CN / KR",
            confidence: "lunar_hijri_variable",
            verificationClass: "VARIABLE_REQUIRES_CONFIRMATION",
            source: "Çin Ay-Güneş Takvimi & Çin Devlet Konseyi Kararnamesi",
            lastVerified: "2026-01-15",
            uncertaintyNote: "Ay-Güneş Takvimi Uyarısı: Bahar Festivali (Çin Yeni Yılı) her yıl 21 Ocak – 20 Şubat arasında değişir ve resmî tatil süresi Devlet Konseyi kararnamesiyle ilan edilir.",
            icon: "🏮",
            name: "Bahar Festivali / Çin Yeni Yılı",
            dateLabel: "Ay Takvimi Yeni Yılı",
            badgeText: "HAPPY LUNAR NEW YEAR · SPRING FESTIVAL",
            headline: "Wishing Prosperity and Success in the Lunar New Year",
            subline: "Asya-Pasifik bölgesindeki tüm tedarikçilerimizin ve iş ortaklarımızın Bahar Festivali'ni (Lunar New Year) kutlar, bereketli bir yıl dileriz.",
            caption: "Wishing all our partners celebrating the Spring Festival a prosperous and joyful Lunar New Year! 🏮✨\n\n#LunarNewYear #SpringFestival #GlobalTrade",
            bg1: "#4a0810",
            bg2: "#8f111d",
            accent: "#f7d06b",
            motif: "fireworks_newyear"
        },
        {
            id: "fr_bastille",
            cat: "national",
            country: "FR",
            region: "FR-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Code du travail Art. L3133-1 (14 Juillet — Fête Nationale)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇫🇷",
            name: "14 Juillet — Fransa Ulusal Günü",
            dateLabel: "14 Temmuz",
            badgeText: "14 JUILLET · FÊTE NATIONALE FRANÇAISE",
            headline: "Bonne Fête Nationale à Nos Partenaires en France",
            subline: "Fransa'daki tüm iş ortaklarımızın ve müşterilerimizin 14 Temmuz Fransa Ulusal Günü'nü içtenlikle kutlarız.",
            caption: "Bonne Fête Nationale du 14 Juillet à tous nos partenaires et clients en France ! 🇫🇷✨\n\n#14Juillet #FeteNationale #FranceBusiness",
            bg1: "#0c1d42",
            bg2: "#3b1224",
            accent: "#f4c95d",
            motif: "fireworks_newyear"
        },
        {
            id: "nl_koningsdag",
            cat: "national",
            country: "NL",
            region: "NL-ALL",
            confidence: "nth_weekday",
            verificationClass: "VERIFIED_RULE",
            source: "Koninklijk Besluit / Algemene termijnenwet (27 Nisan; Pazar ise 26 Nisan)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "Hollanda Kral Günü (Koningsdag) 27 Nisan'dadır; 27 Nisan Pazar gününe denk gelirse 26 Nisan Cumartesi kutlanır.",
            icon: "🇳🇱",
            name: "Koningsdag — Hollanda Kral Günü",
            dateLabel: "27 Nisan",
            badgeText: "27 APRIL · FIJNE KONINGSDAG",
            headline: "Fijne Koningsdag aan Onze Partners in Nederland",
            subline: "Hollanda'daki tüm değerli iş ortaklarımızın 27 Nisan Kral Günü'nü (Koningsdag) kutlarız.",
            caption: "Fijne Koningsdag aan al onze zakelijke partners en klanten in Nederland! 🇳🇱👑\n\n#Koningsdag #Netherlands #B2B",
            bg1: "#33180a",
            bg2: "#6e320e",
            accent: "#f7b733",
            motif: "handshake_corp"
        },
        {
            id: "it_repubblica",
            cat: "national",
            country: "IT",
            region: "IT-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Legge 260/1949 & Legge 336/2000 (2 Giugno — Festa della Repubblica)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇮🇹",
            name: "Festa della Repubblica — İtalya (2 Haziran)",
            dateLabel: "2 Haziran",
            badgeText: "2 GIUGNO · FESTA DELLA REPUBBLICA ITALIANA",
            headline: "Buona Festa della Repubblica ai Nostri Partner",
            subline: "İtalya'daki tüm iş ortaklarımızın ve müşterilerimizin 2 Haziran İtalya Cumhuriyet Bayramı'nı kutlarız.",
            caption: "Buona Festa della Repubblica del 2 Giugno a tutti i nostri partner e clienti in Italia! 🇮🇹🤝\n\n#2Giugno #FestaDellaRepubblica #Italia",
            bg1: "#0c291e",
            bg2: "#3b141c",
            accent: "#f4c95d",
            motif: "handshake_corp"
        },
        {
            id: "ch_bundesfeiertag",
            cat: "national",
            country: "CH",
            region: "CH-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Bundesverfassung Art. 110 Abs. 3 (1 Ağustos — Bundesfeiertag)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇨🇭",
            name: "1. August — İsviçre Ulusal Günü",
            dateLabel: "1 Ağustos",
            badgeText: "1. AUGUST · SCHWEIZER BUNDESFEIERTAG",
            headline: "Herzlichen Glückwunsch zum Schweizer Bundesfeiertag",
            subline: "İsviçre'deki tüm iş ortaklarımızın 1 Ağustos İsviçre Ulusal Günü'nü içtenlikle kutlarız.",
            caption: "Schönen 1. August und herzlichen Glückwunsch zum Bundesfeiertag an unsere Partner in der Schweiz! 🇨🇭✨\n\n#1August #Bundesfeiertag #Switzerland",
            bg1: "#450a10",
            bg2: "#7a121d",
            accent: "#f7d06b",
            motif: "handshake_corp"
        },
        {
            id: "jp_foundation",
            cat: "national",
            country: "JP",
            region: "JP-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Cabinet Office of Japan — National Holidays Act (11 Şubat)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇯🇵",
            name: "Kenkoku Kinen no Hi — Japonya Kuruluş Günü",
            dateLabel: "11 Şubat",
            badgeText: "FEBRUARY 11 · NATIONAL FOUNDATION DAY (JAPAN)",
            headline: "Warm Wishes on Japan National Foundation Day",
            subline: "Japonya'daki tüm teknoloji ve ticaret ortaklarımızın 11 Şubat Ulusal Kuruluş Günü'nü tebrik ederiz.",
            caption: "Warm greetings to all our partners and clients in Japan on National Foundation Day! 🇯🇵🤝\n\n#Japan #NationalFoundationDay #GlobalPartnership",
            bg1: "#141829",
            bg2: "#3b1224",
            accent: "#f4c95d",
            motif: "handshake_corp"
        },
        {
            id: "kr_hangul",
            cat: "national",
            country: "KR",
            region: "KR-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Ministry of Personnel Management Korea (Hangul Day — 9 Ekim)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇰🇷",
            name: "Hangul Günü — Güney Kore (9 Ekim)",
            dateLabel: "9 Ekim",
            badgeText: "OCTOBER 9 · HANGUL PROCLAMATION DAY (KOREA)",
            headline: "Happy Hangul Day to Our Partners in South Korea",
            subline: "Güney Kore'deki tüm iş ortaklarımızın ve müşterilerimizin 9 Ekim Hangul Günü'nü kutlarız.",
            caption: "Warm wishes to our valued partners in South Korea on Hangul Proclamation Day! 🇰🇷✨\n\n#HangulDay #SouthKorea #BusinessPartnership",
            bg1: "#0d1f3a",
            bg2: "#2c162c",
            accent: "#f4c95d",
            motif: "handshake_corp"
        },
        {
            id: "ru_russia_day",
            cat: "national",
            country: "RU",
            region: "RU-ALL",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Labor Code of the Russian Federation Art. 112 (12 Haziran)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "",
            icon: "🇷🇺",
            name: "12 Haziran — Rusya Günü (Den Rossii)",
            dateLabel: "12 Haziran",
            badgeText: "12 JUNE · RUSSIA DAY GREETINGS",
            headline: "Warm Greetings to Our Partners on June 12",
            subline: "Rusya Federasyonu'ndaki tüm ticari paydaşlarımızın ve müşterilerimizin 12 Haziran resmî tatil gününü kutlarız.",
            caption: "Warm wishes to our business partners observing the June 12 national holiday! 🤝✨\n\n#June12 #InternationalTrade #B2B",
            bg1: "#0d1f3a",
            bg2: "#3b1420",
            accent: "#f4c95d",
            motif: "handshake_corp"
        },
        {
            id: "es_ct_diada",
            cat: "national",
            country: "ES",
            region: "ES-CT",
            confidence: "exact",
            verificationClass: "VERIFIED_FIXED",
            source: "Llei 1/1980 Parlament de Catalunya (Diada Nacional — 11 Eylül)",
            lastVerified: "2026-01-15",
            uncertaintyNote: "Bölgesel Tatil: Yalnızca Katalonya (ES-CT) özerk bölgesinde resmî tatildir.",
            icon: "🇪🇸",
            name: "Diada de Catalunya (İspanya ES-CT)",
            dateLabel: "11 Eylül",
            badgeText: "11 SETEMBRE · DIADA NACIONAL DE CATALUNYA",
            headline: "Bona Diada to Our Partners in Catalonia & Spain",
            subline: "İspanya ve Katalonya bölgesindeki tüm değerli iş ortaklarımızın 11 Eylül bölgesel tatil gününü kutlarız.",
            caption: "Warm wishes to all our clients and business partners in Catalonia and Spain! 🇪🇸🤝\n\n#Diada #Catalunya #SpainBusiness",
            bg1: "#450a10",
            bg2: "#7a2c12",
            accent: "#f7d06b",
            motif: "handshake_corp"
        }
    ];

    var SUPPORTED_LANGUAGES = ["tr", "en", "de", "es", "fr", "ru", "ar", "zh", "ja", "ko"];

    var LANGUAGE_META = {
        tr: { code: "tr", dir: "ltr", script: "latin", fontFamily: "'Segoe UI', Inter, Arial, sans-serif" },
        en: { code: "en", dir: "ltr", script: "latin", fontFamily: "'Segoe UI', Inter, Arial, sans-serif" },
        de: { code: "de", dir: "ltr", script: "latin", fontFamily: "'Segoe UI', Inter, Arial, sans-serif" },
        es: { code: "es", dir: "ltr", script: "latin", fontFamily: "'Segoe UI', Inter, Arial, sans-serif" },
        fr: { code: "fr", dir: "ltr", script: "latin", fontFamily: "'Segoe UI', Inter, Arial, sans-serif" },
        ru: { code: "ru", dir: "ltr", script: "cyrillic", fontFamily: "'Segoe UI', Roboto, Arial, sans-serif" },
        ar: { code: "ar", dir: "rtl", script: "arabic", fontFamily: "'Segoe UI', Tahoma, 'Noto Sans Arabic', Arial, sans-serif" },
        zh: { code: "zh", dir: "ltr", script: "cjk", fontFamily: "'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', sans-serif" },
        ja: { code: "ja", dir: "ltr", script: "cjk", fontFamily: "'Hiragino Sans', 'Yu Gothic', 'Meiryo', 'Noto Sans JP', sans-serif" },
        ko: { code: "ko", dir: "ltr", script: "cjk", fontFamily: "'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif" }
    };

    var UI_I18N = {
        tr: {
            subtitle: "Global Özel Günler & Kurumsal Kutlama Stüdyosu · Post (1080×1080) · Story (1080×1920) · E-Posta Bülteni",
            saveBtn: "💾 Kaydet",
            approvedBadge: "ONAYLANDI",
            draftBadge: "TASLAK",
            occasionsUnit: "Özel Gün",
            customDaysUnit: "Özel Gün",
            scopeExclusionPrefix: "Kapsam Sınırı: ",
            emailSalutation: "Sayın İş Ortağımız ve Değerli Müşterimiz,",
            emailSignOff: "Saygılarımızla,",
            emailCtaPrefix: "🌐 Web Sitemizi Ziyaret Edin",
            langSwitchedMsg: "🌐 Stüdyo ve içerik dili Türkçe (TR) olarak güncellendi."
        },
        en: {
            subtitle: "Global Holiday & Cultural Calendar Studio · Post (1080×1080) · Story (1080×1920) · HTML Newsletter",
            saveBtn: "💾 Save",
            approvedBadge: "APPROVED",
            draftBadge: "DRAFT",
            occasionsUnit: "Occasions",
            customDaysUnit: "Custom Days",
            scopeExclusionPrefix: "Scope Exclusion: ",
            emailSalutation: "Dear Valued Partner and Client,",
            emailSignOff: "Warm regards,",
            emailCtaPrefix: "🌐 Visit Our Website",
            langSwitchedMsg: "🌐 Studio and output language switched to English (EN)."
        },
        de: {
            subtitle: "Globales Feiertags- & Kulturkalender-Studio · Post (1080×1080) · Story (1080×1920) · HTML-Newsletter",
            saveBtn: "💾 Speichern",
            approvedBadge: "FREIGEGEBEN",
            draftBadge: "ENTWURF",
            occasionsUnit: "Anlässe",
            customDaysUnit: "Eigene Tage",
            scopeExclusionPrefix: "Geltungsbereich: ",
            emailSalutation: "Sehr geehrte Geschäftspartnerinnen und Geschäftspartner,",
            emailSignOff: "Mit freundlichen Grüßen,",
            emailCtaPrefix: "🌐 Besuchen Sie unsere Website",
            langSwitchedMsg: "🌐 Studio- und Ausgabesprache auf Deutsch (DE) umgestellt."
        },
        es: {
            subtitle: "Estudio Global de Calendario Cultural y Festivo · Post (1080×1080) · Story (1080×1920) · Boletín HTML",
            saveBtn: "💾 Guardar",
            approvedBadge: "APROBADO",
            draftBadge: "BORRADOR",
            occasionsUnit: "Días Especiales",
            customDaysUnit: "Días Propios",
            scopeExclusionPrefix: "Límite de Alcance: ",
            emailSalutation: "Estimado socio comercial y valioso cliente:",
            emailSignOff: "Atentamente,",
            emailCtaPrefix: "🌐 Visite nuestro sitio web",
            langSwitchedMsg: "🌐 Idioma del estudio actualizado a Español (ES)."
        },
        fr: {
            subtitle: "Studio Global de Calendrier Culturel & Férié · Post (1080×1080) · Story (1080×1920) · Newsletter HTML",
            saveBtn: "💾 Enregistrer",
            approvedBadge: "APPROUVÉ",
            draftBadge: "BROUILLON",
            occasionsUnit: "Occasions",
            customDaysUnit: "Jours Personnalisés",
            scopeExclusionPrefix: "Limite de couverture : ",
            emailSalutation: "Cher partenaire commercial et précieux client,",
            emailSignOff: "Cordialement,",
            emailCtaPrefix: "🌐 Visitez notre site web",
            langSwitchedMsg: "🌐 Langue du studio mise à jour en Français (FR)."
        },
        ru: {
            subtitle: "Глобальная студия корпоративных праздников · Пост (1080×1080) · Сторис (1080×1920) · HTML-рассылка",
            saveBtn: "💾 Сохранить",
            approvedBadge: "ОДОБРЕНО",
            draftBadge: "ЧЕРНОВИК",
            occasionsUnit: "Событий",
            customDaysUnit: "Особых дат",
            scopeExclusionPrefix: "Ограничение охвата: ",
            emailSalutation: "Уважаемые деловые партнёры и клиенты!",
            emailSignOff: "С уважением,",
            emailCtaPrefix: "🌐 Посетите наш веб-сайт",
            langSwitchedMsg: "🌐 Язык студии переключён на Русский (RU)."
        },
        ar: {
            subtitle: "استوديو التقويم العالمي للمناسبات الرسمية والثقافية · منشور (1080×1080) · قصة (1080×1920) · رسالة بريدية",
            saveBtn: "💾 حفظ",
            approvedBadge: "معتمد",
            draftBadge: "مسودة",
            occasionsUnit: "مناسبة",
            customDaysUnit: "أيام مخصصة",
            scopeExclusionPrefix: "حدود النطاق: ",
            emailSalutation: "شريكنا العزيز وعميلنا الكريم،",
            emailSignOff: "مع خالص التحية والتقدير،",
            emailCtaPrefix: "🌐 تفضلوا بزيارة موقعنا الإلكتروني",
            langSwitchedMsg: "🌐 تم تغيير لغة الاستوديو والمخرجات إلى العربية (AR - RTL)."
        },
        zh: {
            subtitle: "全球节假日与企业文化视觉工作室 · 帖子 (1080×1080) · 快拍 (1080×1920) · HTML 邮件",
            saveBtn: "💾 保存",
            approvedBadge: "已批准",
            draftBadge: "草稿",
            occasionsUnit: "个节日",
            customDaysUnit: "个自定义日",
            scopeExclusionPrefix: "范围说明：",
            emailSalutation: "尊敬的合作伙伴与客户：",
            emailSignOff: "此致 敬礼，",
            emailCtaPrefix: "🌐 访问我们的官方网站",
            langSwitchedMsg: "🌐 工作室与输出语言已切换为中文 (ZH)。"
        },
        ja: {
            subtitle: "グローバル祝日・企業カルチャースタジオ · 投稿 (1080×1080) · ストーリー (1080×1920) · HTMLメール",
            saveBtn: "💾 保存",
            approvedBadge: "承認済み",
            draftBadge: "下書き",
            occasionsUnit: "件の記念日",
            customDaysUnit: "件のカスタム日",
            scopeExclusionPrefix: "対象範囲の注記：",
            emailSalutation: "お取引先様・お客様各位",
            emailSignOff: "敬具",
            emailCtaPrefix: "🌐 公式ウェブサイトを見る",
            langSwitchedMsg: "🌐 スタジオと出力言語を日本語 (JA) に切り替えました。"
        },
        ko: {
            subtitle: "글로벌 공휴일 및 기업 문화 스튜디오 · 포스트 (1080×1080) · 스토리 (1080×1920) · HTML 뉴스레터",
            saveBtn: "💾 저장",
            approvedBadge: "승인됨",
            draftBadge: "초안",
            occasionsUnit: "개 기념일",
            customDaysUnit: "개 맞춤 기념일",
            scopeExclusionPrefix: "지원 범위 안내: ",
            emailSalutation: "소중한 비즈니스 파트너 및 고객 여러분께,",
            emailSignOff: "감사합니다.",
            emailCtaPrefix: "🌐 공식 웹사이트 방문하기",
            langSwitchedMsg: "🌐 스튜디오 및 출력 언어가 한국어(KO)로 변경되었습니다."
        }
    };

    var OCCASION_I18N = {
        "10_kasim": {
            en: { badgeText: "NOVEMBER 10 · ATATÜRK COMMEMORATION DAY", headline: "Remembering Gazi Mustafa Kemal Atatürk with Respect and Gratitude", subline: "On the anniversary of his passing, we commemorate the founder of our Republic, Gazi Mustafa Kemal Atatürk, with eternal respect and gratitude." },
            de: { badgeText: "10. NOVEMBER · GEDENKTAG FÜR ATATÜRK", headline: "Wir gedenken Mustafa Kemal Atatürk mit Respekt und Dankbarkeit", subline: "Zum Jahrestag seines Todes gedenken wir dem Gründer der Republik Türkei, Gazi Mustafa Kemal Atatürk, in tiefer Hochachtung." },
            es: { badgeText: "10 DE NOVIEMBRE · CONMEMORACIÓN DE ATATÜRK", headline: "Recordamos a Mustafa Kemal Atatürk con Respeto y Gratitud", subline: "En el aniversario de su fallecimiento, honramos la memoria del fundador de la República con profundo respeto y gratitud." },
            fr: { badgeText: "10 NOVEMBRE · COMMÉMORATION D'ATATÜRK", headline: "Nous honorons la mémoire de Mustafa Kemal Atatürk avec respect", subline: "À l'occasion de l'anniversaire de sa disparition, nous rendons hommage au fondateur de la République avec respect et gratitude." },
            ru: { badgeText: "10 НОЯБРЯ · ДЕНЬ ПАМЯТИ АТАТЮРКА", headline: "С уважением и благодарностью чтим память Мустафы Кемаля Ататюрка", subline: "В годовщину кончины основателя Турецкой Республики Гази Мустафы Кемаля Ататюрка мы склоняем головы в знак глубокого уважения." },
            ar: { badgeText: "10 نوفمبر · ذكرى مصطفى كمال أتاتورك", headline: "نستذكر غازي مصطفى كمال أتاتورك بكل احترام وامتنان", subline: "في ذكرى رحيله، نستذكر مؤسس الجمهورية غازي مصطفى كمال أتاتورك بفائق التقدير والاحترام والوفاء." },
            zh: { badgeText: "11月10日 · 阿塔图尔克纪念日", headline: "怀着崇高敬意与感恩缅怀穆斯塔法·凯末尔·阿塔图尔克", subline: "值此逝世周年之际，我们怀着无限崇敬与感激之情缅怀共和国缔造者穆斯塔法·凯末尔·阿塔图尔克。" },
            ja: { badgeText: "11月10日 · アタテュルク追悼記念日", headline: "ムスタファ・ケマル・アタテュルクを敬意と感謝とともに偲びます", subline: "建国の父ガジ・ムスタファ・ケマル・アタテュルクの命日にあたり、深い敬意と感謝の意を表します。" },
            ko: { badgeText: "11월 10일 · 아타튀르크 추모기념일", headline: "무스타파 케말 아타튀르크를 존경과 감사의 마음으로 기립니다", subline: "공화국 창건자 무스타파 케말 아타튀르크 서거 주기를 맞아 깊은 존경과 감사의 마음을 표합니다." }
        },
        "29_ekim": {
            en: { badgeText: "OCTOBER 29 · REPUBLIC DAY OF TÜRKIYE", headline: "Happy October 29 Republic Day!", subline: "We proudly celebrate the anniversary of the Republic of Türkiye and honor Gazi Mustafa Kemal Atatürk and all our heroes." },
            de: { badgeText: "29. OKTOBER · TAG DER REPUBLIK", headline: "Herzlichen Glückwunsch zum Tag der Republik am 29. Oktober!", subline: "Wir feiern stolz den Jahrestag der Türkischen Republik und wünschen allen unseren Geschäftspartnern Erfolg und Wohlstand." },
            es: { badgeText: "29 DE OCTUBRE · DÍA DE LA REPÚBLICA", headline: "¡Feliz Día de la República del 29 de Octubre!", subline: "Celebramos con orgullo el aniversario de la República y deseamos éxito continuo a todos nuestros socios comerciales." },
            fr: { badgeText: "29 OCTOBRE · FÊTE DE LA RÉPUBLIQUE", headline: "Joyeuse Fête de la République du 29 Octobre !", subline: "Nous célébrons avec fierté l'anniversaire de la République et adressons nos meilleurs vœux à tous nos partenaires." },
            ru: { badgeText: "29 ОКТЯБРЯ · ДЕНЬ РЕСПУБЛИКИ", headline: "Поздравляем с Днём Республики 29 Октября!", subline: "С гордостью отмечаем годовщину основания Республики и желаем всем нашим деловым партнёрам мира и процветания." },
            ar: { badgeText: "29 أكتوبر · عيد الجمهورية التركية", headline: "كل عام وأنتم بخير بمناسبة عيد الجمهورية!", subline: "نحتفل بكل فخر واعتزاز بذكرى تأسيس الجمهورية ونتمنى لجميع شركائنا وعملائنا دوام التقدم والنجاح." },
            zh: { badgeText: "10月29日 · 土耳其共和国日", headline: "热烈庆祝10月29日共和国日！", subline: "我们自豪地庆祝共和国成立周年，并祝愿所有商业合作伙伴事业蓬勃发展、繁荣昌盛。" },
            ja: { badgeText: "10月29日 · トルコ共和国記念日", headline: "10月29日 共和国記念日おめでとうございます！", subline: "共和国建国記念日を誇りをもって祝い、すべてのビジネスパートナーの皆様のさらなるご発展を心よりお祈り申し上げます。" },
            ko: { badgeText: "10월 29일 · 튀르키예 공화국의 날", headline: "10월 29일 공화국의 날을 진심으로 축하합니다!", subline: "공화국 창건 기념일을 자랑스럽게 기념하며 모든 비즈니스 파트너 여러분의 지속적인 발전과 번영을 기원합니다." }
        },
        "yeni_yil": {
            en: { badgeText: "HAPPY NEW YEAR · SEASON'S GREETINGS", headline: "Wishing You a New Year Filled with Health, Peace and Prosperity", subline: "Thank you for your trust and partnership. May the coming year bring sustainable growth, innovation and new achievements to your organization." },
            de: { badgeText: "FROHES NEUES JAHR · NEUJAHRSGRÜSSE", headline: "Wir wünschen Ihnen ein erfolgreiches, gesundes und glückliches neues Jahr", subline: "Vielen Dank für die vertrauensvolle Zusammenarbeit. Möge das neue Jahr unseren Geschäftspartnern Gesundheit, Frieden und gemeinsamen Erfolg bringen." },
            es: { badgeText: "FELIZ AÑO NUEVO · PRÓSPERO AÑO", headline: "Le deseamos un Año Nuevo lleno de salud, éxito y prosperidad", subline: "Gracias por su confianza y colaboración. Que el nuevo año traiga grandes logros, innovación y bienestar a todo su equipo." },
            fr: { badgeText: "BONNE ANNÉE · MEILLEURS VŒUX", headline: "Nous vous souhaitons une excellente année placée sous le signe de la réussite", subline: "Merci pour votre confiance tout au long de l'année. Que la nouvelle année apporte santé, paix et succès durable à tous nos partenaires." },
            ru: { badgeText: "С НОВЫМ ГОДОМ · КОРПОРАТИВНОЕ ПОЗДРАВЛЕНИЕ", headline: "Желаем здоровья, благополучия и новых успехов в Новом году!", subline: "Благодарим всех наших партнёров и клиентов за доверие. Пусть наступающий год принесёт стабильность, процветание и новые достижения!" },
            ar: { badgeText: "عام سعيد · كل عام وأنتم بخير", headline: "نتمنى لكم عاماً جديداً مليئاً بالصحة والنجاح والازدهار", subline: "نشكر جميع شركائنا وعملائنا الكرام على ثقتهم المتواصلة، ونتمنى أن يحمل العام الجديد المزيد من التقدم والرخاء والنجاح المشترك." },
            zh: { badgeText: "新年快乐 · 万事如意", headline: "祝您新年快乐，身体健康，事业辉煌！", subline: "衷心感谢所有合作伙伴与客户过去一年的信任与支持。愿新的一年为您和您的团队带来健康、平安与卓越成就。" },
            ja: { badgeText: "謹賀新年 · HAPPY NEW YEAR", headline: "皆様のご健康とご繁栄を心よりお祈り申し上げます", subline: "旧年中のご愛顧とご信頼に深く感謝申し上げます。新しい年が皆様にとって飛躍と成功に満ちた一年となりますよう祈念いたします。" },
            ko: { badgeText: "새해 복 많이 받으세요 · HAPPY NEW YEAR", headline: "건강과 행복, 큰 성취가 가득한 희망찬 새해 되시기를 바랍니다", subline: "지난 한 해 보내주신 신뢰와 성원에 깊이 감사드리며, 새해에도 귀사와 모든 파트너분들의 무궁한 발전을 기원합니다." }
        },
        "ramazan_bayrami": {
            en: { badgeText: "EID AL-FITR MUBARAK · WARM WISHES", headline: "Eid Mubarak to You and Your Loved Ones", subline: "May the blessed occasion of Eid al-Fitr bring peace, unity, health and happiness to your family and our business community." },
            de: { badgeText: "EID MUBARAK · GESEGNETES FEST", headline: "Wir wünschen Ihnen und Ihrer Familie ein gesegnetes Fest", subline: "Möge das Fest des Fastenbrechens (Eid al-Fitr) Ihnen, Ihren Liebsten und unseren Geschäftspartnern Frieden, Gesundheit und Freude bringen." },
            es: { badgeText: "EID MUBARAK · FELIZ CELEBRACIÓN", headline: "Le deseamos un feliz y bendecido Eid al-Fitr", subline: "Que esta celebración de unidad y generosidad traiga paz, salud y bienestar a usted, su familia y nuestros socios comerciales." },
            fr: { badgeText: "AÏD MOUBARAK · MEILLEURS VŒUX", headline: "Nous vous souhaitons un excellent Aïd el-Fitr plein de paix", subline: "Que cette fête bénie de partage et de fraternité apporte santé, sérénité et bonheur à vous et à vos proches." },
            ru: { badgeText: "ИД МУБАРАК · УРАЗА-БАЙРАМ", headline: "Поздравляем со светлым праздником Ураза-байрам!", subline: "Пусть этот благословенный праздник единства и добра принесёт мир, крепкое здоровье и благополучие вам и вашим близким." },
            ar: { badgeText: "عيد فطر مبارك · كل عام وأنتم بخير", headline: "عيدكم مبارك وتقبل الله طاعاتكم", subline: "يسرنا أن نتقدم إليكم بأصدق التهاني والتبريكات بمناسبة عيد الفطر المبارك، سائلين الله أن يعيده عليكم بالصحة والسعادة والبركات." },
            zh: { badgeText: "开斋节吉庆 · EID MUBARAK", headline: "祝您与家人开斋节吉庆安康！", subline: "值此温馨祥和的开斋节之际，谨向所有合作伙伴与客户致以诚挚祝贺，祝愿幸福、健康与和平常伴。" },
            ja: { badgeText: "イード・ムバラク · EID AL-FITR", headline: "イード・アル＝フィトルのお祝いを申し上げます", subline: "慈愛と調和の祝祭イード・アル＝フィトルにあたり、皆様とご家族のご健康と平和、さらなるご繁栄をお祈り申し上げます。" },
            ko: { badgeText: "이드 무바라크 · EID AL-FITR", headline: "평화와 축복이 가득한 이드 알피트르 보내시길 바랍니다", subline: "나눔과 화합의 명절 이드 알피트르를 맞아 모든 비즈니스 파트너와 가족분들께 건강과 행복이 가득하기를 기원합니다." }
        },
        "kurban_bayrami": {
            en: { badgeText: "EID AL-ADHA MUBARAK · BLESSED HOLIDAY", headline: "Wishing You a Peaceful and Blessed Eid al-Adha", subline: "May Eid al-Adha, the symbol of solidarity and sharing, bring peace, health and prosperity to all humanity and our valued partners." },
            de: { badgeText: "EID AL-ADHA MUBARAK · OPFERFEST", headline: "Ein friedvolles und gesegnetes Opferfest für Sie und Ihre Familie", subline: "Möge dieses Fest der Solidarität und des Teilens unseren Partnern und Kunden Gesundheit, Frieden und Wohlstand schenken." },
            es: { badgeText: "EID AL-ADHA MUBARAK · FELICES FIESTAS", headline: "Mis mejores deseos de paz y bienestar en Eid al-Adha", subline: "Que el espíritu de solidaridad y fraternidad de Eid al-Adha colme de salud, paz y prosperidad a todos nuestros colaboradores." },
            fr: { badgeText: "AÏD EL-ADHA MOUBARAK · BONNE FÊTE", headline: "Nos vœux les plus chaleureux pour l'Aïd el-Adha", subline: "Symbole de partage et de solidarité, que l'Aïd el-Adha apporte paix, santé et prospérité à tous nos partenaires." },
            ru: { badgeText: "КУРБАН-БАЙРАМ · БЛАГОСЛОВЕННОГО ПРАЗДНИКА", headline: "Желаем мира, добра и благополучия в праздник Курбан-байрам!", subline: "Пусть праздник милосердия и взаимопомощи Курбан-байрам принесёт вашим семьям и бизнесу процветание, здоровье и гармонию." },
            ar: { badgeText: "عيد أضحى مبارك · عساكم من عواده", headline: "أطيب التهاني بمناسبة عيد الأضحى المبارك", subline: "بمناسبة حلول عيد الأضحى المبارك، نبعث إليكم وإلى عائلاتكم الكريمة بأطيب الأمنيات بموفور الصحة والسلام والازدهار." },
            zh: { badgeText: "宰牲节吉庆 · EID AL-ADHA", headline: "诚挚祝愿您古尔邦节平安吉祥！", subline: "愿象征分享、友爱与团结的古尔邦节为我们所有的合作伙伴与客户带来和平、健康与丰硕成果。" },
            ja: { badgeText: "イード・アル＝アドハー · EID MUBARAK", headline: "イード・アル＝アドハー（犠牲祭）のお祝いを申し上げます", subline: "連帯と分かち合いの象徴であるイード・アル＝アドハーが、皆様に平和と健康、そして豊かな繁栄をもたらしますように。" },
            ko: { badgeText: "이드 알 아드하 무바라크 · EID AL-ADHA", headline: "이드 알 아드하를 맞아 평화와 행복을 기원합니다", subline: "나눔과 연대의 상징인 이드 알 아드하 명절이 모든 파트너 여러분께 건강과 평화, 번영을 가져다주기를 바랍니다." }
        },
        "cn_spring_festival": {
            zh: { badgeText: "新春快乐 · 春节吉祥", headline: "恭贺新春，祝愿新的一年事业腾飞、阖家安康！", subline: "值此新春佳节之际，衷心感谢亚太及全球合作伙伴的鼎力支持，祝愿新的一年合作共赢、万事兴隆！" },
            ja: { badgeText: "春節のお祝い · LUNAR NEW YEAR", headline: "旧正月（春節）のご挨拶とさらなるご発展をお祈り申し上げます", subline: "アジア太平洋地域のすべてのパートナー様・お取引先様に、幸福と繁栄に満ちた新年の門出をお祝い申し上げます。" },
            ko: { badgeText: "설날 및 춘절 축하 인사 · LUNAR NEW YEAR", headline: "희망찬 음력 새해, 풍요와 성공이 가득하시길 기원합니다", subline: "아시아 태평양 및 글로벌 파트너 여러분께 깊은 감사를 드리며 새해에도 변함없는 번영과 건승을 기원합니다." },
            ar: { badgeText: "رأس السنة القمرية · مهرجان الربيع", headline: "أطيب التمنيات بالنجاح والازدهار في العام القمري الجديد", subline: "نتقدم بأحر التهاني لجميع شركائنا التجاريين بمناسبة مهرجان الربيع ورأس السنة القمرية الجديدة." }
        }
    };

    function getLanguageMeta(lang) {
        var code = String(lang || state.language || "tr").toLowerCase();
        return LANGUAGE_META[code] || LANGUAGE_META.tr;
    }

    function getUiStrings(lang) {
        var code = String(lang || state.language || "tr").toLowerCase();
        return UI_I18N[code] || UI_I18N.tr;
    }

    function getLocalizedOccasionTexts(occ, lang) {
        if (!occ) return { badgeText: "", headline: "", subline: "", caption: "" };
        var code = String(lang || state.language || "tr").toLowerCase();
        if (code === "tr") {
            return {
                badgeText: occ.badgeText,
                headline: occ.headline,
                subline: occ.subline,
                caption: occ.caption
            };
        }
        var specific = (OCCASION_I18N[occ.id] && OCCASION_I18N[occ.id][code]) ? OCCASION_I18N[occ.id][code] : null;
        if (specific) {
            return {
                badgeText: specific.badgeText || occ.badgeText,
                headline: specific.headline || occ.headline,
                subline: specific.subline || occ.subline,
                caption: specific.caption || (specific.headline + "\n\n" + specific.subline + "\n\n#" + occ.id.replace(/_/g, ""))
            };
        }

        var dateStr = (state.dateOverrides && state.dateOverrides[occ.id]) || occ.dateLabel || "";
        var templates = {
            en: {
                badgeText: (dateStr ? dateStr.toUpperCase() + " · " : "") + "CORPORATE GREETING",
                headline: "Warm Wishes on " + occ.name,
                subline: "We extend our sincere congratulations and best wishes to all our valued business partners and clients on the occasion of " + occ.name + "."
            },
            de: {
                badgeText: (dateStr ? dateStr.toUpperCase() + " · " : "") + "FEIERTAGSGRUSS",
                headline: "Herzliche Grüße zum Anlass: " + occ.name,
                subline: "Wir übermitteln allen unseren geschätzten Geschäftspartnern und Kunden die besten Wünsche zu " + occ.name + " und freuen uns auf die weitere Zusammenarbeit."
            },
            es: {
                badgeText: (dateStr ? dateStr.toUpperCase() + " · " : "") + "SALUDO CORPORATIVO",
                headline: "Nuestros mejores deseos en " + occ.name,
                subline: "Enviamos nuestras más sinceras felicitaciones a todos nuestros socios comerciales y clientes con motivo de " + occ.name + "."
            },
            fr: {
                badgeText: (dateStr ? dateStr.toUpperCase() + " · " : "") + "MESSAGE OFFICIEL",
                headline: "Nos vœux chaleureux à l'occasion de " + occ.name,
                subline: "Nous adressons nos sincères félicitations et nos meilleurs vœux de réussite à l'ensemble de nos partenaires et clients pour " + occ.name + "."
            },
            ru: {
                badgeText: (dateStr ? dateStr.toUpperCase() + " · " : "") + "КОРПОРАТИВНОЕ ПОЗДРАВЛЕНИЕ",
                headline: "Сердечно поздравляем: " + occ.name,
                subline: "Направляем самые тёплые поздравления и пожелания благополучия всем нашим деловым партнёрам и клиентам по случаю " + occ.name + "."
            },
            ar: {
                badgeText: (dateStr ? dateStr + " · " : "") + "تهنئة رسمية للمؤسسات",
                headline: "أطيب التهاني والتبريكات بمناسبة " + occ.name,
                subline: "يسرنا أن نتقدم بأصدق التهاني وأطيب الأمنيات لجميع شركائنا وعملائنا الكرام بمناسبة " + occ.name + "، متمنين لكم دوام التوفيق والازدهار."
            },
            zh: {
                badgeText: (dateStr ? dateStr + " · " : "") + "企业节日贺词",
                headline: "诚挚祝贺：" + occ.name,
                subline: "值此佳节之际，我们谨向所有尊贵的商业合作伙伴与客户致以最诚挚的问候，祝愿双方合作稳步发展、共创辉煌。"
            },
            ja: {
                badgeText: (dateStr ? dateStr + " · " : "") + "ご挨拶・祝賀メッセージ",
                headline: occ.name + " にあたり心よりお祝い申し上げます",
                subline: "日頃より格別のご厚情を賜り厚く御礼申し上げます。すべてのパートナー様・お取引先様のますますのご発展とご健勝をお祈りいたします。"
            },
            ko: {
                badgeText: (dateStr ? dateStr + " · " : "") + "기업 기념일 축하 메시지",
                headline: occ.name + " 기념일을 진심으로 축하합니다",
                subline: "언제나 함께해 주시는 소중한 비즈니스 파트너 및 고객 여러분께 깊이 감사드리며, 건강과 지속적인 번영을 기원합니다."
            }
        };
        var tpl = templates[code] || templates.en;
        return {
            badgeText: tpl.badgeText,
            headline: tpl.headline,
            subline: tpl.subline,
            caption: tpl.headline + "\n\n" + tpl.subline + "\n\n#" + occ.id.replace(/_/g, "")
        };
    }

    var isEnPage = document.documentElement.lang === "en";
    var state = {
        language: isEnPage ? "en" : "tr",
        lang: isEnPage ? "en" : "tr",
        secondaryLanguage: "",
        activeCountry: "TR",
        activeSubdivision: "ALL",
        tradeCountries: ["TR"],
        confirmedOccasions: [],
        customOccasions: [],
        occasionId: "10_kasim",
        categoryFilter: "all",
        layoutStyle: "prestige",
        colorMode: "occasion",
        approvalStatus: "draft",
        approvedAt: "",
        dateOverride: "",
        badgeText: OCCASIONS[0].badgeText,
        sector: isEnPage ? "Engineering, Manufacturing & Technology" : "Mühendislik, Üretim & Teknoloji",
        headline: OCCASIONS[0].headline,
        subline: OCCASIONS[0].subline,
        caption: OCCASIONS[0].caption,
        company: isEnPage ? "Acme Technology & Engineering Corp." : "Örnek Teknoloji & Mühendislik A.Ş.",
        handle: isEnPage ? "@acmetechnology" : "@ornekteknoloji",
        primaryColor: "#172e49",
        accentColor: "#e7b52e",
        website: isEnPage ? "www.acmetechnology.com" : "www.ornekteknoloji.com.tr",
        phone: "+90 212 555 00 00",
        email: "",
        logoDataUrl: "",
        bgDataUrl: "",
        theme: "auto",
        customOverrides: {},
        dateOverrides: {}
    };

    var logoImg = null;
    var bgImg = null;

    function $(id) {
        return document.getElementById(id);
    }

    /**
     * Deterministic HTML escaping to prevent DOM XSS in email preview & UI.
     */
    function escHtml(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    /**
     * Strict URL sanitizer blocking javascript:, data:, vbscript:, file: schemes.
     */
    function safeUrl(raw) {
        var s = String(raw == null ? "" : raw).trim();
        if (!s) return "https://example.com";
        if (/^(javascript|data|vbscript|file):/i.test(s)) return "#";
        if (/[<>"'\s]/.test(s)) return "#";
        if (/^https?:\/\//i.test(s)) return escHtml(s);
        return "https://" + escHtml(s.replace(/^\/+/, ""));
    }

    /**
     * Resolve localized WordPress config object (supports awosocialWpConfig and legacy AWOSOCIAL_CONFIG).
     */
    function getWpConfig() {
        return window.awosocialWpConfig || window.AWOSOCIAL_CONFIG || null;
    }


    function getCapabilities() {
        var cfg = getWpConfig();
        if (cfg && cfg.capabilities) {
            return cfg.capabilities;
        }
        return {
            scope: "local",
            subdivision_holidays: true,
            max_custom_occasions: 200,
            max_active_trade_countries: 50,
            allowed_languages: SUPPORTED_LANGUAGES.slice(),
            bilingual_output: true,
            export_banner_600: true
        };
    }

    function getAllowedLanguages() {
        var cap = getCapabilities();
        if (Array.isArray(cap.allowed_languages) && cap.allowed_languages.length) {
            return cap.allowed_languages;
        }
        return SUPPORTED_LANGUAGES.slice();
    }

    function isBilingualAllowed() {
        return true;
    }

    function getCalendarEngine() {
        var cfg = getWpConfig();
        return (cfg && cfg.calendarEngine) ? cfg.calendarEngine : null;
    }

    function resolveVerificationClass(occ) {
        if (!occ) return "VERIFIED_FIXED";
        if (occ.verificationClass) return occ.verificationClass;
        var ce = getCalendarEngine();
        if (ce && ce.occasionsCatalog && ce.occasionsCatalog[occ.id] && ce.occasionsCatalog[occ.id].verificationClass) {
            return ce.occasionsCatalog[occ.id].verificationClass;
        }
        if (occ.confidence === "lunar_hijri_variable") return "VARIABLE_REQUIRES_CONFIRMATION";
        if (occ.confidence === "nth_weekday") return "VERIFIED_RULE";
        if (occ.confidence === "campaign_variable") return "USER_CUSTOM_UNVERIFIED";
        return "VERIFIED_FIXED";
    }

    function getAllOccasions() {
        var list = OCCASIONS.slice();
        if (Array.isArray(state.customOccasions)) {
            state.customOccasions.forEach(function (co) {
                if (!co || !co.id || !co.title) return;
                list.push({
                    id: co.id,
                    cat: "global",
                    country: state.activeCountry || "TR",
                    region: isEnPage ? "Company Custom" : "Kuruma Özel",
                    confidence: "campaign_variable",
                    verificationClass: "USER_CUSTOM_UNVERIFIED",
                    source: isEnPage ? "User / Company Custom Definition (Corporate Calendar)" : "Kullanıcı / Şirket Özel Tanımı (Kurumsal Takvim)",
                    lastVerified: co.updatedAt || "2026-01-15",
                    uncertaintyNote: isEnPage ? "This special occasion is defined by your organization (USER_CUSTOM_UNVERIFIED); independent of official holiday calendars." : "Bu özel gün kurumunuz tarafından tanımlanmıştır (USER_CUSTOM_UNVERIFIED); resmî tatil takvimlerinden bağımsızdır.",
                    icon: "🏢",
                    name: co.title,
                    dateLabel: co.dateLabel || (isEnPage ? "Custom Date" : "Özel Tarih"),
                    badgeText: co.badge || ((isEnPage ? "CORPORATE SPECIAL DAY · " : "KURUMSAL ÖZEL GÜN · ") + String(co.dateLabel || "").toUpperCase()),
                    headline: co.headline || co.title,
                    subline: co.subline || (isEnPage ? ("As the " + state.company + " family, we proudly celebrate " + co.title + ".") : (state.company + " ailesi olarak " + co.title + " gününü gururla kutluyoruz.")),
                    caption: isEnPage ? ("✨ As " + state.company + ", we share the joy of " + co.title + " with all our stakeholders! 🤝🏢\n\n#Corporate #" + String(co.id).replace(/[^a-zA-Z0-9]/g, "")) : ("✨ " + state.company + " olarak " + co.title + " coşkusunu tüm paydaşlarımızla paylaşıyoruz! 🤝🏢\n\n#Kurumsal #" + String(co.id).replace(/[^a-zA-Z0-9]/g, "")),
                    bg1: "#0f2034",
                    bg2: "#1d3d61",
                    accent: "#e7b52e",
                    motif: "handshake_corp"
                });
            });
        }
        return list;
    }

    function showStatus(msg, isError) {
        var box = $("aso-status");
        if (!box) return;
        box.textContent = msg;
        box.style.color = isError ? "#f43f5e" : "";
    }

    function getActiveOccasion() {
        var all = getAllOccasions();
        for (var i = 0; i < all.length; i++) {
            if (all[i].id === state.occasionId) {
                return all[i];
            }
        }
        return all[0];
    }

    function setApprovalStatus(status) {
        state.approvalStatus = status === "approved" ? "approved" : "draft";
        state.approvedAt = state.approvalStatus === "approved" ? new Date().toISOString() : "";
        var cb = $("aso-approve-checkbox");
        var badge = $("aso-approval-badge");
        var desc = $("aso-approval-desc");
        var ui = getUiStrings(state.language);
        if (cb) cb.checked = state.approvalStatus === "approved";
        if (badge) {
            badge.className = "aso-approval-badge " + state.approvalStatus;
            badge.textContent = state.approvalStatus === "approved"
                ? ui.approvedBadge
                : ui.draftBadge;
        }
        if (desc) {
            var occ = getActiveOccasion();
            if (state.approvalStatus === "approved") {
                desc.textContent = (document.documentElement.lang === 'en' ? "Content and date are approved by admin. High resolution is ready for export and database registration." : "İçerik ve tarih yönetici tarafından onaylandı. Yüksek çözünürlüklü dışa aktarım ve veritabanı kaydı için hazır.");
            } else if (occ && occ.uncertaintyNote) {
                desc.textContent = (document.documentElement.lang === 'en' ? "Variable Date special day: Please confirm the visual preview and date tag after confirming." : "⚠️ Değişken tarihli özel gün: Lütfen görsel önizlemesini ve tarih etiketini doğruladıktan sonra onaylayın.");
            } else {
                desc.textContent = (document.documentElement.lang === 'en' ? "Confirm visual preview, date information and after checking company communication strip." : "Görsel önizlemesini, tarih bilgisini ve şirket iletişim şeridini kontrol ettikten sonra onaylayın.");
            }
        }
    }

    function renderCountryAndSubdivisionControls() {
        var cap = getCapabilities();
        var ce = getCalendarEngine();
        var ui = getUiStrings(state.language);
        var planBadge = $("aso-plan-badge");
        if (planBadge) {
            planBadge.textContent = "STUDIO 2.2.0";
        }

        var allowedLangs = getAllowedLanguages();
        var langSel = $("aso-lang-select");
        if (langSel) {
            Array.prototype.slice.call(langSel.options).forEach(function (opt) {
                var isAllowed = allowedLangs.indexOf(opt.value) !== -1;
                opt.disabled = !isAllowed;
            });
            if (allowedLangs.indexOf(state.language) === -1) {
                state.language = isEnPage ? "en" : "tr";
            }
            state.lang = state.language;
            langSel.value = state.language;
        }

        var secLangSel = $("aso-secondary-lang-select");
        if (secLangSel) {
            secLangSel.disabled = false;
            Array.prototype.slice.call(secLangSel.options).forEach(function (opt) {
                opt.disabled = Boolean(opt.value && opt.value === state.language);
            });
            if (state.secondaryLanguage === state.language) {
                state.secondaryLanguage = "";
            }
            secLangSel.value = state.secondaryLanguage || "";
        }

        var cSel = $("aso-country-select");
        if (cSel) {
            cSel.value = state.activeCountry || "TR";
        }

        var countriesMap = (ce && ce.countriesCatalog) ? ce.countriesCatalog : null;
        var cMeta = (countriesMap && countriesMap[state.activeCountry]) ? countriesMap[state.activeCountry] : null;
        var hasSub = cMeta ? !!cMeta.hasSubdivisions : (["DE", "GB", "US", "ES", "CH"].indexOf(state.activeCountry) !== -1);

        var subSel = $("aso-subdivision-select");
        var subBadge = $("aso-subdivision-scope-badge");
        var provBadge = $("aso-provider-scope-badge");

        if (subSel) {
            subSel.innerHTML = "";
            if (!hasSub) {
                var optNat = document.createElement("option");
                optNat.value = "ALL";
                optNat.textContent = (document.documentElement.lang === 'en' ? "National Coverage (Alt Zone No Difference)" : "Ulusal Kapsam (Alt Bölge Farkı Yok)");
                subSel.appendChild(optNat);
                subSel.disabled = true;
                state.activeSubdivision = "ALL";
            } else {
                subSel.disabled = false;
                var subs = (cMeta && cMeta.subdivisions) ? cMeta.subdivisions : { ALL: "Ulusal Genel (ALL)" };
                Object.keys(subs).forEach(function (code) {
                    var o = document.createElement("option");
                    o.value = code;
                    o.textContent = subs[code];
                    if (code === state.activeSubdivision) o.selected = true;
                    subSel.appendChild(o);
                });
            }
        }

        if (subBadge) {
            subBadge.textContent = (cMeta && cMeta.subdivisionNotice)
                ? cMeta.subdivisionNotice
                : (hasSub ? (document.documentElement.lang === 'en' ? "Regional / State Based Holiday Scope (ISO 3166-2)" : "Bölgesel / Eyalet Bazlı Tatil Kapsamı (ISO 3166-2)") : (document.documentElement.lang === 'en' ? "National Coverage (Alt Zone No Difference)" : "Ulusal Kapsam (Alt Bölge Farkı Yok)"));
        }

        if (provBadge) {
            provBadge.textContent = (document.documentElement.lang === 'en'
                ? "Data Provider: Built-in Verified Calendar Package (100% Local)"
                : "Veri Sağlayıcı: Yerleşik Doğrulanmış Takvim Paketi (%100 Yerel)");
        }

        var quotaEl = $("aso-custom-occ-quota");
        if (quotaEl) {
            var maxCustom = cap.max_custom_occasions || 200;
            var currentCount = Array.isArray(state.customOccasions) ? state.customOccasions.length : 0;
            quotaEl.textContent = currentCount + " / " + maxCustom + " " + ui.customDaysUnit;
        }

        var unsupBadge = $("aso-unsupported-scope-badge");
        if (unsupBadge) {
            var unsupText = (cMeta && cMeta.unsupportedScope) ? cMeta.unsupportedScope : "";
            if (unsupText) {
                unsupBadge.textContent = "ℹ️ " + ui.scopeExclusionPrefix + unsupText;
                unsupBadge.classList.remove("hidden");
            } else {
                unsupBadge.textContent = "";
                unsupBadge.classList.add("hidden");
            }
        }
    }

    function applyUiLanguage() {
        var allowedLangs = getAllowedLanguages();
        if (allowedLangs.indexOf(state.language) === -1) {
            state.language = "tr";
        }
        var lMeta = getLanguageMeta(state.language);
        var ui = getUiStrings(state.language);
        var root = $("awosocial-root");
        if (root) {
            root.setAttribute("data-lang", lMeta.code);
            root.setAttribute("data-script", lMeta.script);
            root.setAttribute("dir", lMeta.dir);
        }
        if ($("aso-lang-select")) $("aso-lang-select").value = lMeta.code;
        if ($("aso-secondary-lang-select")) {
            $("aso-secondary-lang-select").value = isBilingualAllowed() ? (state.secondaryLanguage || "") : "";
        }

        var subTitle = $("aso-subtitle");
        if (subTitle) {
            subTitle.textContent = ui.subtitle;
        }
        var saveBtn = $("aso-save-wp");
        if (saveBtn) {
            saveBtn.textContent = ui.saveBtn;
        }
        var statusBadge = $("aso-approval-badge");
        if (statusBadge) {
            statusBadge.textContent = state.approvalStatus === "approved"
                ? ui.approvedBadge
                : ui.draftBadge;
        }
    }

    function renderDateMetaBox() {
        var occ = getActiveOccasion();
        if (!occ) return;

        var countryEl = $("aso-meta-country");
        var confEl = $("aso-meta-confidence");
        var sourceEl = $("aso-meta-source");
        var warnEl = $("aso-date-warning");
        var varRow = $("aso-variable-confirm-row");
        var varCb = $("aso-confirm-variable-date");

        var vClass = resolveVerificationClass(occ);

        if (countryEl) {
            countryEl.textContent = (document.documentElement.lang === 'en' ? "Country/Female: " : "Ülke/Kapsam: ") + (occ.country || state.activeCountry || "TR") + (occ.region && occ.region !== "ALL" ? " (" + occ.region + ")" : "");
        }
        if (confEl) {
            var isVar = vClass === "VARIABLE_REQUIRES_CONFIRMATION" || vClass === "USER_CUSTOM_UNVERIFIED";
            confEl.className = "aso-meta-pill" + (isVar ? " warn" : "");
            confEl.setAttribute("data-verify-class", vClass);
            if (state.dateOverride) {
                confEl.textContent = vClass + (document.documentElement.lang === 'en' ? " · Fixed by User (" : " · Kullanıcı Tarafından Düzeltildi (") + state.dateOverride + ")";
            } else if (vClass === "VERIFIED_FIXED") {
                confEl.textContent = (document.documentElement.lang === 'en' ? "VERIFIED_FIXED · Verified Fixed Date (" : "VERIFIED_FIXED · Doğrulanmış Sabit Tarih (") + occ.dateLabel + ")";
            } else if (vClass === "VERIFIED_RULE") {
                confEl.textContent = (document.documentElement.lang === 'en' ? "VERIFIED_RULE · Ruled Date (" : "VERIFIED_RULE · Kurallı Hesaplanan Tarih (") + occ.dateLabel + ")";
            } else if (vClass === "USER_CUSTOM_UNVERIFIED") {
                confEl.textContent = (document.documentElement.lang === 'en' ? "USER_CUSTOM_UNVERIFIED · Institution Specific Definition (" : "USER_CUSTOM_UNVERIFIED · Kuruma Özel Tanım (") + occ.dateLabel + ")";
            } else {
                confEl.textContent = (document.documentElement.lang === 'en' ? "BLE_REQUIRES_CONFIRMATION · Variable / Hicri Date (" : "VARIABLE_REQUIRES_CONFIRMATION · Değişken / Hicri Tarih (") + occ.dateLabel + ")";
            }
        }
        if (sourceEl) {
            sourceEl.textContent = (document.documentElement.lang === 'en' ? "Source: " : "Kaynak: ") + (occ.source || (document.documentElement.lang === 'en' ? "Built-in Calendar" : "Yerleşik Takvim")) + (document.documentElement.lang === 'en' ? " · Verification: " : " · Doğrulama: ") + (occ.lastVerified || "2026-01-15");
        }
        if (warnEl) {
            if (occ.uncertaintyNote) {
                warnEl.textContent = "⚠️ " + occ.uncertaintyNote;
                warnEl.classList.remove("hidden");
            } else {
                warnEl.textContent = "";
                warnEl.classList.add("hidden");
            }
        }
        if (varRow && varCb) {
            if (vClass === "VARIABLE_REQUIRES_CONFIRMATION") {
                varRow.classList.remove("hidden");
                varCb.checked = Array.isArray(state.confirmedOccasions) && state.confirmedOccasions.indexOf(occ.id) !== -1;
            } else {
                varRow.classList.add("hidden");
                varCb.checked = false;
            }
        }
    }

    function createAutoEmblemDataUrl(companyName, primaryHex, accentHex) {
        var c = document.createElement("canvas");
        c.width = 240;
        c.height = 240;
        var ctx = c.getContext("2d");

        var words = String(companyName || "AWO").trim().split(/\s+/);
        var initials = (words[0] ? words[0][0] : "A") + (words[1] ? words[1][0] : (words[0] && words[0][1] ? words[0][1] : "W"));
        initials = initials.toUpperCase();

        var grad = ctx.createLinearGradient(0, 0, 240, 240);
        grad.addColorStop(0, primaryHex || "#172e49");
        grad.addColorStop(1, "#0a1422");

        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
            ctx.roundRect(16, 16, 208, 208, 48);
        } else {
            ctx.rect(16, 16, 208, 208);
        }
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = accentHex || "#e7b52e";
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "900 84px 'Segoe UI', Inter, Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(initials, 120, 124);

        return c.toDataURL("image/png");
    }

    function loadLogoImage(dataUrl, cb) {
        if (!dataUrl) {
            logoImg = null;
            if (cb) cb();
            return;
        }
        var img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = function () {
            logoImg = img;
            if (cb) cb();
        };
        img.onerror = function () {
            logoImg = null;
            if (cb) cb();
        };
        img.src = dataUrl;
    }

    function loadBgImage(dataUrl, cb) {
        if (!dataUrl) {
            bgImg = null;
            if (cb) cb();
            return;
        }
        var img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = function () {
            bgImg = img;
            if (cb) cb();
        };
        img.onerror = function () {
            bgImg = null;
            if (cb) cb();
        };
        img.src = dataUrl;
    }

    function renderOccasionSelector() {
        var sel = $("aso-occasion-select");
        var grid = $("aso-occasion-grid");
        var countPill = $("aso-occasion-count");
        if (!sel || !grid) return;

        var allList = getAllOccasions();
        var filtered = allList.filter(function (o) {
            if (state.categoryFilter !== "all" && o.cat !== state.categoryFilter) {
                return false;
            }
            if (o.country === "GLOBAL" || o.country === "TR / MENA" || String(o.country || "").indexOf(state.activeCountry || "TR") !== -1) {
                return true;
            }
            return o.id === state.occasionId;
        });

        if (!filtered.length) {
            filtered = allList;
        }

        if (countPill) {
            var ui = getUiStrings(state.language);
            countPill.textContent = filtered.length + " " + ui.occasionsUnit;
        }

        sel.innerHTML = "";
        grid.innerHTML = "";

        filtered.forEach(function (occ) {
            var effectiveDate = (state.dateOverrides && state.dateOverrides[occ.id]) || occ.dateLabel;

            var opt = document.createElement("option");
            opt.value = occ.id;
            opt.textContent = occ.icon + " " + occ.name + " (" + effectiveDate + ")";
            if (occ.id === state.occasionId) opt.selected = true;
            sel.appendChild(opt);

            var card = document.createElement("button");
            card.type = "button";
            card.className = "aso-occ-card" + (occ.id === state.occasionId ? " active" : "");

            var titleEl = document.createElement("strong");
            titleEl.textContent = occ.icon + " " + occ.name;

            var subEl = document.createElement("small");
            subEl.textContent = effectiveDate + " · " + (occ.country || "TR");

            card.appendChild(titleEl);
            card.appendChild(subEl);

            card.addEventListener("click", function () {
                selectOccasion(occ.id, true);
            });
            grid.appendChild(card);
        });
    }

    function saveCurrentOccasionOverrideIntoMap() {
        if (!state.occasionId) return;
        if (!state.customOverrides || typeof state.customOverrides !== "object") {
            state.customOverrides = {};
        }
        var existing = state.customOverrides[state.occasionId];
        var byLang = (existing && existing.byLang && typeof existing.byLang === "object") ? existing.byLang : {};
        var langKey = state.language || "tr";
        byLang[langKey] = {
            badge: state.badgeText || "",
            headline: state.headline || "",
            subline: state.subline || "",
            caption: state.caption || ""
        };
        state.customOverrides[state.occasionId] = {
            badge: state.badgeText || "",
            headline: state.headline || "",
            subline: state.subline || "",
            caption: state.caption || "",
            dateLabel: state.dateOverride || "",
            byLang: byLang
        };
        if (!state.dateOverrides || typeof state.dateOverrides !== "object") {
            state.dateOverrides = {};
        }
        if (state.dateOverride) {
            state.dateOverrides[state.occasionId] = state.dateOverride;
        } else {
            delete state.dateOverrides[state.occasionId];
        }
    }

    function loadOccasionTextsForActiveLanguage(occ) {
        if (!occ) return;
        var savedOv = (state.customOverrides && state.customOverrides[occ.id]) || null;
        var savedDate = (state.dateOverrides && state.dateOverrides[occ.id]) || (savedOv && savedOv.dateLabel) || "";
        state.dateOverride = savedDate;

        var langKey = state.language || "tr";
        var langOv = (savedOv && savedOv.byLang && savedOv.byLang[langKey]) ? savedOv.byLang[langKey] : null;
        var localized = getLocalizedOccasionTexts(occ, langKey);

        if (langOv && (langOv.badge || langOv.headline || langOv.subline || langOv.caption)) {
            state.badgeText = langOv.badge || localized.badgeText;
            state.headline = langOv.headline || localized.headline;
            state.subline = langOv.subline || localized.subline;
            state.caption = langOv.caption || localized.caption;
        } else if (langKey === "tr" && savedOv && (!savedOv.byLang || Object.keys(savedOv.byLang).length === 0)) {
            state.badgeText = savedOv.badge || localized.badgeText;
            state.headline = savedOv.headline || localized.headline;
            state.subline = savedOv.subline || localized.subline;
            state.caption = savedOv.caption || localized.caption;
        } else {
            state.badgeText = localized.badgeText;
            state.headline = localized.headline;
            state.subline = localized.subline;
            state.caption = localized.caption;
        }
    }

    function getSecondaryGreetingBundle(occ) {
        if (!occ || !isBilingualAllowed() || !state.secondaryLanguage || state.secondaryLanguage === state.language) {
            return null;
        }
        var secCode = String(state.secondaryLanguage).toLowerCase();
        var secMeta = getLanguageMeta(secCode);
        var savedOv = (state.customOverrides && state.customOverrides[occ.id]) || null;
        var langOv = (savedOv && savedOv.byLang && savedOv.byLang[secCode]) ? savedOv.byLang[secCode] : null;
        var loc = getLocalizedOccasionTexts(occ, secCode);
        return {
            code: secCode,
            dir: secMeta.dir,
            script: secMeta.script,
            fontFamily: secMeta.fontFamily,
            badgeText: (langOv && langOv.badge) ? langOv.badge : loc.badgeText,
            headline: (langOv && langOv.headline) ? langOv.headline : loc.headline,
            subline: (langOv && langOv.subline) ? langOv.subline : loc.subline
        };
    }

    function selectOccasion(id, loadSavedOrDefaultTexts) {
        state.occasionId = id;
        var occ = getActiveOccasion();
        if (loadSavedOrDefaultTexts && occ) {
            loadOccasionTextsForActiveLanguage(occ);
            syncInputsFromState();
        }
        setApprovalStatus("draft");
        renderCountryAndSubdivisionControls();
        renderDateMetaBox();
        renderOccasionSelector();
        renderAllOutputs();
    }

    function syncInputsFromState() {
        if ($("aso-country-select")) $("aso-country-select").value = state.activeCountry || "TR";
        if ($("aso-layout-style")) $("aso-layout-style").value = state.layoutStyle;
        if ($("aso-color-mode")) $("aso-color-mode").value = state.colorMode;
        if ($("aso-date-override")) $("aso-date-override").value = state.dateOverride || "";
        if ($("aso-badge-text")) $("aso-badge-text").value = state.badgeText;
        if ($("aso-sector")) $("aso-sector").value = state.sector;
        if ($("aso-headline")) $("aso-headline").value = state.headline;
        if ($("aso-subline")) $("aso-subline").value = state.subline;
        if ($("aso-caption")) $("aso-caption").value = state.caption;
        if ($("aso-company")) $("aso-company").value = state.company;
        if ($("aso-handle")) $("aso-handle").value = state.handle;
        if ($("aso-primary-color")) $("aso-primary-color").value = state.primaryColor;
        if ($("aso-accent-color")) $("aso-accent-color").value = state.accentColor;
        if ($("aso-website")) $("aso-website").value = state.website;
        if ($("aso-phone")) $("aso-phone").value = state.phone;
        if ($("aso-theme")) $("aso-theme").value = state.theme || "auto";
        if ($("aso-lang-select")) $("aso-lang-select").value = state.language || "tr";
        if ($("aso-secondary-lang-select")) {
            $("aso-secondary-lang-select").value = isBilingualAllowed() ? (state.secondaryLanguage || "") : "";
        }
        var root = $("awosocial-root");
        if (root) root.setAttribute("data-theme", state.theme || "auto");
        applyUiLanguage();
    }

    function readInputsIntoState() {
        if ($("aso-country-select")) state.activeCountry = $("aso-country-select").value || "TR";
        if ($("aso-subdivision-select") && !$("aso-subdivision-select").disabled) {
            state.activeSubdivision = $("aso-subdivision-select").value || "ALL";
        }
        if ($("aso-lang-select")) state.language = $("aso-lang-select").value || "tr";
        if ($("aso-secondary-lang-select") && !$("aso-secondary-lang-select").disabled) {
            state.secondaryLanguage = $("aso-secondary-lang-select").value || "";
        } else {
            state.secondaryLanguage = "";
        }
        if ($("aso-layout-style")) state.layoutStyle = $("aso-layout-style").value;
        if ($("aso-color-mode")) state.colorMode = $("aso-color-mode").value;
        if ($("aso-date-override")) state.dateOverride = $("aso-date-override").value.trim();
        if ($("aso-badge-text")) state.badgeText = $("aso-badge-text").value;
        if ($("aso-sector")) state.sector = $("aso-sector").value;
        if ($("aso-headline")) state.headline = $("aso-headline").value;
        if ($("aso-subline")) state.subline = $("aso-subline").value;
        if ($("aso-caption")) state.caption = $("aso-caption").value;
        if ($("aso-company")) state.company = $("aso-company").value;
        if ($("aso-handle")) state.handle = $("aso-handle").value;
        if ($("aso-primary-color")) state.primaryColor = $("aso-primary-color").value;
        if ($("aso-accent-color")) state.accentColor = $("aso-accent-color").value;
        if ($("aso-website")) state.website = $("aso-website").value;
        if ($("aso-phone")) state.phone = $("aso-phone").value;
        saveCurrentOccasionOverrideIntoMap();
    }

    /**
     * Build structured workspace payload matching PHP awosocial_sanitize_workspace_payload().
     */
    function buildStructuredWorkspacePayload(extraFields) {
        readInputsIntoState();
        var payload = {
            version: 1,
            schemaVersion: 2,
            theme: state.theme || "auto",
            language: state.language || "tr",
            secondaryLanguage: isBilingualAllowed() ? (state.secondaryLanguage || "") : "",
            activeCountry: state.activeCountry || "TR",
            activeSubdivision: state.activeSubdivision || "ALL",
            tradeCountries: Array.isArray(state.tradeCountries) ? state.tradeCountries : [state.activeCountry || "TR"],
            activeOccasion: state.occasionId || "10_kasim",
            categoryFilter: state.categoryFilter || "all",
            layoutStyle: state.layoutStyle || "prestige",
            colorMode: state.colorMode || "occasion",
            approvalStatus: state.approvalStatus || "draft",
            approvedAt: state.approvedAt || "",
            dateOverrides: state.dateOverrides || {},
            confirmedOccasions: Array.isArray(state.confirmedOccasions) ? state.confirmedOccasions : [],
            customOccasions: Array.isArray(state.customOccasions) ? state.customOccasions : [],
            brand: {
                company: state.company || "",
                primary: state.primaryColor || "#172e49",
                accent: state.accentColor || "#e7b52e",
                website: state.website || "",
                phone: state.phone || "",
                email: state.email || "",
                handle: state.handle || "",
                sector: state.sector || "",
                logo: state.logoDataUrl || "",
                bgImage: state.bgDataUrl || ""
            },
            customOverrides: state.customOverrides || {}
        };
        if (extraFields && typeof extraFields === "object") {
            Object.keys(extraFields).forEach(function (k) {
                payload[k] = extraFields[k];
            });
        }
        return payload;
    }

    /**
     * Hydrate JS state from structured PHP workspace or legacy flat object.
     */
    function hydrateStateFromWorkspace(ws) {
        if (!ws || typeof ws !== "object") return;

        if (ws.theme) state.theme = ws.theme;
        if (ws.language && SUPPORTED_LANGUAGES.indexOf(ws.language) !== -1) {
            var allowed = getAllowedLanguages();
            state.language = allowed.indexOf(ws.language) !== -1 ? ws.language : (isEnPage ? "en" : "tr");
            state.lang = state.language;
        }
        if (typeof ws.secondaryLanguage === "string") {
            state.secondaryLanguage = (isBilingualAllowed() && SUPPORTED_LANGUAGES.indexOf(ws.secondaryLanguage) !== -1 && ws.secondaryLanguage !== state.language)
                ? ws.secondaryLanguage
                : "";
        }
        if (ws.activeCountry) state.activeCountry = ws.activeCountry;
        if (ws.activeSubdivision) state.activeSubdivision = ws.activeSubdivision;
        if (Array.isArray(ws.tradeCountries) && ws.tradeCountries.length) {
            state.tradeCountries = ws.tradeCountries;
        }
        if (Array.isArray(ws.confirmedOccasions)) {
            state.confirmedOccasions = ws.confirmedOccasions;
        }
        if (Array.isArray(ws.customOccasions)) {
            state.customOccasions = ws.customOccasions;
        }
        if (ws.activeOccasion || ws.occasionId) state.occasionId = ws.activeOccasion || ws.occasionId;
        if (ws.categoryFilter) state.categoryFilter = ws.categoryFilter;
        if (ws.layoutStyle) state.layoutStyle = ws.layoutStyle;
        if (ws.colorMode) state.colorMode = ws.colorMode;
        if (ws.approvalStatus) state.approvalStatus = ws.approvalStatus;
        if (ws.approvedAt) state.approvedAt = ws.approvedAt;

        if (ws.customOverrides && typeof ws.customOverrides === "object") {
            state.customOverrides = ws.customOverrides;
        }
        if (ws.dateOverrides && typeof ws.dateOverrides === "object") {
            state.dateOverrides = ws.dateOverrides;
        }

        var b = (ws.brand && typeof ws.brand === "object") ? ws.brand : ws;
        if (b.company) state.company = b.company;
        if (b.primary || b.primaryColor) state.primaryColor = b.primary || b.primaryColor;
        if (b.accent || b.accentColor) state.accentColor = b.accent || b.accentColor;
        if (b.website) state.website = b.website;
        if (b.phone) state.phone = b.phone;
        if (b.email) state.email = b.email;
        if (b.handle) state.handle = b.handle;
        if (b.sector) state.sector = b.sector;
        if (b.logo || b.logoDataUrl) state.logoDataUrl = b.logo || b.logoDataUrl;
        if (b.bgImage || b.bgDataUrl) state.bgDataUrl = b.bgImage || b.bgDataUrl;

        var occ = getActiveOccasion();
        loadOccasionTextsForActiveLanguage(occ);
    }

    function drawMotif(ctx, motif, W, H, accentHex) {
        ctx.save();
        var cx = W / 2;
        var cy = H * 0.43;

        if (motif === "infinity_10kasim") {
            ctx.globalAlpha = 0.14;
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 4;
            for (var r = 180; r <= 380; r += 50) {
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.globalAlpha = 0.12;
            ctx.fillStyle = accentHex;
            ctx.font = "900 " + Math.round(W * 0.16) + "px Georgia, serif";
            ctx.textAlign = "center";
            ctx.fillText("1881 — 193∞", cx, H * 0.25);

            ctx.globalAlpha = 0.28;
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(cx - 75, H * 0.77, 52, 0, Math.PI * 2);
            ctx.arc(cx + 75, H * 0.77, 52, 0, Math.PI * 2);
            ctx.stroke();
        } else if (motif === "crescent_star") {
            ctx.globalAlpha = 0.12;
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2;
            for (var a = 0; a < 24; a++) {
                var ang = (a * Math.PI) / 12;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(cx + Math.cos(ang) * W * 0.6, cy + Math.sin(ang) * W * 0.6);
                ctx.stroke();
            }
            ctx.globalAlpha = 0.18;
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(cx - 30, cy, 175, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalCompositeOperation = "destination-out";
            ctx.beginPath();
            ctx.arc(cx + 15, cy, 140, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalCompositeOperation = "source-over";

            ctx.globalAlpha = 0.22;
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(cx - 10, cy, 220, 0, Math.PI * 2);
            ctx.stroke();
        } else if (motif === "fireworks_newyear") {
            ctx.strokeStyle = accentHex;
            var bursts = [
                { x: W * 0.2, y: H * 0.24, rad: 95 },
                { x: W * 0.82, y: H * 0.26, rad: 110 },
                { x: W * 0.5, y: H * 0.42, rad: 230 }
            ];
            bursts.forEach(function (b) {
                ctx.globalAlpha = 0.18;
                for (var i = 0; i < 16; i++) {
                    var angle = (i * Math.PI) / 8;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(b.x + Math.cos(angle) * (b.rad * 0.25), b.y + Math.sin(angle) * (b.rad * 0.25));
                    ctx.lineTo(b.x + Math.cos(angle) * b.rad, b.y + Math.sin(angle) * b.rad);
                    ctx.stroke();
                }
            });
        } else if (motif === "mosque_lantern") {
            ctx.globalAlpha = 0.18;
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(cx, cy + 40, 220, Math.PI, 0, false);
            ctx.lineTo(cx + 220, H * 0.82);
            ctx.lineTo(cx - 220, H * 0.82);
            ctx.closePath();
            ctx.stroke();

            [W * 0.18, W * 0.82].forEach(function (lx) {
                ctx.globalAlpha = 0.32;
                ctx.beginPath();
                ctx.moveTo(lx, 0);
                ctx.lineTo(lx, H * 0.18);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(lx, H * 0.22, 34, 0, Math.PI * 2);
                ctx.stroke();
            });
        } else if (motif === "floral_8mart") {
            ctx.globalAlpha = 0.18;
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 4;
            for (var p = 0; p < 12; p++) {
                var pang = (p * Math.PI) / 6;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(pang) * 110, cy + Math.sin(pang) * 110, 110, 0, Math.PI * 2);
                ctx.stroke();
            }
        } else if (motif === "gift_sale") {
            ctx.globalAlpha = 0.15;
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 14;
            ctx.strokeRect(90, 90, W - 180, H - 230);
            ctx.lineWidth = 3;
            ctx.strokeRect(116, 116, W - 232, H - 282);
        } else {
            ctx.globalAlpha = 0.16;
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(cx, cy, 210, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, 290, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.restore();
    }

    /**
     * Multi-script line wrapper supporting Latin, Cyrillic, Arabic (RTL), and CJK (ZH/JA/KO)
     * with Kinsoku Shori (prohibited line-initial closing punctuation).
     */
    function wrapTextLines(ctx, text, maxWidth) {
        var cjkRegex = /[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF]/;
        var kinsokuNoStart = /^[。、，．：；！？）》」』】〕〉》”’％!?,.:;)\]}]/;
        var paragraphs = String(text || "").split("\n");
        var lines = [];

        paragraphs.forEach(function (para) {
            var trimmed = para.trim();
            if (!trimmed) return;

            if (cjkRegex.test(trimmed)) {
                var chars = Array.from(trimmed);
                var current = "";
                for (var c = 0; c < chars.length; c++) {
                    var ch = chars[c];
                    var test = current + ch;
                    if (ctx.measureText(test).width > maxWidth && current) {
                        if (kinsokuNoStart.test(ch)) {
                            lines.push(test);
                            current = "";
                        } else {
                            lines.push(current);
                            current = ch;
                        }
                    } else {
                        current = test;
                    }
                }
                if (current) lines.push(current);
            } else {
                var words = trimmed.split(/\s+/);
                var cur = "";
                for (var i = 0; i < words.length; i++) {
                    var word = words[i];
                    var candidate = cur ? cur + " " + word : word;
                    if (ctx.measureText(candidate).width > maxWidth && cur) {
                        lines.push(cur);
                        cur = word;
                    } else {
                        cur = candidate;
                    }
                }
                if (cur) lines.push(cur);
            }
        });
        return lines;
    }

    function isolateLtrForCanvas(token, isRtl) {
        var s = String(token || "");
        return isRtl ? ("\u2066" + s + "\u2069") : s;
    }

    function renderCanvasScene(canvas, isStory) {
        if (!canvas) return;
        var ctx = canvas.getContext("2d");
        var W = canvas.width;
        var H = canvas.height;
        var occ = getActiveOccasion();
        var langMeta = getLanguageMeta(state.language);
        var isRtl = langMeta.dir === "rtl";
        var fontStack = langMeta.fontFamily || "'Segoe UI', Inter, Arial, sans-serif";
        var secBundle = getSecondaryGreetingBundle(occ);

        var c1 = state.colorMode === "brand" ? state.primaryColor : occ.bg1;
        var c2 = state.colorMode === "brand" ? "#0b1524" : occ.bg2;
        var accent = state.colorMode === "brand" ? state.accentColor : occ.accent;

        var bgGrad = ctx.createLinearGradient(0, 0, W, H);
        bgGrad.addColorStop(0, c1);
        bgGrad.addColorStop(0.55, c2);
        bgGrad.addColorStop(1, "#070b12");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        var radGrad = ctx.createRadialGradient(W * 0.5, H * 0.38, 40, W * 0.5, H * 0.38, W * 0.65);
        radGrad.addColorStop(0, accent + "33");
        radGrad.addColorStop(1, "transparent");
        ctx.fillStyle = radGrad;
        ctx.fillRect(0, 0, W, H);

        if (bgImg) {
            ctx.save();
            var scale = Math.max(W / bgImg.width, H / bgImg.height);
            var dw = bgImg.width * scale;
            var dh = bgImg.height * scale;
            ctx.globalAlpha = 0.34;
            ctx.drawImage(bgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
            ctx.restore();
        }

        drawMotif(ctx, occ.motif, W, H, accent);

        var pad = isStory ? 74 : 58;
        var footerH = isStory ? 132 : 104;

        if (state.layoutStyle === "frame") {
            ctx.save();
            ctx.strokeStyle = accent;
            ctx.lineWidth = 4;
            ctx.globalAlpha = 0.65;
            ctx.strokeRect(pad, pad, W - pad * 2, H - footerH - pad * 1.5);
            ctx.lineWidth = 1.5;
            ctx.globalAlpha = 0.35;
            ctx.strokeRect(pad + 14, pad + 14, W - (pad + 14) * 2, H - footerH - pad * 1.5 - 28);
            ctx.restore();
        } else if (state.layoutStyle === "minimal") {
            ctx.save();
            ctx.fillStyle = "rgba(10, 16, 28, 0.58)";
            ctx.strokeStyle = accent + "66";
            ctx.lineWidth = 3;
            ctx.beginPath();
            if (typeof ctx.roundRect === "function") {
                ctx.roundRect(pad, isStory ? 180 : 90, W - pad * 2, H - footerH - (isStory ? 260 : 150), 28);
            } else {
                ctx.rect(pad, isStory ? 180 : 90, W - pad * 2, H - footerH - (isStory ? 260 : 150));
            }
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }

        var isSideAligned = state.layoutStyle === "minimal";
        var textAlignMode = isSideAligned ? (isRtl ? "right" : "left") : "center";
        var textX = isSideAligned ? (isRtl ? (W - pad - 56) : (pad + 56)) : (W / 2);
        var maxTextW = isSideAligned ? W - (pad + 56) * 2 : W - 180;

        ctx.save();
        try {
            ctx.direction = isRtl ? "rtl" : "ltr";
        } catch (e) {}

        var topY = isStory ? 140 : 88;
        if (logoImg) {
            var maxLogoH = isStory ? 110 : 90;
            var maxLogoW = 280;
            var lRatio = Math.min(maxLogoW / logoImg.width, maxLogoH / logoImg.height);
            var lw = logoImg.width * lRatio;
            var lh = logoImg.height * lRatio;
            var lx = isSideAligned ? (isRtl ? (textX - lw) : textX) : (W - lw) / 2;
            ctx.drawImage(logoImg, lx, topY, lw, lh);
            topY += lh + 24;
        }

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "700 " + (isStory ? 30 : 25) + "px " + fontStack;
        ctx.textAlign = textAlignMode;
        ctx.fillText(state.company || (isEnPage ? "Acme Technology Corp." : "Örnek Teknoloji A.Ş."), textX, topY + 12);

        var badgeY = topY + (isStory ? 72 : 52);
        var effectiveBadge = state.badgeText || occ.badgeText;
        if (state.dateOverride) {
            effectiveBadge = state.dateOverride + " · " + effectiveBadge;
        }
        var badgeStr = (langMeta.script === "arabic" || langMeta.script === "cjk")
            ? String(effectiveBadge)
            : String(effectiveBadge).toUpperCase();
        ctx.font = "800 " + (isStory ? 24 : 21) + "px " + fontStack;
        var bw = Math.min(W - 140, ctx.measureText(badgeStr).width + 56);
        var bh = isStory ? 54 : 46;
        var bx = isSideAligned ? (isRtl ? (textX - bw) : textX) : (W - bw) / 2;

        ctx.save();
        ctx.fillStyle = accent + "24";
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
            ctx.roundRect(bx, badgeY, bw, bh, bh / 2);
        } else {
            ctx.rect(bx, badgeY, bw, bh);
        }
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(badgeStr, bx + bw / 2, badgeY + bh / 2 + 1, bw - 36);
        ctx.restore();

        var headStartY = badgeY + bh + (isStory ? 82 : 54);
        var headFontSize = secBundle ? (isStory ? 54 : 44) : (isStory ? 62 : 50);
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 " + headFontSize + "px " + fontStack;
        ctx.textAlign = textAlignMode;
        ctx.textBaseline = "top";

        var maxHeadLines = secBundle ? 3 : 4;
        var headLines = wrapTextLines(ctx, state.headline || occ.headline, maxTextW);
        var headLineH = Math.round(headFontSize * 1.24);
        headLines.slice(0, maxHeadLines).forEach(function (line, idx) {
            ctx.fillText(line, textX, headStartY + idx * headLineH);
        });

        var divY = headStartY + Math.min(headLines.length, maxHeadLines) * headLineH + (isStory ? 28 : 20);
        ctx.fillStyle = accent;
        var divW = 140;
        var divX = isSideAligned ? (isRtl ? (textX - divW) : textX) : (W - divW) / 2;
        ctx.fillRect(divX, divY, divW, 6);

        var subStartY = divY + (isStory ? 36 : 26);
        var subFontSize = secBundle ? (isStory ? 29 : 24) : (isStory ? 33 : 27);
        ctx.fillStyle = "#dbe4f0";
        ctx.font = "500 " + subFontSize + "px " + fontStack;
        var maxSubLines = secBundle ? (isStory ? 4 : 3) : 6;
        var subLines = wrapTextLines(ctx, state.subline || occ.subline, maxTextW);
        var subLineH = Math.round(subFontSize * 1.42);
        subLines.slice(0, maxSubLines).forEach(function (line, idx) {
            ctx.fillText(line, textX, subStartY + idx * subLineH);
        });

        if (secBundle) {
            var secY = subStartY + Math.min(subLines.length, maxSubLines) * subLineH + (isStory ? 34 : 22);
            ctx.save();
            try {
                ctx.direction = secBundle.dir === "rtl" ? "rtl" : "ltr";
            } catch (e) {}
            ctx.fillStyle = accent + "88";
            ctx.fillRect(divX, secY, divW, 2);
            secY += isStory ? 20 : 14;

            var secHeadSize = isStory ? 34 : 27;
            ctx.fillStyle = accent;
            ctx.font = "800 " + secHeadSize + "px " + secBundle.fontFamily;
            var secHeadLines = wrapTextLines(ctx, secBundle.headline, maxTextW);
            var secHeadH = Math.round(secHeadSize * 1.25);
            secHeadLines.slice(0, 2).forEach(function (line, idx) {
                ctx.fillText(line, textX, secY + idx * secHeadH);
            });

            var secSubY = secY + Math.min(secHeadLines.length, 2) * secHeadH + (isStory ? 12 : 8);
            var secSubSize = isStory ? 24 : 20;
            ctx.fillStyle = "#cbd5e1";
            ctx.font = "500 " + secSubSize + "px " + secBundle.fontFamily;
            var secSubLines = wrapTextLines(ctx, secBundle.subline, maxTextW);
            var secSubH = Math.round(secSubSize * 1.38);
            secSubLines.slice(0, isStory ? 3 : 2).forEach(function (line, idx) {
                ctx.fillText(line, textX, secSubY + idx * secSubH);
            });
            ctx.restore();
        }

        ctx.restore();

        var barY = H - footerH;
        ctx.fillStyle = "rgba(6, 10, 18, 0.88)";
        ctx.fillRect(0, barY, W, footerH);
        ctx.fillStyle = accent;
        ctx.fillRect(0, barY, W, 5);

        ctx.save();
        try {
            ctx.direction = "ltr";
        } catch (e) {}
        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 " + (isStory ? 26 : 22) + "px 'Segoe UI', Inter, Arial, sans-serif";
        ctx.textBaseline = "middle";
        var barMidY = barY + footerH / 2 + 2;

        ctx.textAlign = "left";
        ctx.fillText(isolateLtrForCanvas(state.website || (isEnPage ? "www.acmetechnology.com" : "www.ornekteknoloji.com.tr"), isRtl), 54, barMidY, W / 3 - 54);

        ctx.textAlign = "center";
        ctx.fillStyle = accent;
        ctx.fillText(isolateLtrForCanvas(state.handle || (isEnPage ? "@acmetechnology" : "@ornekteknoloji"), isRtl), W / 2, barMidY, W / 3 - 24);

        ctx.textAlign = "right";
        ctx.fillStyle = "#f8fafc";
        ctx.fillText(isolateLtrForCanvas(state.phone || "+90 212 555 00 00", isRtl), W - 54, barMidY, W / 3 - 54);
        ctx.restore();
    }

    /**
     * Build 600px HTML greeting email with full HTML escaping, safeUrl enforcement,
     * 10-language localization, Arabic RTL BiDi isolation, and Bilingual block.
     */
    function buildGreetingEmailHtml() {
        var occ = getActiveOccasion();
        var langMeta = getLanguageMeta(state.language);
        var ui = getUiStrings(state.language);
        var isRtl = langMeta.dir === "rtl";
        var alignAttr = isRtl ? "right" : "left";
        var secBundle = getSecondaryGreetingBundle(occ);

        var postCanvas = $("aso-post-canvas");
        var bannerDataUrl = postCanvas ? postCanvas.toDataURL("image/png") : "";
        var c1 = escHtml(state.colorMode === "brand" ? state.primaryColor : occ.bg1);
        var accent = escHtml(state.colorMode === "brand" ? state.accentColor : occ.accent);
        var rawWeb = String(state.website || (isEnPage ? "www.acmetechnology.com" : "www.ornekteknoloji.com.tr")).trim();
        var websiteDisplay = escHtml(rawWeb.replace(/^https?:\/\//i, ""));
        var websiteHref = safeUrl(rawWeb);
        var effectiveBadge = state.dateOverride
            ? state.dateOverride + " · " + (state.badgeText || occ.badgeText)
            : (state.badgeText || occ.badgeText);

        var secondaryHtml = "";
        if (secBundle) {
            var secUi = getUiStrings(secBundle.code);
            var secAlign = secBundle.dir === "rtl" ? "right" : "left";
            secondaryHtml =
                '<div class="aso-email-bilingual" dir="' + escHtml(secBundle.dir) + '" lang="' + escHtml(secBundle.code) + '" style="margin:20px 0;padding:16px 18px;background:#f8fafc;border-top:2px solid ' + accent + ';border-radius:10px;text-align:' + secAlign + ';font-family:' + escHtml(secBundle.fontFamily) + '">' +
                '<div style="font-size:11px;font-weight:800;color:#475569;margin-bottom:6px">' + escHtml(secBundle.badgeText) + "</div>" +
                '<h3 style="margin:0 0 8px;font-size:18px;line-height:1.35;color:#0f172a">' + escHtml(secBundle.headline) + "</h3>" +
                '<p style="margin:0 0 8px;font-size:13px;color:#475569">' + escHtml(secUi.emailSalutation) + "</p>" +
                '<p style="margin:0;font-size:14px;line-height:1.6;color:#334155">' + escHtml(secBundle.subline) + "</p>" +
                "</div>";
        }

        return (
            '<table role="presentation" dir="' + escHtml(langMeta.dir) + '" lang="' + escHtml(langMeta.code) + '" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;font-family:' + escHtml(langMeta.fontFamily) + ';background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden">' +
            '<tr><td style="background:' + c1 + ';padding:0;text-align:center">' +
            (bannerDataUrl
                ? '<img src="' + escHtml(bannerDataUrl) + '" alt="' + escHtml(occ.name) + '" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0">'
                : "") +
            "</td></tr>" +
            '<tr><td style="padding:28px 32px;background:#ffffff;color:#0f172a;text-align:' + alignAttr + '">' +
            '<div style="display:inline-block;padding:5px 12px;border-radius:999px;background:#f8fafc;border:1px solid #cbd5e1;font-size:11px;font-weight:800;color:#334155;margin-bottom:12px">' +
            escHtml(effectiveBadge) +
            "</div>" +
            '<h2 style="margin:0 0 12px;font-size:22px;line-height:1.35;color:#0f172a">' +
            escHtml(state.headline || occ.headline) +
            "</h2>" +
            '<p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#334155">' + escHtml(ui.emailSalutation) + "</p>" +
            '<p style="margin:0 0 22px;font-size:15px;line-height:1.65;color:#334155">' +
            escHtml(state.subline || occ.subline) +
            "</p>" +
            secondaryHtml +
            '<p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#475569">' + escHtml(ui.emailSignOff) + '<br><strong style="color:#0f172a">' +
            escHtml(state.company || (isEnPage ? "Acme Technology Corp." : "Örnek Teknoloji A.Ş.")) +
            "</strong></p>" +
            '<a href="' + websiteHref + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 22px;background:' + c1 + ';color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;border-radius:8px;border-bottom:3px solid ' + accent + '">' +
            escHtml(ui.emailCtaPrefix) + ' (<bdi dir="ltr" class="aso-ltr-token">' + websiteDisplay + "</bdi>)" +
            "</a>" +
            "</td></tr>" +
            '<tr><td style="padding:16px 32px;background:#0f172a;color:#cbd5e1;font-size:12px;text-align:center">' +
            "<strong>" + escHtml(state.company || "") + '</strong> · <bdi dir="ltr" class="aso-ltr-token">' + escHtml(state.website || "") + '</bdi> · <bdi dir="ltr" class="aso-ltr-token">' + escHtml(state.phone || "") + '</bdi> · <bdi dir="ltr" class="aso-ltr-token">' + escHtml(state.handle || "") + "</bdi>" +
            "</td></tr></table>"
        );
    }

    function renderAllOutputs() {
        renderCanvasScene($("aso-post-canvas"), false);
        renderCanvasScene($("aso-story-canvas"), true);
        var emailBox = $("aso-email-preview");
        if (emailBox) {
            emailBox.innerHTML = buildGreetingEmailHtml();
        }
    }

    function downloadCanvasPng(canvasId, suffix) {
        var canvas = $(canvasId);
        if (!canvas) return;
        var a = document.createElement("a");
        a.download = "awosocial-" + state.occasionId + "-" + suffix + ".png";
        a.href = canvas.toDataURL("image/png");
        a.click();
        showStatus((document.documentElement.lang === 'en' ? "✅ High-resolution PNG image Download (" : "✅ Yüksek çözünürlüklü PNG görsel indirildi (") + a.download + ").");
    }

    function syncFromAwoSign() {
        var cfg = getWpConfig();
        var brand = (cfg && (cfg.awosignBrand || cfg.sharedBrand)) || null;
        try {
            var localSign = localStorage.getItem("awosocial_brand_bridge_v1");
            if (localSign) {
                var parsed = JSON.parse(localSign);
                if (parsed && parsed.brand) brand = parsed.brand;
            }
        } catch (e) {}

        if (!brand || (!brand.company && !brand.logo && !brand.logoDataUrl)) {
            showStatus((document.documentElement.lang === 'en' ? "i   AwoSign registration was not found; your current company information was protected." : "ℹ️ AwoSign kaydı bulunamadı; mevcut şirket bilgileriniz korundu."));
            return;
        }

        if (brand.company) state.company = brand.company;
        if (brand.website) state.website = brand.website;
        if (brand.phone) state.phone = brand.phone;
        if (brand.email) state.email = brand.email;
        if (brand.handle) state.handle = brand.handle;
        if (brand.primary || brand.primaryColor || brand.brand) {
            state.primaryColor = brand.primary || brand.primaryColor || brand.brand;
        }
        if (brand.accent || brand.accentColor) {
            state.accentColor = brand.accent || brand.accentColor;
        }
        var nextLogo = brand.logo || brand.logoDataUrl || brand.logoUrl || "";
        if (nextLogo) {
            state.logoDataUrl = nextLogo;
            loadLogoImage(state.logoDataUrl, function () {
                renderAllOutputs();
            });
        }
        setApprovalStatus("draft");
        syncInputsFromState();
        renderAllOutputs();
        showStatus((document.documentElement.lang === 'en' ? "✅ Company name, logo, colors and contact information are securely withdrawn from AwoSign!" : "✅ Şirket adı, logo, renkler ve iletişim bilgileri AwoSign'dan güvenli şekilde çekildi!"));
    }

    /**
     * Build CRM recipients bar using safe DOM methods (zero raw innerHTML XSS).
     */
    function pullCrmEmails() {
        var bar = $("aso-crm-recipients-bar");
        if (!bar) return;

        var cfg = getWpConfig();
        var list = (cfg && Array.isArray(cfg.crmCustomers)) ? cfg.crmCustomers : [];
        try {
            var localCrm = localStorage.getItem("awosocial_crm_bridge_v1");
            if (localCrm) {
                var parsed = JSON.parse(localCrm);
                if (parsed && Array.isArray(parsed.customers) && parsed.customers.length) {
                    list = parsed.customers;
                }
            }
        } catch (e) {}

        var emails = list
            .map(function (c) { return c && c.email ? String(c.email).trim() : ""; })
            .filter(function (em) { return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(em); });

        bar.classList.remove("hidden");
        bar.textContent = "";

        var strong = document.createElement("strong");
        strong.textContent = (document.documentElement.lang === 'en' ? "AwoCRM Receiver List (" : "👥 AwoCRM Alıcı Listesi (") + emails.length + (document.documentElement.lang === 'en' ? " Customer: " : " Müşteri): ");
        bar.appendChild(strong);

        if (!emails.length) {
            var emptySpan = document.createElement("span");
            emptySpan.textContent = (document.documentElement.lang === 'en' ? "AwoCRM registered customer e-mail is not found." : "Kayıtlı AwoCRM müşteri e-postası bulunamadı.");
            bar.appendChild(emptySpan);
            showStatus((document.documentElement.lang === 'en' ? "i   No customer email registered in AwoCRM." : "ℹ️ AwoCRM içinde kayıtlı müşteri e-postası bulunamadı."));
            return;
        }

        var codeEl = document.createElement("code");
        codeEl.textContent = emails.join("; ");
        bar.appendChild(codeEl);

        var copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.id = "aso-copy-bcc-btn";
        copyBtn.className = "aso-btn secondary";
        copyBtn.style.cssText = "padding:4px 9px;font-size:11px;margin-left:8px";
        copyBtn.textContent = document.documentElement.lang === "en" ? "📋 Copy BCC" : "📋 BCC Kopyala";
        copyBtn.addEventListener("click", function () {
            navigator.clipboard.writeText(emails.join("; "));
            showStatus("✅ " + emails.length + (document.documentElement.lang === 'en' ? " customer email addresses copied to clipboard (for BCC)!" : " müşteri e-posta adresi panoya (BCC için) kopyalandı!"));
        });
        bar.appendChild(copyBtn);

        showStatus((document.documentElement.lang === 'en' ? "✅ AwoCRM customer email list prepared for celebration newsletter." : "✅ AwoCRM müşteri e-posta listesi kutlama bülteni için hazırlandı."));
    }

    function generateAiCopy() {
        readInputsIntoState();
        var occ = getActiveOccasion();
        var isEn = document.documentElement.lang === "en" || state.language === "en";
        var locOcc = getLocalizedOccasionTexts(occ, state.language || (isEn ? "en" : "tr"));
        var occName = (isEn && occ.nameEn) ? occ.nameEn : occ.name;
        var sector = state.sector || (isEn ? "Corporate Technology & Engineering" : "Kurumsal Teknoloji ve Mühendislik");
        var company = state.company || (isEn ? "Our Company" : "Şirketimiz");

        var sectorVariants = isEn ? [
            {
                headline: locOcc.headline || occ.headline,
                subline: "As the " + company + " family, with our innovative vision in " + sector + ", we sincerely celebrate " + occName + " and reaffirm our commitment to adding value to our community and business partners.",
                caption: "✨ As " + company + ", we share the joy and meaning of " + occName + " with all our stakeholders! " + (locOcc.subline || occ.subline) + "\n\n🏢 " + sector + "\n🌐 " + state.website + "\n\n#CorporateCelebration #" + occ.id.replace(/_/g, "") + " #Business #Vision"
            },
            {
                headline: "Happy " + occName,
                subline: "While building the future with strong steps in the " + sector + " sector, we wish health, peace, and success to all our clients and colleagues on the occasion of " + occName + ".",
                caption: (locOcc.caption || occ.caption) + "\n\n— " + company + " (" + state.website + ")"
            }
        ] : [
            {
                headline: occ.headline,
                subline: company + " ailesi olarak, " + sector + " alanındaki yenilikçi vizyonumuzla " + occ.name + " gününü en içten dileklerimizle kutlar; ülkemize ve tüm iş ortaklarımıza değer katmaya devam edeceğimizi vurgulamak isteriz.",
                caption: "✨ " + company + " olarak " + occ.name + " coşkusunu ve anlamını tüm paydaşlarımızla paylaşıyoruz! " + occ.subline + "\n\n🏢 " + sector + "\n🌐 " + state.website + "\n\n#KurumsalKutlama #" + occ.id.replace(/_/g, "") + " #İşDünyası #Vizyon"
            },
            {
                headline: occ.name + " Kutlu Olsun",
                subline: sector + " sektöründeki güçlü adımlarımızla geleceği inşa ederken, " + occ.name + " vesilesiyle tüm müşterilerimize ve çalışma arkadaşlarımıza sağlık, huzur ve başarılar diliyoruz.",
                caption: occ.caption + "\n\n— " + company + " (" + state.website + ")"
            }
        ];

        var pick = sectorVariants[Math.floor(Math.random() * sectorVariants.length)];
        state.headline = pick.headline;
        state.subline = pick.subline;
        state.caption = pick.caption;
        saveCurrentOccasionOverrideIntoMap();
        setApprovalStatus("draft");
        syncInputsFromState();
        renderAllOutputs();
        showStatus("✨ (" + sector + (document.documentElement.lang === 'en' ? ") created special celebration text and hashtags to the sector!" : ") sektörüne özel kutlama metni ve hashtag'leri oluşturuldu!"));
    }

    /**
     * Save workspace to WordPress database via wp_ajax_awosocial_save_workspace and localStorage backup.
     */
    function saveWorkspace(extraFields, customSuccessMsg) {
        var payload = buildStructuredWorkspacePayload(extraFields);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        } catch (e) {}

        var cfg = getWpConfig();
        if (cfg && cfg.ajaxUrl) {
            var body = new URLSearchParams();
            body.set("action", "awosocial_save_workspace");
            body.set("nonce", cfg.nonce || "");
            body.set("workspace", JSON.stringify(payload));
            fetch(cfg.ajaxUrl, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
                body: body.toString()
            })
                .then(function (r) {
                    return r.json().then(function (json) {
                        return { ok: r.ok, status: r.status, json: json };
                    });
                })
                .then(function (res) {
                    if (res.ok && res.json && res.json.success) {
                        if (res.json.data && res.json.data.workspace) {
                            hydrateStateFromWorkspace(res.json.data.workspace);
                        }
                        showStatus(customSuccessMsg || (document.documentElement.lang === "en" ? "✅ Your AwoSocial design and company identity have been saved to the WordPress database." : "✅ AwoSocial tasarımınız ve şirket kimliğiniz WordPress veritabanına kaydedildi."));
                    } else {
                        var errMsg = (res.json && res.json.data && res.json.data.message) ? res.json.data.message : ("HTTP " + res.status);
                        showStatus((document.documentElement.lang === 'en' ? "Database registration alert: " : "⚠️ Veritabanı kayıt uyarısı: ") + errMsg, true);
                    }
                })
                .catch(function () {
                    showStatus((document.documentElement.lang === 'en' ? "✅ Your AwoSocial design was saved to local storage." : "✅ AwoSocial tasarımınız yerel belleğe kaydedildi."));
                });
        } else {
            showStatus(customSuccessMsg || (document.documentElement.lang === "en" ? "✅ Your AwoSocial design has been saved to browser storage." : "✅ AwoSocial tasarımınız tarayıcı belleğine kaydedildi."));
        }
    }

    function restorePreviousBackup() {
        var cfg = getWpConfig();
        if (!cfg || !cfg.ajaxUrl) {
            showStatus((document.documentElement.lang === 'en' ? "ℹ️ Database backup can only be used in the WordPress admin panel." : "ℹ️ Veritabanı yedeği yalnızca WordPress yönetim panelinde kullanılabilir."), true);
            return;
        }
        var body = new URLSearchParams();
        body.set("action", "awosocial_restore_backup");
        body.set("nonce", cfg.nonce || "");
        fetch(cfg.ajaxUrl, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
            body: body.toString()
        })
            .then(function (r) { return r.json(); })
            .then(function (res) {
                if (res && res.success && res.data && res.data.workspace) {
                    hydrateStateFromWorkspace(res.data.workspace);
                    syncInputsFromState();
                    renderDateMetaBox();
                    renderOccasionSelector();
                    loadLogoImage(state.logoDataUrl, function () {
                        loadBgImage(state.bgDataUrl, renderAllOutputs);
                    });
                    showStatus((document.documentElement.lang === 'en' ? "⏪ Previous WordPress database backup has been successfully restored." : "⏪ Önceki WordPress veritabanı yedeği başarıyla geri yüklendi."));
                } else {
                    var msg = (res && res.data && res.data.message) ? res.data.message : (document.documentElement.lang === "en" ? "No backup found." : "Yedek bulunamadı.");
                    showStatus("⚠️ " + msg, true);
                }
            })
            .catch(function () {
                showStatus((document.documentElement.lang === 'en' ? "Connection error occurred during backup restore." : "⚠️ Yedek geri yükleme sırasında bağlantı hatası oluştu."), true);
            });
    }

    function exportWorkspaceJson() {
        var payload = buildStructuredWorkspacePayload();
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "awosocial-workspace-backup.json";
        a.click();
        showStatus((document.documentElement.lang === 'en' ? "Working area JSON backup has been downloaded." : "📦 Çalışma alanı JSON yedeği indirildi."));
    }

    function importWorkspaceJsonFile(file) {
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
            try {
                var parsed = JSON.parse(String(ev.target.result || "{}"));
                if (!parsed || typeof parsed !== "object") {
                    showStatus((document.documentElement.lang === 'en' ? "JSON backup file without pass." : "⚠️ Geçersiz JSON yedek dosyası."), true);
                    return;
                }
                hydrateStateFromWorkspace(parsed);
                syncInputsFromState();
                setApprovalStatus(state.approvalStatus);
                renderDateMetaBox();
                renderOccasionSelector();
                loadLogoImage(state.logoDataUrl, function () {
                    loadBgImage(state.bgDataUrl, renderAllOutputs);
                });
                showStatus((document.documentElement.lang === 'en' ? "JSON spindle is installed. You can press 'Save' button to be permanent." : "📂 JSON yedeği yüklendi. Kalıcı olması için 'Kaydet' butonuna basabilirsiniz."));
            } catch (e) {
                showStatus((document.documentElement.lang === 'en' ? "JSON file failed to read." : "⚠️ JSON dosyası okunamadı."), true);
            }
        };
        reader.readAsText(file);
    }

    function bindRovingTablist(container, onActivate) {
        if (!container) return;
        var tabs = Array.prototype.slice.call(container.querySelectorAll('[role="tab"]'));
        if (!tabs.length) return;

        function activateTab(tabEl, focusIt) {
            tabs.forEach(function (t) {
                var isTarget = t === tabEl;
                t.classList.toggle("active", isTarget);
                t.setAttribute("aria-selected", isTarget ? "true" : "false");
                t.setAttribute("tabindex", isTarget ? "0" : "-1");
            });
            if (focusIt) tabEl.focus();
            if (onActivate) onActivate(tabEl);
        }

        tabs.forEach(function (tabEl, idx) {
            tabEl.addEventListener("click", function () {
                activateTab(tabEl, false);
            });
            tabEl.addEventListener("keydown", function (ev) {
                var nextIdx = -1;
                if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
                    nextIdx = (idx + 1) % tabs.length;
                } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
                    nextIdx = (idx - 1 + tabs.length) % tabs.length;
                } else if (ev.key === "Home") {
                    nextIdx = 0;
                } else if (ev.key === "End") {
                    nextIdx = tabs.length - 1;
                }
                if (nextIdx >= 0) {
                    ev.preventDefault();
                    activateTab(tabs[nextIdx], true);
                }
            });
        });
    }

    function openWpMediaPicker(title, onSelectUrl) {
        if (!window.wp || !window.wp.media) {
            showStatus((document.documentElement.lang === 'en' ? "i   WordPress Media Library is not active in this view; you can use file selector." : "ℹ️ WordPress Medya Kütüphanesi bu görünümde aktif değil; dosya seçiciyi kullanabilirsiniz."), true);
            return;
        }
        var frame = window.wp.media({
            title: title,
            button: { text: document.documentElement.lang === "en" ? "Use Image" : "Görseli Kullan" },
            multiple: false,
            library: { type: "image" }
        });
        frame.on("select", function () {
            var attachment = frame.state().get("selection").first().toJSON();
            if (attachment && attachment.url) {
                onSelectUrl(attachment.url);
            }
        });
        frame.open();
    }

    function initEvents() {
        bindRovingTablist($("aso-cat-tabs"), function (btn) {
            state.categoryFilter = btn.getAttribute("data-cat") || "all";
            renderOccasionSelector();
        });

        bindRovingTablist($("aso-output-tabs"), function (btn) {
            var tab = btn.getAttribute("data-tab");
            ["post", "story", "email"].forEach(function (t) {
                var pane = $("aso-view-" + t);
                if (pane) pane.classList.toggle("hidden", t !== tab);
            });
            renderAllOutputs();
        });

        var occSelect = $("aso-occasion-select");
        if (occSelect) {
            occSelect.addEventListener("change", function () {
                selectOccasion(occSelect.value, true);
            });
        }

        var countrySel = $("aso-country-select");
        if (countrySel) {
            countrySel.addEventListener("change", function () {
                state.activeCountry = countrySel.value || "TR";
                state.activeSubdivision = "ALL";
                if (!Array.isArray(state.tradeCountries)) state.tradeCountries = [];
                if (state.tradeCountries.indexOf(state.activeCountry) === -1) {
                    state.tradeCountries.push(state.activeCountry);
                }
                renderCountryAndSubdivisionControls();
                renderOccasionSelector();
                renderDateMetaBox();
                showStatus((document.documentElement.lang === 'en' ? "The target country calendar updated: " : "🌍 Hedef ülke takvimi güncellendi: ") + state.activeCountry);
            });
        }

        var subdivSel = $("aso-subdivision-select");
        if (subdivSel) {
            subdivSel.addEventListener("change", function () {
                state.activeSubdivision = subdivSel.value || "ALL";
                renderDateMetaBox();
                renderOccasionSelector();
                showStatus((document.documentElement.lang === 'en' ? "State / region coverage updated: " : "🏛️ Eyalet / bölge kapsamı güncellendi: ") + state.activeSubdivision);
            });
        }

        var confirmVarCb = $("aso-confirm-variable-date");
        if (confirmVarCb) {
            confirmVarCb.addEventListener("change", function () {
                var occ = getActiveOccasion();
                if (!occ) return;
                if (!Array.isArray(state.confirmedOccasions)) state.confirmedOccasions = [];
                var idx = state.confirmedOccasions.indexOf(occ.id);
                if (confirmVarCb.checked && idx === -1) {
                    state.confirmedOccasions.push(occ.id);
                } else if (!confirmVarCb.checked && idx !== -1) {
                    state.confirmedOccasions.splice(idx, 1);
                }
            });
        }

        var addCustomBtn = $("aso-add-custom-occ");
        if (addCustomBtn) {
            addCustomBtn.addEventListener("click", function () {
                var titleInput = $("aso-custom-occ-title");
                var dateInput = $("aso-custom-occ-date");
                var title = titleInput ? titleInput.value.trim() : "";
                var dateLabel = dateInput ? dateInput.value.trim() : "";
                if (!title) {
                    showStatus((document.documentElement.lang === 'en' ? "Please enter a header for the special day of the institution." : "⚠️ Lütfen kuruma özel gün için bir başlık girin."), true);
                    return;
                }
                var cap = getCapabilities();
                var maxCustom = cap.max_custom_occasions || 200;
                if (!Array.isArray(state.customOccasions)) state.customOccasions = [];
                if (state.customOccasions.length >= maxCustom) {
                    showStatus(document.documentElement.lang === "en" ? ("⚠️ Maximum of " + maxCustom + " custom occasions reached.") : ("⚠️ En fazla " + maxCustom + " kuruma özel gün eklenebilir."), true);
                    return;
                }
                var cid = "custom_" + Date.now();
                var isEn = document.documentElement.lang === "en" || state.language === "en";
                state.customOccasions.push({
                    id: cid,
                    title: title,
                    dateLabel: dateLabel || (isEn ? "Custom Date" : "Özel Tarih"),
                    badge: (isEn ? "CORPORATE SPECIAL DAY · " : "KURUMSAL ÖZEL GÜN · ") + (dateLabel || title).toUpperCase(),
                    headline: isEn ? ("Happy " + title) : (title + " Kutlu Olsun"),
                    subline: isEn ? ("As the " + state.company + " family, we proudly celebrate " + title + ".") : (state.company + " ailesi olarak " + title + " gününü gururla kutluyoruz."),
                    verificationClass: "USER_CUSTOM_UNVERIFIED",
                    updatedAt: new Date().toISOString().slice(0, 10)
                });
                if (titleInput) titleInput.value = "";
                if (dateInput) dateInput.value = "";
                selectOccasion(cid, true);
                showStatus((document.documentElement.lang === 'en' ? "Added special day to the institution (USER_CUSTOM_UNVERIFIED): " : "🏢 Kuruma özel gün eklendi (USER_CUSTOM_UNVERIFIED): ") + title);
            });
        }

        [
            "aso-layout-style",
            "aso-color-mode",
            "aso-date-override",
            "aso-badge-text",
            "aso-sector",
            "aso-headline",
            "aso-subline",
            "aso-caption",
            "aso-company",
            "aso-handle",
            "aso-primary-color",
            "aso-accent-color",
            "aso-website",
            "aso-phone"
        ].forEach(function (id) {
            var el = $(id);
            if (!el) return;
            var handler = function () {
                readInputsIntoState();
                setApprovalStatus("draft");
                renderDateMetaBox();
                renderOccasionSelector();
                renderAllOutputs();
            };
            el.addEventListener("input", handler);
            el.addEventListener("change", handler);
        });

        if ($("aso-clear-date-override")) {
            $("aso-clear-date-override").addEventListener("click", function () {
                state.dateOverride = "";
                if ($("aso-date-override")) $("aso-date-override").value = "";
                saveCurrentOccasionOverrideIntoMap();
                setApprovalStatus("draft");
                renderDateMetaBox();
                renderOccasionSelector();
                renderAllOutputs();
                showStatus((document.documentElement.lang === 'en' ? "The default calendar date of the private day was returned." : "↺ Özel günün varsayılan takvim tarihine dönüldü."));
            });
        }

        var approveCb = $("aso-approve-checkbox");
        if (approveCb) {
            approveCb.addEventListener("change", function () {
                if (approveCb.checked) {
                    var occ = getActiveOccasion();
                    var vClass = resolveVerificationClass(occ);
                    var isConfirmed = occ && Array.isArray(state.confirmedOccasions) && state.confirmedOccasions.indexOf(occ.id) !== -1;
                    var hasOverride = Boolean(state.dateOverride && state.dateOverride.trim());
                    if (vClass === "VARIABLE_REQUIRES_CONFIRMATION" && !isConfirmed && !hasOverride) {
                        approveCb.checked = false;
                        setApprovalStatus("draft");
                        showStatus((document.documentElement.lang === 'en' ? "Check the date verification approval in the calendar box before confirming variable/Hicri days or enter the manual date." : "⚠️ Değişken/Hicri tarihli günleri onaylamadan önce takvim kutusundaki tarih doğrulama onayını işaretleyin veya manuel tarih girin."), true);
                        return;
                    }
                }
                setApprovalStatus(approveCb.checked ? "approved" : "draft");
                applyUiLanguage();
                showStatus(
                    approveCb.checked
                        ? (document.documentElement.lang === 'en' ? "✅ Taslak and date information were approved. You can register or perform the Download transactions." : "✅ Taslak ve tarih bilgisi onaylandı. Kaydet veya İndir işlemlerini gerçekleştirebilirsiniz.")
                        : (document.documentElement.lang === 'en' ? "The content has been taken to the draft state again." : "📝 İçerik tekrar taslak durumuna alındı.")
                );
            });
        }

        var langSel = $("aso-lang-select");
        if (langSel) {
            langSel.addEventListener("change", function () {
                saveCurrentOccasionOverrideIntoMap();
                var candidate = String(langSel.value || (isEnPage ? "en" : "tr")).toLowerCase();
                var allowed = getAllowedLanguages();
                state.language = allowed.indexOf(candidate) !== -1 ? candidate : (isEnPage ? "en" : "tr");
                state.lang = state.language;
                if (state.secondaryLanguage === state.language) {
                    state.secondaryLanguage = "";
                }
                var occ = getActiveOccasion();
                loadOccasionTextsForActiveLanguage(occ);
                syncInputsFromState();
                renderCountryAndSubdivisionControls();
                renderOccasionSelector();
                renderAllOutputs();
                showStatus(getUiStrings(state.language).langSwitchedMsg);
            });
        }

        var secLangSel = $("aso-secondary-lang-select");
        if (secLangSel) {
            secLangSel.addEventListener("change", function () {
                var val = String(secLangSel.value || "").toLowerCase();
                state.secondaryLanguage = (val && SUPPORTED_LANGUAGES.indexOf(val) !== -1 && val !== state.language) ? val : "";
                renderAllOutputs();
                showStatus(
                    state.secondaryLanguage
                        ? ((document.documentElement.lang === 'en' ? "Dual-language (Bilingual) output active: " : "🌐 Çift dilli (Bilingual) çıktı aktif: ") + state.language.toUpperCase() + " + " + state.secondaryLanguage.toUpperCase())
                        : (document.documentElement.lang === 'en' ? "Single-language output mode was returned." : "🌐 Tek dilli çıktı moduna dönüldü.")
                );
            });
        }

        var themeSel = $("aso-theme");
        if (themeSel) {
            themeSel.addEventListener("change", function () {
                state.theme = themeSel.value;
                var root = $("awosocial-root");
                if (root) root.setAttribute("data-theme", state.theme);
            });
        }

        var logoInput = $("aso-logo-file");
        if (logoInput) {
            logoInput.addEventListener("change", function () {
                var file = logoInput.files && logoInput.files[0];
                if (!file) return;
                var reader = new FileReader();
                reader.onload = function (ev) {
                    state.logoDataUrl = ev.target.result;
                    setApprovalStatus("draft");
                    loadLogoImage(state.logoDataUrl, renderAllOutputs);
                };
                reader.readAsDataURL(file);
            });
        }

        if ($("aso-wp-media-logo")) {
            $("aso-wp-media-logo").addEventListener("click", function () {
                openWpMediaPicker(document.documentElement.lang === "en" ? "Select Company Logo" : "Şirket Logosu Seçin", function (url) {
                    state.logoDataUrl = url;
                    setApprovalStatus("draft");
                    loadLogoImage(state.logoDataUrl, renderAllOutputs);
                    showStatus((document.documentElement.lang === 'en' ? "🖼️ Company logo selected from WordPress Media Library." : "🖼️ Şirket logosu WordPress Medya Kütüphanesinden seçildi."));
                });
            });
        }

        var emblemBtn = $("aso-generate-emblem");
        if (emblemBtn) {
            emblemBtn.addEventListener("click", function () {
                readInputsIntoState();
                state.logoDataUrl = createAutoEmblemDataUrl(state.company, state.primaryColor, state.accentColor);
                setApprovalStatus("draft");
                loadLogoImage(state.logoDataUrl, renderAllOutputs);
                showStatus((document.documentElement.lang === 'en' ? "Corporate vector amblem was produced from company headcases." : "⚡ Şirket baş harflerinden kurumsal vektör amblem üretildi."));
            });
        }

        var bgInput = $("aso-bg-file");
        if (bgInput) {
            bgInput.addEventListener("change", function () {
                var file = bgInput.files && bgInput.files[0];
                if (!file) return;
                var reader = new FileReader();
                reader.onload = function (ev) {
                    state.bgDataUrl = ev.target.result;
                    setApprovalStatus("draft");
                    loadBgImage(state.bgDataUrl, renderAllOutputs);
                };
                reader.readAsDataURL(file);
            });
        }

        if ($("aso-wp-media-bg")) {
            $("aso-wp-media-bg").addEventListener("click", function () {
                openWpMediaPicker(document.documentElement.lang === "en" ? "Select Custom Background Image" : "Özel Arka Plan Görseli Seçin", function (url) {
                    state.bgDataUrl = url;
                    setApprovalStatus("draft");
                    loadBgImage(state.bgDataUrl, renderAllOutputs);
                    showStatus((document.documentElement.lang === 'en' ? "🖼️ Custom background image selected from WordPress Media Library." : "🖼️ Özel arka plan görseli WordPress Medya Kütüphanesinden seçildi."));
                });
            });
        }

        var clearBgBtn = $("aso-clear-bg");
        if (clearBgBtn) {
            clearBgBtn.addEventListener("click", function () {
                state.bgDataUrl = "";
                bgImg = null;
                if ($("aso-bg-file")) $("aso-bg-file").value = "";
                setApprovalStatus("draft");
                renderAllOutputs();
                showStatus((document.documentElement.lang === 'en' ? "i   Private background photo removed; special day vector art is active." : "ℹ️ Özel arka plan fotoğrafı kaldırıldı; özel gün vektör sanatı aktif."));
            });
        }

        if ($("aso-copy-caption")) {
            $("aso-copy-caption").addEventListener("click", function () {
                readInputsIntoState();
                navigator.clipboard.writeText(state.caption || "");
                showStatus((document.documentElement.lang === 'en' ? "Social media sharing text and hashtags were copied to the board!" : "📋 Sosyal medya paylaşım metni ve hashtag'ler panoya kopyalandı!"));
            });
        }

        if ($("aso-reset-occasion-text")) {
            $("aso-reset-occasion-text").addEventListener("click", function () {
                var occ = getActiveOccasion();
                if (state.customOverrides) delete state.customOverrides[occ.id];
                if (state.dateOverrides) delete state.dateOverrides[occ.id];
                state.dateOverride = "";
                loadOccasionTextsForActiveLanguage(occ);
                syncInputsFromState();
                setApprovalStatus("draft");
                renderDateMetaBox();
                renderOccasionSelector();
                renderAllOutputs();
                showStatus((document.documentElement.lang === 'en' ? "Returned to the default corporate text of the private day." : "↺ Özel günün varsayılan kurumsal metnine dönüldü."));
            });
        }

        if ($("aso-download-post-png")) {
            $("aso-download-post-png").addEventListener("click", function () {
                downloadCanvasPng("aso-post-canvas", "1080x1080-post");
            });
        }

        if ($("aso-download-story-png")) {
            $("aso-download-story-png").addEventListener("click", function () {
                downloadCanvasPng("aso-story-canvas", "1080x1920-story");
            });
        }

        if ($("aso-copy-post-clipboard")) {
            $("aso-copy-post-clipboard").addEventListener("click", function () {
                var c = $("aso-post-canvas");
                if (!c || !c.toBlob) return;
                c.toBlob(function (blob) {
                    if (!blob || !window.ClipboardItem) {
                        downloadCanvasPng("aso-post-canvas", "1080x1080-post");
                        return;
                    }
                    navigator.clipboard
                        .write([new ClipboardItem({ "image/png": blob })])
                        .then(function () {
                            showStatus((document.documentElement.lang === 'en' ? "1080×1080 is copied to visual board! You can paste WhatsApp to Web or LinkedIn (Ctrl+V)." : "📋 1080×1080 görsel panoya kopyalandı! WhatsApp Web veya LinkedIn'e (Ctrl+V) yapıştırabilirsiniz."));
                        })
                        .catch(function () {
                            downloadCanvasPng("aso-post-canvas", "1080x1080-post");
                        });
                });
            });
        }

        if ($("aso-copy-email-html")) {
            $("aso-copy-email-html").addEventListener("click", function () {
                var html = buildGreetingEmailHtml();
                if (window.ClipboardItem) {
                    var blobHtml = new Blob([html], { type: "text/html" });
                    var blobText = new Blob([state.headline + "\n\n" + state.subline], { type: "text/plain" });
                    navigator.clipboard
                        .write([new ClipboardItem({ "text/html": blobHtml, "text/plain": blobText })])
                        .then(function () {
                            showStatus((document.documentElement.lang === 'en' ? "✅ Celebration email has been copied as rich design! You can paste it directly to Gmail or Outlook." : "✅ Kutlama e-postası zengin tasarım olarak kopyalandı! Gmail veya Outlook'a doğrudan yapıştırabilirsiniz."));
                        })
                        .catch(function () {
                            navigator.clipboard.writeText(html);
                            showStatus((document.documentElement.lang === 'en' ? "✅ Celebration email was copied to HTML code board." : "✅ Kutlama e-postası HTML kodu panoya kopyalandı."));
                        });
                } else {
                    navigator.clipboard.writeText(html);
                    showStatus((document.documentElement.lang === 'en' ? "✅ Celebration email was copied to HTML code board." : "✅ Kutlama e-postası HTML kodu panoya kopyalandı."));
                }
            });
        }

        if ($("aso-download-email-html")) {
            $("aso-download-email-html").addEventListener("click", function () {
                var lMeta = getLanguageMeta(state.language);
                var html =
                    "<!doctype html><html lang='" + escHtml(lMeta.code) + "' dir='" + escHtml(lMeta.dir) + "'><head><meta charset='utf-8'><title>" +
                    escHtml(state.headline) +
                    "</title></head><body style='background:#f1f5f9;padding:24px'>" +
                    buildGreetingEmailHtml() +
                    "</body></html>";
                var blob = new Blob([html], { type: "text/html;charset=utf-8" });
                var a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = "awosocial-" + state.occasionId + "-" + lMeta.code + (lMeta.code === "en" ? "-greeting-email.html" : "-kutlama-maili.html");
                a.click();
                showStatus((document.documentElement.lang === 'en' ? "Celebration email is downloaded as .HTML file." : "📄 Kutlama e-postası .HTML dosyası olarak indirildi."));
            });
        }

        if ($("aso-pull-crm-emails")) {
            $("aso-pull-crm-emails").addEventListener("click", pullCrmEmails);
        }

        if ($("aso-send-sig-banner")) {
            $("aso-send-sig-banner").addEventListener("click", function () {
                readInputsIntoState();
                var occ = getActiveOccasion();
                if (occ.uncertaintyNote && state.approvalStatus !== "approved") {
                    showStatus((document.documentElement.lang === 'en' ? "Variable Date special day: Please tick the 'Container' box on the top before sending it under the signature." : "⚠️ Değişken tarihli özel gün: İmza altına göndermeden önce lütfen üstteki 'İçeriği ve Tarihi Onaylıyorum' kutusunu işaretleyin."), true);
                    return;
                }
                var langMeta = getLanguageMeta(state.language);
                var isRtl = langMeta.dir === "rtl";
                var secBundle = getSecondaryGreetingBundle(occ);
                var c = document.createElement("canvas");
                c.width = 600;
                c.height = 140;
                var ctx = c.getContext("2d");

                var c1 = state.colorMode === "brand" ? state.primaryColor : occ.bg1;
                var c2 = state.colorMode === "brand" ? "#0b1524" : occ.bg2;
                var accent = state.colorMode === "brand" ? state.accentColor : occ.accent;

                var g = ctx.createLinearGradient(0, 0, 600, 140);
                g.addColorStop(0, c1);
                g.addColorStop(1, c2);
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, 600, 140);

                ctx.fillStyle = accent;
                if (isRtl) {
                    ctx.fillRect(592, 0, 8, 140);
                } else {
                    ctx.fillRect(0, 0, 8, 140);
                }
                ctx.fillRect(0, 136, 600, 4);

                if (logoImg) {
                    ctx.drawImage(logoImg, isRtl ? 496 : 24, 30, 80, 80);
                }

                ctx.save();
                try {
                    ctx.direction = isRtl ? "rtl" : "ltr";
                } catch (e) {}
                ctx.textAlign = isRtl ? "right" : "left";
                var tx = logoImg ? (isRtl ? 480 : 120) : (isRtl ? 572 : 28);

                ctx.fillStyle = accent;
                ctx.font = "800 12px " + langMeta.fontFamily;
                ctx.fillText((state.badgeText || occ.badgeText).slice(0, 52), tx, 30);

                ctx.fillStyle = "#ffffff";
                ctx.font = "900 " + (secBundle ? "17px " : "20px ") + langMeta.fontFamily;
                ctx.fillText((state.headline || occ.headline).slice(0, 42), tx, secBundle ? 55 : 64);

                if (secBundle) {
                    ctx.fillStyle = "#e2e8f0";
                    ctx.font = "700 14px " + secBundle.fontFamily;
                    ctx.fillText(secBundle.headline.slice(0, 46), tx, 80);
                }

                ctx.fillStyle = "#cbd5e1";
                ctx.font = "600 12px " + langMeta.fontFamily;
                var webToken = isolateLtrForCanvas(state.website || (isEnPage ? "www.acmetechnology.com" : "www.ornekteknoloji.com.tr"), isRtl);
                ctx.fillText((state.company || "") + "  ·  " + webToken, tx, secBundle ? 112 : 102);
                ctx.restore();

                var bannerPayload = {
                    enabled: true,
                    occasionId: occ.id,
                    occasionName: occ.name,
                    language: langMeta.code,
                    secondaryLanguage: secBundle ? secBundle.code : "",
                    secondaryHeadline: secBundle ? secBundle.headline : "",
                    dir: langMeta.dir,
                    headline: state.headline || occ.headline,
                    badgeText: state.badgeText || occ.badgeText,
                    website: safeUrl(state.website || "https://example.com"),
                    dataUrl: c.toDataURL("image/png"),
                    updatedAt: new Date().toISOString()
                };

                try {
                    localStorage.setItem("awosocial_campaign_banner_v1", JSON.stringify(bannerPayload));
                } catch (e) {}

                saveWorkspace(
                    { activeBanner: bannerPayload },
                    document.documentElement.lang === "en"
                        ? "💌 Special occasion banner (600×140 px) saved to WordPress database and AwoSign campaign strip!"
                        : "💌 Özel gün banner'ı (600×140 px) WordPress veritabanına ve AwoSign kampanya şeridine kaydedildi!"
                );
            });
        }

        if ($("aso-sync-awosign")) {
            $("aso-sync-awosign").addEventListener("click", syncFromAwoSign);
        }

        if ($("aso-ai-generate-btn")) {
            $("aso-ai-generate-btn").addEventListener("click", generateAiCopy);
        }

        if ($("aso-save-wp")) {
            $("aso-save-wp").addEventListener("click", function () {
                saveWorkspace();
            });
        }

        if ($("aso-export-json")) {
            $("aso-export-json").addEventListener("click", exportWorkspaceJson);
        }

        if ($("aso-import-json") && $("aso-import-file")) {
            $("aso-import-json").addEventListener("click", function () {
                $("aso-import-file").click();
            });
            $("aso-import-file").addEventListener("change", function () {
                var f = $("aso-import-file").files && $("aso-import-file").files[0];
                if (f) importWorkspaceJsonFile(f);
                $("aso-import-file").value = "";
            });
        }

        if ($("aso-restore-backup")) {
            $("aso-restore-backup").addEventListener("click", restorePreviousBackup);
        }

    }

    function bootstrap() {
        if (!$("awosocial-root")) return;

        loadOccasionTextsForActiveLanguage(getActiveOccasion());

        var cfg = getWpConfig();
        var loadedFromWp = false;
        if (cfg && (cfg.workspace || cfg.savedData)) {
            hydrateStateFromWorkspace(cfg.workspace || cfg.savedData);
            loadedFromWp = true;
        }
        if (!loadedFromWp) {
            try {
                var raw = localStorage.getItem(STORAGE_KEY);
                if (raw) {
                    var parsed = JSON.parse(raw);
                    if (parsed && typeof parsed === "object") {
                        hydrateStateFromWorkspace(parsed);
                    }
                }
            } catch (e) {}
        }

        if (!state.logoDataUrl) {
            state.logoDataUrl = createAutoEmblemDataUrl(state.company, state.primaryColor, state.accentColor);
        }

        syncInputsFromState();
        renderCountryAndSubdivisionControls();
        setApprovalStatus(state.approvalStatus);
        renderDateMetaBox();
        renderOccasionSelector();
        renderAllOutputs();
        initEvents();

        loadLogoImage(state.logoDataUrl, function () {
            loadBgImage(state.bgDataUrl, function () {
                renderAllOutputs();
            });
        });
    }

    if ($("awosocial-root")) {
        bootstrap();
    } else if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootstrap);
    } else {
        bootstrap();
    }
})();
