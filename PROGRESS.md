# İlerleme Notları

### [2026-11-29 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - PR #14 (NeXuS adı ve logosu) yayına çıktı
  - Kullanıcı GitHub organization adını `mehpix` → `nxs-studio` yaptı (tarayıcıdan)
  - Site reposu `gh repo rename` ile `mehpix.github.io` → `nxs-studio.github.io`; Pages adresi https://nxs-studio.github.io/, "Protect default branch" ruleset'i aktif kaldı
  - `chore/move-to-nxs-studio`: `SITE_URL`, robots.txt, `LINKS.github`, PyAI/Quiz repo ve indirme bağlantıları, iletişim sayfası, SSS/Hakkımızda metinleri, deploy.yml yorumu, README ve ROADMAP adresleri `nxs-studio` oldu
  - Bilinçli olarak değişmeyenler: `package.json` adı (`mehpix-site`), tema anahtarı `mpx-theme`, yerel klasör adı `mpx-site`, arama anahtar kelimelerindeki "mehpix"
- **Son Commit:** 8124779 Merge pull request #14 from mehpix/feature/rebrand-nexus
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı onay verirse yerel `origin` adresini https://github.com/nxs-studio/nxs-studio.github.io.git yap (şu an eski adres GitHub yönlendirmesiyle çalışıyor)
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Eski https://mehpix.github.io adresi artık çalışmıyor (GitHub Pages yönlendirme yapmaz); `mehpix` adı boşta, başkası alabilir
  - PyAI/Quiz repolarının README/LICENSE metinlerinde hâlâ MehPiX adı ve eski adresler olabilir
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-29 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - PR #13 ile MPX logosu (camgöbeği) yayına çıkmıştı; ardından kullanıcı stüdyonun adının **NeXuS** olduğunu ve yeni NXS logosunu bildirdi
  - `feature/rebrand-nexus`: TR/EN tüm metinler, sekme başlıkları, og:site_name, JSON-LD (`name: NeXuS`, `alternateName: MehPiX`), footer telifi, iletişim formu gönderen adı, tasarım sayfası ve menüdeki Wordmark (NXS / NeXuS) güncellendi
  - Kullanıcı isteğiyle ana sayfa başlığı "MehPiX artık NeXuS." (EN: "MehPiX is now NeXuS."); yol haritasındaki kuruluş maddesi tarihsel olarak "MehPiX kuruldu" kaldı, yanına "Kasım 2026 — Yeni isim: NeXuS" maddesi eklendi; SSS cevabına "eski adıyla MehPiX" notu
  - Logo dosyası `mpx-logo.webp` → `nexus-logo.webp` (git mv); favicon/telefon ikonu NXS işaretinden, og-image tam logodan yeniden üretildi; `ICON_VERSION` 4, og `?v=3`
  - Bilinçli olarak değişmeyenler: site adresi `mehpix.github.io`, GitHub org/repo bağlantıları (`github.com/mehpix/...`), e-posta, `package.json` adı, tema localStorage anahtarı `mpx-theme`
  - `nexus` GitHub kullanıcı adı dolu; `nexus-yazilim` ve `nxs-studio` 2026-11-29'da boştu
- **Son Commit:** 58545fe Merge pull request #13 from mehpix/feature/new-mehpix-logo
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı yeni adresi seçsin (org adını değiştirmek mi, özel alan adı mı); seçime göre org/repo yeniden adlandırma + `SITE_URL`, robots.txt, indirme bağlantıları ve README adresleri güncellenmeli
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Org adı değişirse eski `mehpix.github.io` adresi yönlenmez (GitHub Pages için yönlendirme yok); repo bağlantıları yönlenir
  - Quiz/PyAI repolarındaki README/LICENSE metinlerinde hâlâ MehPiX adı olabilir
  - PyAI kodu ileride yayınlanırsa Hakkımızda metni "Projelerimiz açık kaynaklıdır" olarak güncellenebilir
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-25 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - PR #12 ile LopiX kartı yayına çıktı (canlıda doğrulandı)
  - `feature/new-mehpix-logo`: kullanıcının yeni logosu (2000×2000 PNG, camgöbeği zemin) her yere uygulandı
  - Ana sayfa görseli `mpx-logo.webp` 1024×1024 kare oldu (tam logo + yazılar, ~22 KB); Hero `width/height` 1024
  - Favicon (16/32/48) ve 180 px telefon ikonu yalnızca işaretten (MPX + yıldız + kavis) üretildi; küçük boyutta yazılar okunmadığı için yazılar dahil edilmedi
  - `og-image.jpg` 1200×630 camgöbeği zemin + ortada tam logo
  - Önbellek kırma: `ICON_VERSION` 2 → 3, paylaşım görseline `?v=2`; README'ye "logo değişince sayıları artır" notu
  - Menü/footer'daki `Wordmark` (CSS ile neon "MPX" yazısı) değiştirilmedi
  - Kontroller: typecheck, lint, build temiz; masaüstü ve 390 px mobil görüntü doğrulandı
