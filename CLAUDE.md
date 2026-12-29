# Yurt dışı hisse vergisi sitesi (hisse-beyan-)

Yurt dışı hisse/temettü kazançlarının Türkiye'de beyanı için statik site ve hesaplayıcı. Vercel'de yayında (`vercel.json`: cleanUrls).

## Yapı
- `index.html` + konu sayfaları (`ibkr-vergi-beyani.html`, `yurt-disi-hisse-vergisi.html`, `yurt-disi-temettu-beyani.html`, `yi-ufe-endeksleme.html`, `yurt-disi-hisse-zarar-mahsubu.html`, `yurt-disi-hisse-vergi-istisnasi.html`, `yurt-disi-hisse-vergi-ornegi.html`).
- `stil.css`: bütün sayfaların ortak stili (sayfa içine `<style>` yazma).
- `engine.js`: hesaplama motoru. `rates.json`: TCMB kurları. `yufe.json`: Yİ-ÜFE endeksleri.
- `rates.py` + `.github/workflows/rates.yml`: hafta içi 16:30 TR'de kurları çekip "Kurlar guncellendi" commit'i atar (kur-botu).
- Yasal sayfalar: `hakkinda.html`, `iletisim.html`, `gizlilik-politikasi.html` (iletişim e-postası: freelancervergi@gmail.com).
- Her sayfada Vercel Web Analytics betiği, JSON-LD şema (rehberlerde Article + Breadcrumb + FAQPage, ana sayfada WebApplication) ve footer'da yasal linkler + freelancervergi.com.tr linki var. Yeni sayfa da aynı yapıda olmalı.
- Yeni sayfa eklenince `sitemap.xml` güncellenmeli.
- `CLAUDE.md` ve `AGENTS.md`, `.vercelignore` ile yayından hariç tutulur.

## Durum (son güncelleme: 25 Aralık 2026)
- 7 Ekim: sayfa adlarındaki " 2.html" ekleri düzeltildi, sitemap güncellendi.
- Kur güncellemesi otomatik çalışıyor.
- 13 Ekim: Analytics, JSON-LD şema, ana sayfa og etiketleri, yasal sayfalar eklendi; gereksiz `github/` klasörü silindi.
- Sıradaki: kendi alan adı (AdSense vercel.app kabul etmiyor), ardından AdSense (yayıncı kimliği freelancer-vergi'deki ile aynı) ve `ads.txt`.
- 15 Aralık: `color-factory-privacy.html` (İngilizce): Color Factory oyununun App Store gizlilik politikası (LevelPlay/Unity Ads, ATT, cihazda kayıt). Yasal sayfa sayılır (JSON-LD yok, hook YASAL listesinde). Oyun reklam/veri değişirse güncellenmeli.
- 25 Aralık: ücretli rapor için ilgi testi. Sonucun altındaki "Ayrıntılı rapora bak" düğmesi `ayrintili-rapor.html` sayfasını açar; tıklama Vercel Analytics'te bu sayfanın görüntülemesidir (özel olay kullanılmadı), "Haber ver" e-postası daha güçlü işarettir. Sayfa bilerek `noindex` ve sitemap dışı (hook uyarısı beklenir). Rapor henüz yok, satış yok; ödeme eklemeden önce mali müşavir görüşü alınacak (3568).
- 25 Aralık (2): `midas-vergi-beyani.html` rehberi (kaynak: Midas yardım sayfaları; beyanname kodları 2025 yılı formundan, Mart 2027'de formla karşılaştırılmalı). Hesaplayıcı Midas dosyasını okumuyor, işlemler elle girilebiliyor.
- 25 Aralık (3): `yufe.json`'a Ekim (5.998,51) ve Kasım 2026 (6.076,82) eklendi; düzeyler ikincil tablolardan, TÜİK'in aylık/yıllık/yılbaşı oranlarıyla sağlandı (TÜİK veri portalı otomatik okumaya 403 veriyor). 2026 satışları için tamam; Aralık değeri 2027 Ocak satışları için gerekli (`son_ay` da güncellenmeli).
- 25 Aralık (4): yeni tasarım: ortak `stil.css` (color-factory-privacy hariç bütün sayfalar), kendi sunduğumuz yazı tipi `font/` (Schibsted Grotesk, OFL), `og.png`. Ana sayfada “Elle gir”: kayıtlar `elleCsv()` ile IBKR biçimine çevrilip aynı motorla hesaplanır (alış, satış, temettü, bölünme); liste dosya olarak saklanıp geri yüklenebilir, tarayıcıda kalıcı kayıt yok. Beyan takvimi sayacı, taksitler ve SSS eklendi. Logodaki ₺ sistem yazı tipiyle yazılmalı (SG'de £'ye benziyor).
- 28 Aralık: `last-hold.html` (tanıtım, marketing URL) ve `last-hold-privacy.html` (gizlilik; yasal sayfa): Last Hold oyununun App Store/TestFlight sayfaları, İngilizce, kendi stilleri var, görseller `last-hold-media/`. Oyuna internet, reklam, ölçüm veya satın alma eklenirse gizlilik metni sürümden önce güncellenmeli.
- 29 Aralık: `api/eiger.js` (Vercel fonksiyonu, `/api/eiger`): Last Hold oyunu için Eiger'in anlık havası (Apple WeatherKit). Anahtar yalnız Vercel ortam değişkenlerinde: `WEATHERKIT_KEY`, `WEATHERKIT_KEY_ID`, `WEATHERKIT_TEAM_ID`, `WEATHERKIT_SERVICE_ID`. Eksikse 503 "not set up" döner; yanıt Apple'ın verdiği süre kadar önbellekte kalır. Testi `last-hold` deposunda: `tools/hava/dene.js`.
- 29 Aralık: MIT lisansı (`LICENSE`) ve İngilizce `README.md` eklendi (Claude for Open Source başvurusu için; README yayına çıkmaz). Motor ya da veri biçimi değişirse README de güncellenmeli.
- 26 Aralık: `vercel.json`'a güvenlik başlıkları eklendi (nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy).
- 10 Aralık: `.claude/` eklendi: `claude-code-setup` eklentisi açık; `.claude/hooks/sayfa_kontrol.py` kökteki bir `.html` yazılınca sitemap kaydı, Analytics betiği, freelancervergi.com.tr linki ve (yasal sayfalar hariç) JSON-LD yoksa uyarır. `.claude` `.vercelignore`'da.

## Kullanıcı ve çalışma şekli
- Kullanıcıyla Türkçe konuş. Saat dilimi: Europe/Istanbul (UTC+3).
- Çoğunlukla telefondan (iOS) çalışıyor. Komutları kısa, tek satırlık parçalar halinde ve sırayla ver; uzun tırnaklı çok satırlı komutlar yarıda kalabiliyor.
- Değişiklikler doğrudan `main` dalına commit'leniyor.
- Kullanıcının diğer depoları: `-ibkr-trading-bot-` (katalizör/haber botu, aktif), `hisse-beyan-` (yurt dışı hisse vergisi sitesi), `freelancer-vergi` (freelancer vergi hesaplayıcıları), `Borsa` (eski bot), `Portfolyo` (demo siteler).
