/**
 * i18n sözlükleri — elle çevrilmiş, kaliteli içerik.
 * Her bölümün metinleri tek kaynakta; bileşenler bu sözlükleri
 * prop olarak alır (varsayılan: Türkçe).
 */

import { BASE } from "@/lib/pricing";

// Fiyat cevabı: rakamlar tek kaynaktan (lib/pricing.ts). Tarih = fiyatların son değiştiği ay.
// Her build'de "bu ay itibarıyla" yazmak sahte güncellik olur; fiyat değişince PRICES_AS_OF'u güncelle.
const PRICES_AS_OF = new Date("2026-09-25T12:00:00Z");
// AI cevaplarının alıntılayabileceği "marka + rakam + tarih" içeren tek cümle.
const trNum = (n: number) => n.toLocaleString("tr-TR");
const AS_OF_TR = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric" }).format(PRICES_AS_OF);
const AS_OF_EN = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(PRICES_AS_OF);
const PRICE_FAQ_TR = {
  q: "WoodstoneStudio'da web sitesi ve uygulama fiyatları ne kadar?",
  a: `${AS_OF_TR} itibarıyla WoodstoneStudio'da tanıtım siteleri ${trNum(BASE.tr.landing.min)} TL'den, kurumsal web siteleri ${trNum(BASE.tr.corporate.min)} TL'den, e-ticaret siteleri ${trNum(BASE.tr.ecommerce.min)} TL'den ve mobil uygulamalar ${trNum(BASE.tr.mobile.min)} TL'den başlıyor; ödeme %50 başlangıçta, %50 yayında alınır. Kesin fiyatı kapsamı konuştuktan sonra yazılı teklifle veriyoruz.`,
};
const PRICE_FAQ_EN = {
  q: "How much does a website or app cost at WoodstoneStudio?",
  a: `As of ${AS_OF_EN}, WoodstoneStudio builds landing pages from €${BASE.en.landing.min.toLocaleString("en-GB")}, business websites from €${BASE.en.corporate.min.toLocaleString("en-GB")}, e-commerce sites from €${BASE.en.ecommerce.min.toLocaleString("en-GB")} and mobile apps from €${BASE.en.mobile.min.toLocaleString("en-GB")}, with 50% paid upfront and 50% at launch. Exact pricing follows a written quote once the scope is agreed.`,
};

export const trNav = {
  locale: "tr",
  ariaLabel: "Ana menü",
  links: [
    { href: "/#balkantr", label: "Uygulamalar" },
    { href: "/#services", label: "Hizmetler" },
    { href: "/calismalar", label: "Çalışmalar" },
    { href: "/hakkimizda", label: "Hakkımızda" },
    { href: "/sss", label: "SSS" },
    { href: "/site-analizi", label: "Site analizi" },
    { href: "/blog", label: "Blog" },
    { href: "/#contact", label: "İletişim" },
  ],
  switchHref: "/en",
  switchLabel: "EN",
  switchAria: "Switch to English",
  quote: {
    label: "Teklif Al",
    subject: "Teklif talebi",
    body: "Merhaba WoodstoneStudio,\n\nİhtiyacım olan hizmet (web sitesi / mobil uygulama / e-ticaret / SEO / diğer):\n\nKısaca proje:\n\nTahmini bütçe:\n\nİstenen teslim tarihi:\n\nAd Soyad / Firma:\n",
  },
};

export const enNav = {
  locale: "en",
  ariaLabel: "Main menu",
  links: [
    { href: "/en#balkantr", label: "Apps" },
    { href: "/en#services", label: "Services" },
    { href: "/en/work", label: "Work" },
    { href: "/en/about", label: "About" },
    { href: "/en/faq", label: "FAQ" },
    { href: "/en/site-audit", label: "Site audit" },
    { href: "/en/blog", label: "Blog" },
    { href: "/en#contact", label: "Contact" },
  ],
  switchHref: "/",
  switchLabel: "TR",
  switchAria: "Türkçe'ye geç",
  quote: {
    label: "Get a Quote",
    subject: "Quote request",
    body: "Hello WoodstoneStudio,\n\nService I need (website / mobile app / e-commerce / SEO / other):\n\nProject in brief:\n\nEstimated budget:\n\nDesired delivery date:\n\nName / Company:\n",
  },
};