- **Son Commit:** 0c57b1b Merge pull request #12 from mehpix/feature/lopix-site
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı canlıda yeni logoyu onaylasın; sonra v1.0.0 tag'i + CHANGELOG sürüm başlığı + GitHub Release
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Yeni logo düz camgöbeği/siyah; sitenin neon koyu temasıyla uyumu kullanıcıya soruldu — istenirse logonun siyah/neon renkli bir versiyonu yapılabilir
  - GitHub org avatarı hâlâ eski görselle hazırlanmıştı; yeni logoyla yeniden üretilebilir
  - PyAI kodu ileride yayınlanırsa Hakkımızda metni "Projelerimiz açık kaynaklıdır" olarak güncellenebilir
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-25 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Kullanıcının istediği MPX logosu 1 MB altına indirildi (masaüstü: `mpx-logo-1mb.jpg` 364 KB, GitHub org avatarı için kare `mpx-logo-kare.jpg` 123 KB) — repoya girmedi
  - `feature/lopix-site`: "Kişisel siteler" grubuna LopiX kartı (https://lopixsite.github.io/, "Yayında" rozeti) eklendi; logo 160×160 WebP (`public/images/lopix-logo.webp`, ~5 KB)
  - `LINKS.lopix`, footer dış bağlantılar sütunu, TR/EN kart metni ve sayfa anahtar kelimeleri güncellendi; kişisel siteler grubu iki kartı alt alta gösteriyor
  - Kontroller: typecheck, lint, build temiz; headless Edge ile bölüm görüntüsü doğrulandı
- **Son Commit:** c7958a7 Merge pull request #11 from mehpix/feature/code-particle-network
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı canlıda LopiX kartını, ağı ve sekme ikonunu onaylasın; sonra v1.0.0 tag'i + CHANGELOG sürüm başlığı + GitHub Release
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - GitHub org avatarı/açıklaması henüz ayarlanmadı (avatar yalnızca tarayıcıdan yüklenebilir; açıklama için kullanıcı onayı bekleniyor)
  - PyAI kodu ileride yayınlanırsa Hakkımızda metni "Projelerimiz açık kaynaklıdır" olarak güncellenebilir
  - PyAI logosunun arka planında anlamsız komutlar var (`Clown`, `Get-Malggle`)
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - PR #10 (süzülen `</>` kutucukları) yayına çıktı ama kullanıcı mehbur07 sitesindeki (m07-site) parçacık ağının aynısını, `</>` ikonuyla ve neon cyan istedi
  - `feature/code-particle-network`: `FloatingCode` + `.floating-code`/`code-drift` CSS kaldırıldı; yerine `CodeNetwork` (canvas). Mantık m07-site `assets/js/main.js` → `startParticles` ile aynı: rastgele yön/hız, kenardan sarma, `LINK` mesafesinde solan çizgiler
  - Farklar: noktalar yerine önceden parlamasıyla çizilmiş `</>` sprite'ı; çizgiler ikon kenarında bitiyor; en fazla 45 ikon (14000 px²'ye bir); `LINK=160`; açık temada koyu camgöbeği; sekme gizliyken duruyor; yeniden boyutlanmada ağ baştan kurulmuyor
  - Kontroller: koyu/açık tema ve 390 px mobil headless Edge ile doğrulandı; typecheck, lint, build temiz
- **Son Commit:** 38b2825 Merge pull request #10 from mehpix/feature/floating-code-icons
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı canlıda ağı ve sekmedeki MPX ikonunu onaylasın; sonra v1.0.0 tag'i + CHANGELOG sürüm başlığı + GitHub Release
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Yoğunluk/parlaklık kullanıcı zevkine göre `CodeNetwork.tsx` başındaki sabitlerden ayarlanabilir
  - PyAI kodu ileride yayınlanırsa Hakkımızda metni "Projelerimiz açık kaynaklıdır" olarak güncellenebilir
  - PyAI logosunun arka planında anlamsız komutlar var (`Clown`, `Get-Malggle`)
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - PR #9 (Hakkımızda açık kaynak paragrafı) merge edildi ve yayında
  - `feature/floating-code-icons`: `FloatingCode` bileşeni `_site.tsx` düzenine eklendi; 10 neon `</>` kutucuğu (mobilde 4) sabit konumlardan `code-drift` animasyonuyla dolaşıyor
  - Okunabilirlik için kutucuklar kenarlarda; ortaya yakın 3 tanesi `floating-code-faint` ile daha soluk. Konumlar rastgele değil (prerender ile hydration uyumu)
  - Kontroller: koyu tema, açık tema ve 390 px mobil görünüm headless Edge ile doğrulandı; "hareketi azalt" ayarında app.css'teki genel kural animasyonu durduruyor
- **Son Commit:** cdcf7f0 Merge pull request #9 from mehpix/feature/about-open-source
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı sekmede MPX ikonunu ve arka plan simgelerini canlıda görsün; onaylarsa v1.0.0 tag'i + CHANGELOG sürüm başlığı + GitHub Release
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Kutucuk sayısı/yoğunluğu kullanıcı zevkine göre `ITEMS` listesinden ayarlanabilir
  - PyAI kodu ileride yayınlanırsa Hakkımızda metni "Projelerimiz açık kaynaklıdır" olarak güncellenebilir
  - PyAI logosunun arka planında anlamsız komutlar var (`Clown`, `Get-Malggle`)
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - PR #8 (favicon `?v=2`) merge edildi ve yayında
  - `feature/about-open-source`: Hakkımızda > Hikâyemiz'e 4. paragraf (TR + EN)
  - Kullanıcı "Projelerimiz açık kaynaklıdır" istedi; PyAI'ın kaynak kodu yayında olmadığı için (mehpix/PyAI'da yalnızca README + Release'te exe) kullanıcının onayıyla doğru ifade seçildi: Quiz açık kaynak (MIT), PyAI ücretsiz indirilebilir
- **Son Commit:** 44bdf65 Merge pull request #8 from mehpix/fix/favicon-cache
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı sekmede MPX ikonunu doğrulasın; onaylarsa v1.0.0 tag'i + CHANGELOG sürüm başlığı + GitHub Release
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - PyAI kodu ileride yayınlanırsa (secret taraması + MIT LICENSE) Hakkımızda metni "Projelerimiz açık kaynaklıdır" olarak güncellenebilir
  - PyAI logosunun arka planında anlamsız komutlar var (`Clown`, `Get-Malggle`)
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - PR #7 merge edildi, Faz 7 yayında; canlı sitede favicon, PyAI logosu, og-image, sitemap ve robots.txt doğrulandı
  - Edge sekmede hâlâ küre gösterdi (favicon önbelleği). `fix/favicon-cache`: ikon adreslerine `?v=2` eki (`ICON_VERSION`, `app/root.tsx`); ikon değişirse bu sayı artırılmalı
- **Son Commit:** bd9e3ca Merge pull request #7 from mehpix/chore/launch-polish
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Kullanıcı sekmede MPX ikonunu gördüğünü doğrulasın; onaylarsa v1.0.0 tag'i + CHANGELOG sürüm başlığı + GitHub Release
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - PyAI logosunun arka planında anlamsız komutlar var (`Clown`, `Get-Malggle`); istenirse temiz sürümle değiştirilecek
  - Dependabot: minimatch (orta) — yalnızca ESLint geliştirme aracında
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Faz 7 (`chore/launch-polish`): favicon + apple-touch-icon (MPX logosu), 1200×630 OG görseli, canonical + hreflang (x-default dahil) + X kartı etiketleri, ana sayfada Organization JSON-LD
  - `scripts/postbuild.ts`: `pnpm build` sonunda sitemap.xml (14 adres, `/tasarim` hariç) ve 404.html üretiliyor; deploy.yml'deki `cp` adımı buraya taşındı. robots.txt eklendi
  - Logolar WebP'ye çevrildi (~2 MB → 5–58 KB); PyAI artık kendi logosunu (`pyai-logo.webp`) kullanıyor, MPX logosu yalnızca ana sayfada
  - /projeler sayfasında başlık sırası düzeltildi (h1 → h2); Mehbur07 bağlantısı `mehbur07.github.io` oldu
  - Kontroller: typecheck, lint, build temiz; /projeler ve /projeler/pyai headless Edge ekran görüntüsüyle doğrulandı