export const trHero = {
  eyebrow: "Dijital Teknoloji Stüdyosu",
  titleLine1: "Fikrinizi ürüne,",
  titleLine2: "işinizi dijitale taşıyoruz",
  strip1: "Tasarım · Yazılım",
  strip2: "Otomasyon",
  lead: "WoodstoneStudio; mobil uygulamalar, yapay zekâ destekli ürünler, web uygulamaları, web siteleri ve özel yazılım geliştiren bağımsız bir dijital teknoloji stüdyosudur. App Store ve Google Play'de yayında olan kendi uygulamalarımız da var. Hepsini bir ürün ekibinin titizliğiyle tasarlıyor ve geliştiriyoruz.",
  ctaPrimary: "Çalışmalarımızı Görün",
  ctaSecondary: "Bize Ulaşın",
};

export const enHero = {
  eyebrow: "Digital Technology Studio",
  titleLine1: "We turn your idea into a product,",
  titleLine2: "your business into digital",
  strip1: "Design · Software",
  strip2: "Automation",
  lead: "WoodstoneStudio is an independent digital technology studio that builds mobile apps, AI-powered products, web applications, websites and custom software, with its own apps live on the App Store and Google Play — all designed and built with the discipline of a product team.",
  ctaPrimary: "See Our Work",
  ctaSecondary: "Get in Touch",
};

export type NavDict = typeof trNav;
export type HeroDict = typeof trHero;