- **Son Commit:** 693457d Merge pull request #6 from mehpix/feature/search
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Yayındaki siteyi kontrol et (favicon, PyAI logosu, paylaşım önizlemesi); kullanıcı onaylarsa v1.0.0 tag'i at ve CHANGELOG'u sürüm başlığına taşı
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - PyAI logosunun arka planında yapay zekânın uydurduğu anlamsız komutlar var (`Clown`, `Get-Malggle`); kullanıcı isterse temiz sürümle değiştirilecek
  - Dependabot: minimatch (orta) hâlâ açık — yalnızca ESLint geliştirme aracında, siteye girmiyor
  - Quiz.ino düzeltmesi hâlâ derlenerek doğrulanmadı
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Faz 6 (`feature/search`): ⌘K / Ctrl+K arama penceresi (`app/components/search/Search.tsx`), menüde "Ara" butonu (mobilde yalnızca ikon)
  - İndeks sözlükten üretiliyor (`app/lib/search.ts`): 7 sayfa + 2 proje + tüm SSS; Türkçe karakter duyarsız eşleştirme, başlık eşleşmesi öne çıkıyor
  - Tarayıcının `<dialog>` öğesi kullanıldı (Esc, odak tuzağı, arka plan etkileşimsiz); combobox/listbox ARIA, ekran okuyucuya sonuç sayısı duyurusu
  - SSS sorularına sabit id verildi (`faqId`); `/sss#...` adresinde soru açık geliyor ve menünün altında duracak şekilde kayıyor
  - Test: iframe'li test sayfasıyla Ctrl+K, yazma, ↓ ve Enter simüle edildi; arama/yönlendirme/soru açma doğrulandı
- **Son Commit:** 542761e Merge pull request #5 from mehpix/feature/downloads
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Faz 7 — `chore/launch-polish`: SEO (sitemap, OG görseli), favicon, görsel optimizasyonu (2 MB'lık logolar), son kontroller ve v1.0.0 tag'i
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Headless Edge'de yumuşak kaydırma (`scroll-behavior: smooth`) animasyonu ilerlemiyor; hash kaydırma testinde geçici olarak kapatıldı (gerçek tarayıcıda sorun yok)
  - Quiz.ino düzeltmesi hâlâ derlenerek doğrulanmadı; kullanıcı LiquidCrystal_I2C (Frank de Brabander) kütüphanesini kurup denemeli
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Web3Forms anahtarı `WEB3FORMS_KEY` GitHub secret'ı ve yerel `.env` olarak eklendi; site yeniden yayınlandı, form doğrudan e-posta gönderiyor
  - Faz 5 (`feature/downloads`): `mehpix/Quiz` (MIT, kod + BAGLANTI.md + Release'te Quiz.zip) ve `mehpix/PyAI` (README + Release'te PyAI.exe) public repoları açıldı; ikisinde de branch koruması ve Dependabot uyarıları aktif
  - `Quiz.ino` düzeltildi (orijinal + repo): `soruAktif` yazım hatası, kullanılmayan Adafruit/splash include'ları kaldırıldı. Orijinalin yedeği alındı
  - Site: projeler "Yayında"; detay sayfalarında İndir + GitHub butonları, sürüm/boyut, SHA-256 doğrulama bloğu, PyAI için SmartScreen notu; yol haritasında "İndirmeler" tamamlandı; SSS'ye 2 soru eklendi
  - PyAI.exe yayınlanmadan önce tarandı: API anahtarı veya HTTP/AI kütüphanesi izi yok (x64, Python 3.14, PyInstaller)
- **Son Commit:** f8080e9 Merge pull request #4 from mehpix/feature/pages
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Faz 6 — `feature/search`: ⌘K / Ctrl+K arama penceresi (sayfalar, projeler, SSS)
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Quiz.ino düzeltmesi derlenerek doğrulanmadı (Arduino IDE/CLI kurulu değil); kullanıcı Arduino IDE'de denemeli
  - Yeni PyAI/Quiz sürümünde `app/data/projects.ts` içindeki version/size/sha256 güncellenmeli
  - `.vscode/settings.json` takip edilmiyor (kullanıcının editör ayarı); commit'lere eklenmedi

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Faz 4 (`feature/pages`): `/projeler` (Uygulama/Donanım filtresi), `/projeler/pyai`, `/projeler/quiz`, `/hakkimizda`, `/iletisim`, `/sss` + `/en/...` karşılıkları; toplam 16 sayfa prerender ediliyor
  - Faz 3'teki `linkFor`/`READY_PAGES` geçici yönlendirmesi kaldırıldı; menü artık gerçek sayfalara gidiyor. Detay sayfalarında menüde "Projeler" aktif görünüyor
  - SSS tek kaynakta (`faq.groups`); ana sayfa her grubun ilk sorusunu gösteriyor. Sayfa meta bilgileri `app/lib/meta.ts` ile (OG + hreflang)
  - İletişim formu Web3Forms'a gönderiyor; anahtar `VITE_WEB3FORMS_KEY` (.env) / `WEB3FORMS_KEY` (GitHub secret). Anahtar yoksa mailto'ya düşüyor. `.env.example` eklendi
  - Quiz içeriği `Quiz.ino`'dan doğrulandı: dört işlem, 20 sn, 10 puan, D2 kısa=pas / 3 sn=duraklat, D11 müzik, 100 soru. "Bilgi yarışması" → "matematik yarışması"
- **Son Commit:** 4180d78 Merge pull request #3 from mehpix/feature/home-page
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Faz 5 — `feature/downloads`: önce `Quiz.ino` yazım hatasının nasıl düzeltileceğini ve ayrı repo önerisini kullanıcıya sor
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - `WEB3FORMS_KEY` secret'ı henüz eklenmedi; form şimdilik e-posta uygulamasını açıyor
  - `Quiz.ino` 247. satır: `soruaktif` → `soruAktif` (derleme hatası); dosya repo dışında, dokunulmadı
  - `vite preview` sonunda "/" olmayan adreslerde ana sayfayı veriyor (yalnızca yerel önizleme; GitHub Pages "/" ekleyerek yönlendiriyor)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Faz 3 (`feature/home-page`): ana sayfa menü + footer düzenine alındı; bölümler `app/components/home/` altında (Hero, Marquee, Projeler, Değerler, Sayaçlar, Yol Haritası, Bağlantılar, SSS, CTA bandı)
  - Menüdeki henüz yapılmamış sayfalar `linkFor` ile ana sayfadaki bölüme yönleniyor (`/#projeler`, `/#hakkimizda`, `/#sss`, `/#iletisim`); Faz 4'te `READY_PAGES` listesine eklenecek
  - Sayaçlar gerçek rakamlar: 2 proje, 2 programlama dili, 1 iş birliği, 2026 kuruluş. Sayma efekti yalnızca tarayıcıda; prerender HTML'de gerçek değer var
  - PyAI kaynak kodu elimizde olmadığı için "veriler dışarı gitmez" denmedi; yalnızca "sohbetler bilgisayarınızda saklanır" ifadesi kullanıldı
  - Site metinleri "siz" diliyle tutarlı hale getirildi; marka/teknoloji rozetlerine `lang="en"` verildi ("ARDUİNO" sorunu çözüldü)
- **Son Commit:** 6e23605 Merge pull request #2 from mehpix/feature/design-system
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Faz 4 — `feature/pages`: alt sayfalar (/projeler, proje detayları, /hakkimizda, /iletisim formu, /sss) + EN karşılıkları; her sayfa bitince `READY_PAGES`'e eklenecek
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - İletişim formu için Web3Forms anahtarı gerekecek (`.env` + GitHub secret)
  - Proje kartları henüz tıklanmıyor; detay sayfaları Faz 4'te gelince `href` verilecek
  - `pnpm audit`: minimatch orta seviye açık hâlâ duruyor (yalnızca ESLint geliştirme aracında)

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Faz 2 (`feature/design-system`): CSS değişkenli renk paleti (koyu varsayılan + açık tema, açık temada AA kontrastlı koyu camgöbeği vurgu)
  - Tema seçimi `localStorage`'da tutuluyor; `<head>` içindeki betik renk zıplamasını önlüyor
  - Fontlar `@fontsource-variable` ile self-host: Space Grotesk, Inter, JetBrains Mono (Türkçe karakter destekli)
  - Bileşenler: Navbar (mobil menü), Footer (canlı Türkiye saati), Button/ButtonLink, Card, Badge, SectionHeader, Container, LangSwitch, ThemeToggle
  - Sayfa adresleri `app/lib/paths.ts` içinde merkezi; `/tasarim` + `/en/design` vitrin sayfası (noindex). Ana sayfa menüsüz kaldı çünkü menü sayfaları Faz 4'te geliyor
- **Son Commit:** a901726 Merge pull request #1 from mehpix/feature/project-scaffold
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Faz 3 — `feature/home-page`: yol haritası maddeleri ve SSS taslağını kullanıcıya onaya sun, sonra ana sayfayı kur
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - Menüdeki bağlantılar (Projeler, Hakkımızda, SSS, İletişim) Faz 4'e kadar 404 sayfasına gider
  - Türkçe sayfalarda büyük harfe çevrilen marka adları Türkçe kurala göre "ARDUİNO" gibi görünür; gerekirse rozetlere `lang="en"` verilecek
  - Headless Edge pencereyi ~500 px'ten dar açmıyor; mobil ekran görüntüsü için iframe sarmalayıcı kullanıldı

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - Faz 0 tamamlandı: `mehpix` organization'ı ve public `mehpix/mehpix.github.io` reposu açıldı; branch koruması ve Dependabot aktif
  - Faz 1 (`feature/project-scaffold`): React Router 8 (framework modu, `ssr:false` + prerender), Vite 8, Tailwind 4, ESLint kuruldu
  - TR/EN dil altyapısı kütüphanesiz sözlükle yapıldı (`app/i18n`); Türkçe ön eksiz, İngilizce `/en`
  - GitHub Actions iş akışı: PR'da lint + tip kontrolü + derleme; main'de ek olarak Pages'e yayın. Pages kaynağı "workflow" yapıldı
  - TypeScript 7 yerine 6.0.3 seçildi (typescript-eslint henüz TS 7 desteklemiyor)
- **Son Commit:** 50a8296 chore: initialize project with roadmap, docs and brand assets
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Faz 2 — `feature/design-system` branch'inde renk paleti, fontlar, koyu/açık tema ve ortak bileşenler
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - `pnpm audit`: minimatch 10.2.6'da 1 orta seviye açık (yalnızca ESLint geliştirme aracında, sitede değil); düzeltme 11.x major sürümünde, ESLint güncellemesi beklenecek
  - Ana sayfadaki MPX logosu ~2 MB; Faz 7'de optimize edilecek

### [2026-11-10 - Mehbur07]
- **Yapılanlar & Kararlar:**
  - mehpix.lovable.app, microcore.lovable.app referans alınarak yeniden yapılacak; yol haritası 8 faza bölündü (ROADMAP.md)
  - Kararlar: yerel kod + GitHub Pages (`mehpix` organization'ı, `mehpix.github.io`), çok sayfa, TR/EN, koyu + açık tema, ⌘K arama
  - Faz 0: README, CHANGELOG, ROADMAP, `.gitignore`, `.gitattributes` oluşturuldu; logolar `public/images/` altına kopyalandı
  - pnpm 12.18.0 kullanıcı düzeyinde kuruldu (corepack yönetici izni istediği için npm ile)
- **Son Commit:** ilk yükleme, commit yok
- **Aktif Branch:** main
- **Sıradaki İlk İş (Next Action):** Faz 1 — `feature/project-scaffold` branch'inde Vite + React + TS + Tailwind iskeleti, i18n, prerender ve GitHub Pages yayını
- **Bilinen Sorunlar / Dikkat Edilmesi Gerekenler:**
  - GitHub Pages kullanıcı sitesi ücretsiz planda public repo gerektirir
  - Logolar büyük boyutlu (~2 MB); Faz 7'de optimize edilecek
  - MicroCore logosu düşük çözünürlüklü