export const trSections = {
  jovvo: {
    eyebrow: "JoVVo · iOS ve Android",
    t1: "Cebindeki",
    t2: "yapay zekâ koçu",
    lead: "JoVVo, cebindeki yapay zekâ fitness ve beslenme koçu. Koçun David, hedeflerine ve seviyene göre sana özel antrenman programları hazırlar, öğünlerini analiz eder ve gün boyu yanında olur.",
    features: [
      { name: "Branşına özel program", note: "Fitness, CrossFit, HYROX, Strength, Run veya Hybrid — seviyene ve ekipmanına göre haftalık ya da 4 haftalık program. Sakatlığını yaz, David o bölgeyi zorlamaz." },
      { name: "Fotoğrafla öğün analizi", note: "Yemeğinin fotoğrafını çek; kalori ve makrolar (protein, karbonhidrat, yağ) anında hesaplansın." },
      { name: "Akıllı takip", note: "Su, adım, kilo, antrenman serisi ve günlük kalori hedefin tek ekranda, kişisel hatırlatmalarla." },
      { name: "David — 7/24 koçun", note: "Beslenme, antrenman, motivasyon — branşını, seviyeni ve hedefini bilerek cevap verir." },
    ],
    freeNote: "Tüm Premium özellikleri 3 gün ücretsiz dene.",
    cta: "App Store'dan İndir",
    url: "https://apps.apple.com/app/jovvo/id6794609486",
    playCta: "Google Play'den İndir",
    playUrl: "https://play.google.com/store/apps/details?id=com.jovvo.app",
    caption: "JoVVo ile hedefine giden yol cebinde.",
  },
  balkantr: {
    eyebrow: "BalkanTR · iOS ve Android",
    t1: "Dört Balkan dili,",
    t2: "tek uygulamada",
    lead: "BalkanTR, Türkçe konuşanlar için Sırpça, Boşnakça, Karadağca ve Makedonca öğrenme uygulaması. Her kurs çift yönlü; bu dilleri konuşanlar da Türkçe öğrenebilir. A1'den B2'ye dersler, yapay zekâ konuşma partneri ve telaffuz koçu.",
    features: [
      { name: "4 kurs, ayrı içerik", note: "Sırpça, Boşnakça, Karadağca ve Makedonca (Kiril). Her kursun kendi kelimeleri ve yerel örnekleri var: Belgrad, Saraybosna, Podgorica, Üsküp." },
      { name: "AI konuşma partneri", note: "Kafede, markette, takside ve iş yerinde gerçek diyaloglar. Hatalarını anında, Türkçe açıklamayla düzeltir." },
      { name: "Telaffuz koçu", note: "Normal ve yavaş dinle, sesli tekrar et. Her kelimenin okunuşu Türkçe harflerle; Kiril için Latin okunuş." },
    ],
    freeNote: "Ücretsiz indir, ilk derslere hemen başla.",
    cta: "App Store'dan İndir",
    url: "https://apps.apple.com/app/balkantr-balkan-languages/id6834079467",
    playCta: "Google Play'den İndir",
    playUrl: "https://play.google.com/store/apps/details?id=com.srpskitr.app",
    img: "/work/balkantr-banner.webp",
    imgAlt: "BalkanTR uygulaması — Sırpça, Boşnakça, Karadağca ve Makedonca kursları",
  },
  shqiptr: {
    eyebrow: "ShqipTR · iOS ve Android",
    t1: "Arnavutça ve Türkçe,",
    t2: "her gün 15 dakika",
    lead: "ShqipTR, Türkçe konuşanların Arnavutça, Arnavutça konuşanların Türkçe öğrenmesi için hazırladığımız dil uygulaması. A1'den B2'ye adım adım dersler, yapay zekâ konuşma partneri Mira ve telaffuz koçu tek uygulamada.",
    features: [
      { name: "A1'den B2'ye dersler", note: "1.000'den fazla kelime; her biri sesli telaffuz, örnek cümle ve Türkçe harflerle okunuş ipucuyla. Her ders kelime, gramer, quiz ve konuşma bölümlerinden oluşur." },
      { name: "Mira ile sohbet", note: "Yapay zekâ partneri Mira seninle konuşur, hatalarını anında düzeltir. Kafede, doktorda, yolda: gerçek hayattan senaryolar." },
      { name: "Telaffuz koçu", note: "Söylediğin cümleyi dinler, kelime kelime puan verir. Yavaş dinleme modu, seri, XP ve rozetler." },
    ],
    freeNote: "Ücretsiz indir, ilk derslere hemen başla.",
    cta: "App Store'dan İndir",
    url: "https://apps.apple.com/app/shqiptr/id6806021486",
    playCta: "Google Play'den İndir",
    playUrl: "https://play.google.com/store/apps/details?id=com.shqiptr.app",
    imgAlt: "ShqipTR uygulaması — dersler, Mira ile yapay zekâ konuşma ve telaffuz koçu ekranları",
  },
  services: {
    eyebrow: "Hizmetler",
    detailLabel: "Detaylı bilgi →",
    pricing: {
      title: "Başlangıç fiyatları",
      items: [
        { name: "Mobil uygulama", desc: "Fikirden mağazaya, yayına hazır mobil ürünler", from: "150.000 ₺'den başlar", href: "/mobil-uygulama" },
        { name: "SaaS & MVP", desc: "Konseptten MVP'ye ürün tasarımı ve geliştirme", from: "200.000 ₺'den başlar", href: "/saas-gelistirme" },
        { name: "Web sitesi", desc: "İşinize göre kurgulanmış, amaca özel siteler", from: "15.000 ₺'den başlar", href: "/web-tasarim" },
        { name: "E-ticaret", desc: "Büyümeye hazır, ölçeklenebilir online mağazalar", from: "50.000 ₺'den başlar", href: "/e-ticaret" },
      ],
      note: "Her proje hedeflerinize, özelliklerine ve gereksinimlerinize göre ayrı kapsamlanır.",
      calcLabel: "Tahmini fiyat hesaplayın →",
      calcHref: "/fiyat-hesaplama",
    },
    t1: "Beş disiplin,",
    t2: "tek stüdyo",
    lead: "Dijital ürünleri fikirden yayına kadar tasarlıyor, geliştiriyor ve otomatikleştiriyoruz. Çoğu iş bu disiplinlerin birkaçına aynı anda dokunur; hepsini tek çatı altında tutmamızın sebebi de bu.",
    groups: [
      { title: "Geliştirme", href: "/mobil-uygulama", href2: "/saas-gelistirme", href2Label: "SaaS & MVP →", line: "Mobil uygulama, web uygulaması ve özel yazılımı fikirden mağazaya kadar geliştiriyoruz.", items: ["Mobil uygulamalar (iOS, Android)", "Yapay zekâ destekli uygulamalar", "SaaS geliştirme", "MVP geliştirme", "Web uygulamaları (React, Next.js)", "Özel yazılım", "API entegrasyonları"] },
      { title: "Tasarım", href: "/web-tasarim", href2: "/e-ticaret", href2Label: "E-ticaret →", line: "Modern, kullanıcı odaklı web siteleri ve e-ticaret arayüzleri tasarlıyoruz.", items: ["Premium web siteleri", "Kurumsal web sitesi", "E-ticaret / online mağaza", "UI / UX tasarımı", "Marka kimliği"] },
      { title: "Otomasyon", href: "/yapay-zeka", line: "Yapay zekâ destekli otomasyonlarla iş süreçlerini hızlandırıyoruz.", items: ["Yapay zekâ çözümleri", "AI ajan geliştirme", "AI otomasyonu"] },
      { title: "Süreklilik", href: "/seo" as string | undefined, href2: undefined as string | undefined, href2Label: undefined as string | undefined, line: "Yayına aldıktan sonra da geliştirmeye ve destek vermeye devam ediyoruz.", items: ["Teknik danışmanlık", "SEO & performans", "Bakım & destek"] },
      { title: "Sosyal Medya", href: "/sosyal-medya", line: "Sosyal medya hesaplarınızı yönetiyor, içerik üretiyor ve organik büyümeyi destekliyoruz.", items: ["Instagram & profil yönetimi", "İçerik üretimi (Reels, video)", "YouTube kanal yönetimi", "Sayfa düzenleme & optimizasyon", "Organik büyüme & görünürlük"] },
    ],
  },
  work: {
    locale: "tr",
    eyebrow: "Örnek Çalışmalar",
    t1: "Hayal edin",
    t2: "Biz inşa edelim",
    kind: "Konsept çalışma",
    lead: "Aşağıdaki çalışmalar, farklı sektörler için hazırladığımız örnek ve konsept projeler. Bir işin bizde nasıl göründüğünü anlatmak yerine, doğrudan gösteriyoruz.",
    works: [
      { title: "Köz", field: "Restoran · Landing", desc: "Modern bir ocakbaşı için tek sayfalık tanıtım sitesi — canlı menü, rezervasyon akışı ve ateş temalı bir arayüz." },
      { title: "Lumen", field: "Klinik · Landing", desc: "Bir estetik ve güzellik kliniği için ferah, güven veren bir tanıtım sitesi — hizmetler, süreç anlatımı ve randevu formu." },
      { title: "Atelier Mona", field: "E-ticaret · Moda", desc: "Bir kadın giyim butiği için sinematik bir mağaza deneyimi — kayan koleksiyon, çalışan sepet ve editoryal bir tasarım." },
      { title: "Zentarado", field: "SaaS · Ürün", desc: "Küçük ekipler için bir proje yönetim aracı — canlı ürün arayüzü, görsel panolar ve fiyatlandırmayla eksiksiz bir SaaS sitesi." },
    ],
  },
  idea: {
    eyebrow: "Fikirden ürüne",
    t1: "Bir fikriniz mi var?",
    t2: "Birlikte geliştirelim",
    lead: "Elinizde yalnızca bir fikir olması yeterli. Bir SaaS ürünü, bir mobil uygulama ya da yapay zekâ destekli bir çözüm — fikrinizi birlikte tanımlıyor, bir MVP ile başlatıyor ve adım adım büyütüyoruz.",
    cta: "Fikrinizi Anlatın",
    ctaHref: "/#contact",
  },
  studio: {
    eyebrow: "Stüdyo",
    t1: "Teknolojiyi",
    t2: "işinize çeviriyoruz",
    lead: "Woodstone bir teknoloji stüdyosu. Tasarım, yazılım ve otomasyonu birlikte ele alıyoruz; çünkü gerçek sorunlar bu ayrımları tanımaz. Her işi, kendi ürünümüzmüş gibi bir standartla ele alıyoruz.",
    signature: "WoodstoneStudio tarafından tasarlandı ve geliştirildi",
  },
  faq: {
    eyebrow: "Sık sorulan sorular",
    t1: "Aklınızdaki",
    t2: "sorular",
    faqs: [
      PRICE_FAQ_TR,
      { q: "Sadece bir fikrim var, yardımcı olabilir misiniz?", a: "Evet. Birçok projeye yalnızca bir fikirle başlıyoruz. Fikri birlikte tanımlıyor, kapsamını netleştiriyor ve bir MVP ile hayata geçiriyoruz." },
      { q: "SaaS geliştiriyor musunuz?", a: "Evet. Abonelik tabanlı web uygulamaları dâhil, fikirden yayına kadar SaaS ürünleri geliştiriyoruz. Kullanıcı yönetimi, ödeme altyapısı ve ölçeklenebilir mimari kuruyoruz." },
      { q: "MVP geliştirebilir misiniz?", a: "Evet. Bir ürünü en kısa sürede test edilebilir hâle getirmek için önce çekirdek özellikleri içeren bir MVP geliştiriyor, ardından geri bildirimle büyütüyoruz." },
      { q: "Mobil uygulama geliştiriyor musunuz?", a: "Evet. iOS ve Android için mobil uygulamalar geliştiriyoruz. Tek kod tabanıyla her iki platforma yayın için Flutter kullanıyoruz." },
      { q: "AI ajan (AI agent) geliştirebilir misiniz?", a: "Evet. Yapay zekâ destekli otomasyonlar ve belirli görevleri yürüten AI ajanları geliştiriyoruz; mevcut iş süreçlerinize entegre ediyoruz." },
      { q: "Flutter kullanıyor musunuz?", a: "Evet. Mobil uygulama geliştirmede Flutter kullanıyoruz. Web tarafında ise ağırlıklı olarak React ve Next.js ile çalışıyoruz." },
      { q: "Web sitesi yapıyor musunuz?", a: "Evet. Kurumsal web siteleri ve premium tanıtım siteleri tasarlıyor ve geliştiriyoruz. Hız, erişilebilirlik ve arama motoru uyumluluğunu temel alıyoruz." },
      { q: "Kurumsal yazılım geliştiriyor musunuz?", a: "Evet. İşletmelere özel yazılımlar, iç araçlar ve API entegrasyonları geliştiriyoruz. İhtiyaca göre özelleştirilmiş, ölçeklenebilir çözümler kuruyoruz." },
      { q: "Sosyal medya yönetimi yapıyor musunuz?", a: "Evet. Instagram, YouTube ve diğer platformlarda hesap yönetimi, içerik üretimi, sayfa düzenleme ve organik büyüme hizmetleri sunuyoruz. Odağımız kalıcı, organik görünürlük." },
    ],
  },
  contact: {
    eyebrow: "Projeye başlayın",
    t1: "Bir sonraki projenizi",
    t2: "birlikte hayata geçirelim",
    lead: "İster bir web sitesi, ister özel yazılım, ister yapay zekâ destekli otomasyon ya da eksiksiz bir dijital ürün — fikrinizi dinlemekten memnuniyet duyarız.",
    channel: "Bize Ulaşın",
  },
  testimonials: {
    eyebrow: "Referanslar",
    t1: "Yayına aldığımız",
    t2: "son iş",
    featuredTag: "Canlı proje",
    featuredTitle: "İzmir Classic Cars",
    featuredField: "Klasik Otomobil Topluluğu · Web Sitesi",
    featuredDesc: "İzmir'in klasik otomobil topluluğu için baştan sona tasarlayıp geliştirdiğimiz site: etkinlik takvimi, galeri, garaj, restorasyon hizmetleri, marka iş birlikleri ve basın bölümü. Çerezsiz, hızlı ve mobilde rahat.",
    featuredUrl: "https://izmirclassiccars.com",
    featuredHost: "izmirclassiccars.com",
    featuredCta: "Siteyi Ziyaret Et",
    featuredImg: "/work/izmir-classic-cars-v3.webp",
    reviewsLabel: "Müşterimiz ne diyor",
    items: [
      { name: "Serpil KURD", role: "CrossFit Bahçeşehir · Salon Sahibi", project: "CrossFit Bahçeşehir", url: "https://crossfitbahcesehir.fit", host: "crossfitbahcesehir.fit", img: "/work/crossfit-bahcesehir.webp", imgW: 1600, imgH: 726, cta: "Siteyi gör", quote: "Aklımızdaki salonu tam olarak ekrana taşıdılar; siteyi ilk açtığımızda 'İşte biz buyuz' dedik. Hızlı, sade ve tam bize benziyor. Çalışmak da gerçekten keyifliydi." },
    ],
  },
  footer: {
    tagline: "Bağımsız Ürün Stüdyosu",
    ariaLabel: "Alt menü",
    privacyHref: "/gizlilik",
    privacyLabel: "Gizlilik ve Çerezler",
    cookieLabel: "Çerez ayarları",
    links: [
      { href: "/#services", label: "Hizmetler" },
      { href: "/calismalar", label: "Çalışmalar" },
      { href: "/hakkimizda", label: "Hakkımızda" },
      { href: "/sss", label: "SSS" },
      { href: "/dis-klinigi-web-sitesi", label: "Diş klinikleri" },
      { href: "/otel-pansiyon-web-sitesi", label: "Oteller" },
      { href: "/randevu-sistemi", label: "Salonlar" },
      { href: "/site-analizi", label: "Site analizi" },
      { href: "/izmir-web-tasarim", label: "İzmir web tasarım" },
      { href: "/fiyat-hesaplama", label: "Fiyat hesaplama" },
      { href: "/blog", label: "Blog" },
      { href: "/#contact", label: "İletişim" },
    ],
  },
};

export const enSections: typeof trSections = {
  jovvo: {
    eyebrow: "JoVVo · iOS and Android",
    t1: "Your AI coach,",
    t2: "right in your pocket",
    lead: "JoVVo is your AI fitness and nutrition coach in your pocket. Your coach David builds training programs tailored to your goals and level, analyses your meals and stays with you throughout the day.",
    features: [
      { name: "Sport-specific programs", note: "Fitness, CrossFit, HYROX, Strength, Run or Hybrid — a weekly or 4-week plan for your level and equipment. Note an injury and David avoids straining that area." },
      { name: "Photo meal analysis", note: "Snap a photo of your meal; calories and macros (protein, carbs, fat) are calculated instantly." },
      { name: "Smart tracking", note: "Water, steps, weight, training streak and your daily calorie goal on one screen, with personal reminders." },
      { name: "David — your 24/7 coach", note: "Nutrition, training, motivation — he answers knowing your sport, level and goal." },
    ],
    freeNote: "Explore all Premium features free for 3 days.",
    cta: "Download on the App Store",
    url: "https://apps.apple.com/app/jovvo/id6794609486",
    playCta: "Get it on Google Play",
    playUrl: "https://play.google.com/store/apps/details?id=com.jovvo.app",
    caption: "With JoVVo, the path to your goal is in your pocket.",
  },
  balkantr: {
    eyebrow: "BalkanTR · iOS and Android",
    t1: "Four Balkan languages,",
    t2: "one app",
    lead: "BalkanTR is our app for Turkish speakers learning Serbian, Bosnian, Montenegrin and Macedonian. Every course works both ways, so speakers of those languages can learn Turkish too. Lessons from A1 to B2, an AI conversation partner and a pronunciation coach.",
    features: [
      { name: "4 courses, separate content", note: "Serbian, Bosnian, Montenegrin and Macedonian (Cyrillic). Each course has its own vocabulary and local examples: Belgrade, Sarajevo, Podgorica, Skopje." },
      { name: "AI conversation partner", note: "Real dialogues at a café, in a shop, in a taxi and at work. It corrects your mistakes instantly, with explanations." },
      { name: "Pronunciation coach", note: "Listen at normal and slow speed, then repeat aloud. Every word comes with a reading hint; Cyrillic gets a Latin transliteration." },
    ],
    freeNote: "Free to download; start your first lessons right away.",
    cta: "Download on the App Store",
    url: "https://apps.apple.com/app/balkantr-balkan-languages/id6834079467",
    playCta: "Get it on Google Play",
    playUrl: "https://play.google.com/store/apps/details?id=com.srpskitr.app",
    img: "/work/balkantr-banner-en.webp",
    imgAlt: "BalkanTR app — Serbian, Bosnian, Montenegrin and Macedonian courses",
  },
  shqiptr: {
    eyebrow: "ShqipTR · iOS and Android",
    t1: "Albanian and Turkish,",
    t2: "15 minutes a day",
    lead: "ShqipTR is our language app for Turkish speakers learning Albanian and Albanian speakers learning Turkish. Step-by-step lessons from A1 to B2, Mira, an AI conversation partner, and a pronunciation coach in one app.",
    features: [
      { name: "Lessons from A1 to B2", note: "1,000+ words, each with audio pronunciation, an example sentence and a reading hint. Every lesson moves through vocabulary, grammar, a quiz and conversation." },
      { name: "Chat with Mira", note: "Mira, your AI partner, talks with you and corrects mistakes instantly, in real-life scenarios: at a café, at the doctor's, on the road." },
      { name: "Pronunciation coach", note: "It listens to your sentence and scores it word by word. Slow listening mode, streaks, XP and badges." },
    ],
    freeNote: "Free to download; start your first lessons right away.",
    cta: "Download on the App Store",
    url: "https://apps.apple.com/app/shqiptr/id6806021486",
    playCta: "Get it on Google Play",
    playUrl: "https://play.google.com/store/apps/details?id=com.shqiptr.app",
    imgAlt: "ShqipTR app — lessons, AI conversation with Mira and pronunciation coach screens",
  },
  services: {
    eyebrow: "Services",
    detailLabel: "Learn more →",
    pricing: {
      title: "Starting prices",
      items: [
        { name: "Mobile apps", desc: "From idea to launch-ready mobile products", from: "Starting from €3,000", href: "/en/mobile-apps" },
        { name: "SaaS & MVP", desc: "Product design and development from concept to MVP", from: "Starting from €4,000", href: "/en/saas-development" },
        { name: "Websites", desc: "Purpose-built websites designed around your business", from: "Starting from €500", href: "/en/web-design" },
        { name: "E-commerce", desc: "Scalable online stores built for growth", from: "Starting from €1,000", href: "/en/ecommerce" },
      ],
      note: "Every project is scoped individually based on your goals, features and requirements.",
      calcLabel: "Estimate your project →",
      calcHref: "/en/pricing-calculator",
    },
    t1: "Five disciplines,",
    t2: "one studio",
    lead: "We design, build and automate digital products from idea to launch. Most projects touch several of these disciplines at once — which is exactly why we keep them all under one roof.",
    groups: [
      { title: "Development", href: "/en/mobile-apps", href2: "/en/saas-development", href2Label: "SaaS & MVP →", line: "We build mobile apps, web apps and custom software from idea to the app stores.", items: ["Mobile apps (iOS, Android)", "AI-powered apps", "SaaS development", "MVP development", "Web applications (React, Next.js)", "Custom software", "API integrations"] },
      { title: "Design", href: "/en/web-design", href2: "/en/ecommerce", href2Label: "E-commerce →", line: "We design modern, user-centred websites and e-commerce storefronts.", items: ["Premium websites", "Corporate websites", "E-commerce / online store", "UI / UX design", "Brand identity"] },
      { title: "Automation", href: "/en/ai-solutions", line: "We accelerate business processes with AI-powered automation.", items: ["AI solutions", "AI agent development", "AI automation"] },
      { title: "Continuity", href: "/en/seo", href2: undefined, href2Label: undefined, line: "We keep improving and supporting your product after launch.", items: ["Technical consulting", "SEO & performance", "Maintenance & support"] },
      { title: "Social Media", href: "/en/social-media", line: "We manage your social media accounts, produce content and support organic growth.", items: ["Instagram & profile management", "Content production (Reels, video)", "YouTube channel management", "Page setup & optimisation", "Organic growth & visibility"] },
    ],
  },
  work: {
    locale: "en",
    eyebrow: "Selected Work",
    t1: "Imagine it",
    t2: "We will build it",
    kind: "Concept work",
    lead: "The projects below are sample and concept work we built for different industries. Rather than describe how a project looks with us, we show it.",
    works: [
      { title: "Köz", field: "Restaurant · Landing", desc: "A one-page site for a modern grill house — live menu, reservation flow and a fire-themed interface." },
      { title: "Lumen", field: "Clinic · Landing", desc: "A calm, trust-building site for an aesthetic clinic — services, process walkthrough and an appointment form." },
      { title: "Atelier Mona", field: "E-commerce · Fashion", desc: "A cinematic store experience for a womenswear boutique — scrolling collection, working cart and an editorial design." },
      { title: "Zentarado", field: "SaaS · Product", desc: "A project management tool for small teams — a complete SaaS site with a live product UI, visual boards and pricing." },
    ],
  },
  idea: {
    eyebrow: "From idea to product",
    t1: "Have an idea?",
    t2: "Let's build it together",
    lead: "An idea is all you need. A SaaS product, a mobile app or an AI-powered solution — we define it together, start with an MVP and grow it step by step.",
    cta: "Tell Us Your Idea",
    ctaHref: "/en#contact",
  },
  studio: {
    eyebrow: "Studio",
    t1: "We turn technology",
    t2: "into your advantage",
    lead: "Woodstone is a technology studio. We treat design, software and automation as one craft, because real problems do not respect those boundaries. Every project is held to the standard of our own products.",
    signature: "Designed and built by WoodstoneStudio",
  },
  faq: {
    eyebrow: "Frequently asked questions",
    t1: "Questions on",
    t2: "your mind",
    faqs: [
      PRICE_FAQ_EN,
      { q: "I only have an idea — can you help?", a: "Yes. Many of our projects start with nothing but an idea. We define it together, clarify the scope and bring it to life with an MVP." },
      { q: "Do you build SaaS products?", a: "Yes. We build SaaS products from idea to launch, including subscription-based web applications, with user management, payments and scalable architecture." },
      { q: "Can you build an MVP?", a: "Yes. To get a product testable as quickly as possible, we first build an MVP with the core features, then grow it with feedback." },
      { q: "Do you develop mobile apps?", a: "Yes. We build mobile apps for iOS and Android, using Flutter to ship to both platforms from a single codebase." },
      { q: "Can you build AI agents?", a: "Yes. We build AI-powered automations and task-specific AI agents, and integrate them into your existing workflows." },
      { q: "Do you use Flutter?", a: "Yes. We use Flutter for mobile development. On the web we work primarily with React and Next.js." },
      { q: "Do you build websites?", a: "Yes. We design and build corporate and premium marketing websites, with speed, accessibility and search-engine friendliness as fundamentals." },
      { q: "Do you build enterprise software?", a: "Yes. We build custom software, internal tools and API integrations for businesses — tailored, scalable solutions." },
      { q: "Do you offer social media management?", a: "Yes. We offer account management, content production, page setup and organic growth across Instagram, YouTube and other platforms. Our focus is lasting, organic visibility." },
    ],
  },
  contact: {
    eyebrow: "Start a project",
    t1: "Let's bring your next project",
    t2: "to life together",
    lead: "A website, custom software, AI-powered automation or a complete digital product — we would love to hear your idea.",
    channel: "Get in Touch",
  },
  testimonials: {
    eyebrow: "References",
    t1: "The latest work",
    t2: "we shipped",
    featuredTag: "Live project",
    featuredTitle: "İzmir Classic Cars",
    featuredField: "Classic Car Community · Website",
    featuredDesc: "A site we designed and built end to end for İzmir's classic car community: event calendar, gallery, garage, restoration services, brand partnerships and a press section. Cookie-free, fast and comfortable on mobile.",
    featuredUrl: "https://izmirclassiccars.com",
    featuredHost: "izmirclassiccars.com",
    featuredCta: "Visit the Site",
    featuredImg: "/work/izmir-classic-cars-v3.webp",
    reviewsLabel: "What our client says",
    items: [
      { name: "Serpil KURD", role: "CrossFit Bahçeşehir · Gym Owner", project: "CrossFit Bahçeşehir", url: "https://crossfitbahcesehir.fit", host: "crossfitbahcesehir.fit", img: "/work/crossfit-bahcesehir.webp", imgW: 1600, imgH: 726, cta: "See the site", quote: "They put exactly the gym we had in our heads onto the screen; the first time we opened the site we said 'yes, this is us.' Fast, clean and truly ours — and a real joy to work with." },
    ],
  },
  footer: {
    tagline: "Independent Product Studio",
    ariaLabel: "Footer menu",
    privacyHref: "/en/privacy",
    privacyLabel: "Privacy & Cookies",
    cookieLabel: "Cookie settings",
    links: [
      { href: "/en#services", label: "Services" },
      { href: "/en/work", label: "Work" },
      { href: "/en/about", label: "About" },
      { href: "/en/faq", label: "FAQ" },
      { href: "/en/dental-clinic-website", label: "Dental clinics" },
      { href: "/en/hotel-website-design", label: "Hotels" },
      { href: "/en/online-booking", label: "Salons" },
      { href: "/en/site-audit", label: "Site audit" },
      { href: "/en/pricing-calculator", label: "Pricing" },
      { href: "/en/blog", label: "Blog" },
      { href: "/en#contact", label: "Contact" },
    ],
  },
};

export type SectionsDict = typeof trSections;
