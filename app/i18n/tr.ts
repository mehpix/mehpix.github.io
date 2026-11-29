// Türkçe metinler. Yeni bir metin eklerken aynı anahtarı en.ts dosyasına da ekleyin;
// TypeScript, İngilizce sözlükte eksik anahtar kalırsa hata verir.
export const tr = {
  meta: {
    title: "NeXuS — Yazılım Stüdyosu",
    description:
      "NeXuS, dünyayı değiştirebilecek yazılımlar geliştiren bir yazılım stüdyosu. PyAI ve Quiz projelerimizi, iş birliklerimizi ve yol haritamızı keşfedin.",
  },
  a11y: {
    skip: "İçeriğe geç",
  },
  nav: {
    label: "Ana menü",
    home: "NeXuS ana sayfa",
    projects: "Projeler",
    about: "Hakkımızda",
    faq: "SSS",
    contact: "İletişim",
    cta: "İletişime Geç",
    open: "Menüyü aç",
    close: "Menüyü kapat",
  },
  theme: {
    toLight: "Açık temaya geç",
    toDark: "Koyu temaya geç",
  },
  lang: {
    label: "Dil seçimi",
  },
  search: {
    open: "Ara",
    label: "Sitede ara",
    placeholder: "Sayfa, proje veya soru arayın…",
    close: "Kapat",
    suggestions: "Sayfalar",
    groups: {
      pages: "Sayfalar",
      projects: "Projeler",
      faq: "Sıkça sorulan sorular",
    },
    results: "{n} sonuç bulundu",
    empty: "\"{q}\" için sonuç bulunamadı.",
    emptyHint: "Farklı bir kelime deneyin ya da bize yazın.",
    hints: {
      navigate: "gezin",
      select: "aç",
      close: "kapat",
    },
    pages: {
      home: {
        title: "Ana sayfa",
        text: "NeXuS yazılım stüdyosu: projeler, değerler, yol haritası ve iş birlikleri.",
        keywords: "anasayfa nexus mehpix yol haritası değerler rakamlar iş birlikleri microcore mehbur07 lopix kişisel siteler",
      },
      projects: {
        title: "Projeler",
        text: "Tüm projelerimiz: PyAI ve Quiz.",
        keywords: "portföy uygulama donanım indir",
      },
      projectPyai: {
        title: "PyAI",
        text: "Windows için tek dosyalık sohbet botu; indirme ve dosya doğrulama.",
        keywords: "chatbot sohbet botu exe indir windows smartscreen python",
      },
      projectQuiz: {
        title: "Quiz (Arduino)",
        text: "Arduino matematik yarışması: oynanış, parça listesi ve bağlantı tablosu.",
        keywords: "arduino lcd buton buzzer pin bağlantı tablosu devre şeması zip indir c++",
      },
      about: {
        title: "Hakkımızda",
        text: "Hikâyemiz, değerlerimiz ve yol haritamız.",
        keywords: "biz kimiz hikaye vizyon kuruluş değerler yol haritası",
      },
      contact: {
        title: "İletişim",
        text: "Bize mesaj gönderin ya da e-posta yazın.",
        keywords: "e-posta email mail form mesaj github iş birliği",
      },
      faq: {
        title: "Sıkça sorulan sorular",
        text: "NeXuS, PyAI, Quiz ve indirmeler hakkında sorular.",
        keywords: "sss soru cevap yardım",
      },
    },
  },
  footer: {
    tagline: "Dünyayı değiştirebilecek yazılımlar üretmek için bir aradayız.",
    site: "Site",
    projects: "Projeler",
    links: "Bağlantılar",
    time: "Türkiye",
    rights: "Tüm hakları saklıdır.",
    top: "Yukarı çık",
  },
  status: {
    live: "Yayında",
    soon: "Yakında",
    done: "Tamamlandı",
    progress: "Devam ediyor",
    planned: "Planlanıyor",
  },
  home: {
    hero: {
      eyebrow: "Yazılım · İnovasyon · 2026",
      title: "MehPiX artık NeXuS.",
      titleLine: "Geleceği",
      titleAccent: "kodluyoruz.",
      body: "Dünyayı değiştirebilecek yazılımlar üretmek için bir aradayız. Fikirlerden dijital deneyimlere uzanan yolculuğumuzu keşfedin.",
      primary: "Projeleri Keşfet",
      secondary: "Hakkımızda",
      scroll: "Aşağı kaydır",
      logoAlt: "NeXuS logosu",
    },
    marquee: {
      first: ["NEXUS", "YAZILIM", "İNOVASYON", "ÜRETİM", "PYAI", "QUIZ", "2026"],
      second: ["PYTHON", "C++", "ARDUINO", "YAPAY ZEKÂ", "DONANIM", "GİZLİLİK", "TASARIM", "TÜRKİYE"],
    },
    projects: {
      eyebrow: "Portföyümüz",
      title: "Projelerimiz",
      subtitle: "Üzerinde çalıştıklarımız ve hemen indirebilecekleriniz.",
    },
    values: {
      eyebrow: "Neden biz?",
      title: "Değerlerimiz",
      subtitle:
        "Merhaba, biz NeXuS'uz. 24 Mayıs 2026'dan beri dünyayı değiştirebilecek yazılımlar için kod yazıyoruz. İşimizi şu dört ilkeyle yapıyoruz.",
      items: [
        {
          title: "Gizlilik",
          body: "Verileriniz size aittir. PyAI'daki sohbetleriniz bir sunucuda değil, kendi bilgisayarınızda saklanır.",
        },
        {
          title: "Sadelik",
          body: "Kurulumla uğraştırmayan, tek dosyayla açılan ve ilk bakışta anlaşılan araçlar yapıyoruz.",
        },
        {
          title: "Merak",
          body: "Yapay zekâdan Arduino'ya, yazılımdan donanıma; yeni şeyler deneyerek öğreniyor ve üretiyoruz.",
        },
        {
          title: "Paylaşım",
          body: "Quiz'in Arduino kodunu ve devre şemasını paylaşıyoruz; isteyen herkes kendi yarışmasını kurabilir.",
        },
      ],
    },
    stats: {
      eyebrow: "Rakamlarla",
      title: "Bugüne kadar",
      items: [
        { label: "Proje", note: "PyAI ve Quiz" },
        { label: "Programlama dili", note: "Python ve C++" },
        { label: "İş birliği", note: "MicroCore" },
        { label: "Kuruluş yılı", note: "24 Mayıs" },
      ],
    },
    roadmap: {
      eyebrow: "Yol Haritası",
      title: "Nereye gidiyoruz?",
      subtitle: "Kuruluşumuzdan bugüne attığımız adımlar ve sıradaki hedeflerimiz.",
      items: [
        {
          date: "24 Mayıs 2026",
          title: "MehPiX kuruldu",
          body: "Dünyayı değiştirebilecek yazılımlar üretme hedefiyle ilk satır kodumuzu yazdık.",
          status: "done",
        },
        {
          date: "2026",
          title: "PyAI",
          body: "İlk projemiz: tek dosyayla açılan, sohbetlerinizi kendi bilgisayarınızda saklayan bir sohbet botu.",
          status: "done",
        },
        {
          date: "2026",
          title: "Quiz (Arduino)",
          body: "Yazılımı donanımla buluşturduğumuz ilk proje: LCD ekranlı, butonlu ve sesli bir matematik yarışması.",
          status: "done",
        },
        {
          date: "Kasım 2026",
          title: "Yeni isim: NeXuS",
          body: "MehPiX olan adımızı NeXuS olarak değiştirdik; yeni logomuzla yola devam ediyoruz.",
          status: "done",
        },
        {
          date: "Kasım 2026",
          title: "Yeni web sitesi",
          body: "İki dilli, açık ve koyu temalı, çok sayfalı yeni sitemiz.",
          status: "progress",
        },
        {
          date: "Kasım 2026",
          title: "İndirmeler",
          body: "PyAI ve Quiz artık bu siteden indirilebiliyor; Quiz'in kodu GitHub'da açık.",
          status: "done",
        },
        {
          date: "2027",
          title: "Yeni projeler",
          body: "Yapay zekâ ve donanım alanında yeni projeler üzerinde çalışmaya devam edeceğiz.",
          status: "planned",
        },
      ],
    },
    connections: {
      eyebrow: "Bağlantılar",
      title: "İş birlikleri ve kişisel siteler",
      subtitle: "Birlikte çalıştığımız ekipler ve ekibimizin yayında olan kişisel projeleri.",
      partners: "İş birliklerimiz",
      personal: "Kişisel siteler",
      microcore: "Oyun, uygulama ve inovasyon stüdyosu.",
      mehbur: "Ekibimizin yayında olan kişisel sitesi.",
      lopix: "Oyun ve yazılım projelerinin yer aldığı kişisel site.",
      partner: "Partner",
    },
    faq: {
      eyebrow: "Merak Edilenler",
      title: "Sıkça sorulan sorular",
      more: "Tüm soruları gör",
    },
    cta: {
      eyebrow: "Birlikte başlayalım",
      title: "Bir fikriniz mi var? Birlikte kodlayalım.",
      body: "Proje fikirleriniz, iş birlikleri ve sorularınız için bize her zaman yazabilirsiniz.",
      mail: "E-posta Gönder",
      projects: "Projeleri Keşfet",
    },
  },
  faq: {
    groups: [
      {
        title: "Genel",
        items: [
          {
            q: "NeXuS nedir?",
            a: "NeXuS (eski adıyla MehPiX), 24 Mayıs 2026'da kurulan bir yazılım stüdyosu. Bilgisayar uygulamalarından Arduino projelerine kadar farklı alanlarda, dünyayı değiştirebilecek yazılımlar üretmeyi hedefliyoruz.",
          },
          {
            q: "Hangi alanlarda çalışıyorsunuz?",
            a: "Şimdilik masaüstü yazılımları (PyAI) ve Arduino ile donanım projeleri (Quiz) geliştiriyoruz. Yapay zekâ ve donanım alanında yeni projeler üzerinde çalışmaya devam ediyoruz.",
          },
        ],
      },
      {
        title: "PyAI",
        items: [
          {
            q: "PyAI sohbetlerimi nerede saklıyor?",
            a: "Sohbetleriniz ve PyAI'ın öğrendikleri, programın yanındaki klasörde, yalnızca kendi bilgisayarınızda saklanır.",
          },
          {
            q: "PyAI hangi sistemlerde çalışır?",
            a: "PyAI, Windows 10 ve 11 (64 bit) için tek bir .exe dosyası olarak hazırlandı (yaklaşık 9 MB). Kurulum gerektirmez; dosyayı çalıştırmanız yeterli.",
          },
          {
            q: "Windows PyAI'ı açarken uyarı veriyor, güvenli mi?",
            a: "PyAI dijital olarak imzalanmadığı için Windows ilk açılışta \"Windows bilgisayarınızı korudu\" uyarısı gösterebilir. \"Ek bilgi\" ve ardından \"Yine de çalıştır\" ile açabilirsiniz. Dosyanın değiştirilmediğini PyAI sayfasındaki SHA-256 değeriyle doğrulayabilirsiniz.",
          },
        ],
      },
      {
        title: "Quiz",
        items: [
          {
            q: "Quiz'i kurmak için neler gerekiyor?",
            a: "Bir Arduino Uno, I2C modüllü 16x2 LCD ekran, 5 adet buton, bir buzzer, breadboard ve jumper kablolar. Hangi kablonun nereye takılacağı Quiz sayfasındaki bağlantı tablosunda.",
          },
          {
            q: "Quiz nasıl oynanır?",
            a: "D2 butonuyla oyun başlar. Her dört işlem sorusu için 20 saniyeniz var; cevabı A, B veya C butonuyla seçersiniz ve her doğru cevap 10 puan kazandırır. D2'ye kısa basınca soru pas geçilir, 3 saniye basılı tutunca oyun duraklar.",
          },
          {
            q: "Quiz'in kodunu değiştirebilir miyim?",
            a: "Evet. Quiz MIT lisansıyla paylaşılıyor: kodu kullanabilir, değiştirebilir ve paylaşabilirsiniz; lisans metnini korumanız yeterli. Kaynak kod GitHub'daki nxs-studio/Quiz reposunda.",
          },
        ],
      },
      {
        title: "İndirme",
        items: [
          {
            q: "Projeleri nasıl indirebilirim?",
            a: "Her projenin sayfasındaki \"İndir\" butonuyla. PyAI tek bir .exe dosyası (yaklaşık 9 MB); Quiz ise Arduino kodunu, bağlantı tablosunu ve kurulum anlatımını içeren bir .zip dosyası. Dosyalar GitHub üzerinden iner.",
          },
        ],
      },
      {
        title: "İletişim",
        items: [
          {
            q: "Sizinle nasıl iletişime geçebilirim?",
            a: "İletişim sayfasındaki formu doldurabilir ya da doğrudan e-posta gönderebilirsiniz.",
          },
          {
            q: "İş birliği teklifinde bulunabilir miyim?",
            a: "Elbette. Proje fikirlerine ve iş birliği tekliflerine açığız; iletişim sayfasından bize yazabilirsiniz.",
          },
        ],
      },
    ],
  },
  pages: {
    projects: {
      meta: {
        title: "Projeler — NeXuS",
        description: "NeXuS projeleri: Windows için sohbet botu PyAI ve Arduino ile çalışan matematik yarışması Quiz.",
      },
      eyebrow: "Portföyümüz",
      title: "Projelerimiz",
      subtitle: "Yazılımdan donanıma, üzerinde çalıştığımız tüm projeler.",
      filterLabel: "Kategoriye göre filtrele",
      filters: {
        all: "Tümü",
        app: "Uygulama",
        hardware: "Donanım",
      },
      count: "{n} proje listeleniyor",
      details: "İncele",
    },
    project: {
      back: "Tüm projeler",
      download: "İndir",
      viewSource: "GitHub'da görüntüle",
      version: "Sürüm",
      license: "Lisans",
      allRights: "Tüm hakları saklıdır",
      verify: {
        title: "Dosyayı doğrulama",
        body: "İndirdiğiniz dosyanın bizim yayınladığımızla aynı olduğunu, dosyanın bulunduğu klasörde PowerShell'i açıp şu komutla kontrol edebilirsiniz:",
        expected: "Çıkan SHA-256 değeri bununla aynı olmalı:",
      },
      features: "Özellikler",
      facts: "Bilgiler",
      platform: "Platform",
      language: "Dil",
      status: "Durum",
    },
    pyai: {
      meta: {
        title: "PyAI — NeXuS",
        description: "PyAI: tek dosyayla açılan, sohbetlerinizi kendi bilgisayarınızda saklayan Windows sohbet botu.",
      },
      intro:
        "PyAI, NeXuS'un ilk projesi. Kurulum gerektirmeyen bu sohbet botunu tek bir dosyayla açıp hemen konuşmaya başlayabilirsiniz. Sohbetleriniz ve PyAI'ın öğrendikleri programın yanındaki klasörde, yalnızca kendi bilgisayarınızda saklanır.",
      features: [
        { title: "Tek dosya", body: "Kurulum yok: PyAI.exe dosyasını çalıştırmanız yeterli." },
        {
          title: "Bilgisayarınızda kalır",
          body: "Sohbetler programın yanındaki klasörde, kendi bilgisayarınızda saklanır.",
        },
        { title: "Öğrenir", body: "Öğrendiklerini de sohbetlerle birlikte bilgisayarınızda tutar." },
        { title: "Python ile yazıldı", body: "PyAI, adını da aldığı Python diliyle geliştirildi." },
      ],
      platform: "Windows 10/11 (64 bit)",
      file: "Dosya",
      smartscreen: {
        title: "İlk açılışta Windows uyarısı",
        body: "PyAI dijital olarak imzalanmadığı için Windows ilk açılışta \"Windows bilgisayarınızı korudu\" (SmartScreen) uyarısı gösterebilir. Bu, imzasız programlarda görülen genel bir uyarıdır. Çalıştırmak için \"Ek bilgi\"ye, ardından \"Yine de çalıştır\"a tıklayın.",
      },
      fileValue: "PyAI.exe · yaklaşık 9 MB",
    },
    quiz: {
      meta: {
        title: "Quiz (Arduino) — NeXuS",
        description: "Quiz: Arduino Uno ile çalışan, LCD ekranlı, butonlu ve sesli matematik yarışması. Parça listesi ve bağlantı tablosu.",
      },
      intro:
        "Quiz, yazılımı donanımla buluşturduğumuz ilk projemiz. Arduino Uno üzerinde çalışan bu matematik yarışması toplama, çıkarma, çarpma ve bölme sorularını 16x2 LCD ekranda gösterir. Cevabı üç butondan biriyle seçersiniz; buzzer ise geri sayımı, doğru ve yanlış seslerini ve arka plan müziğini çalar.",
      features: [
        { title: "Dört işlem", body: "Toplama, çıkarma, çarpma ve bölme soruları rastgele üretilir; her oyunda farklı sorular gelir." },
        { title: "Süre ve puan", body: "Her soru için 20 saniye; doğru cevap 10 puan. Son 5 saniyede bip sesiyle uyarır." },
        { title: "Ses ve müzik", body: "Başlangıç melodisi, doğru/yanlış sesleri ve açılıp kapatılabilen arka plan müziği." },
        { title: "Pas ve duraklatma", body: "Zor bir soruyu pas geçebilir, oyunu istediğiniz an duraklatıp devam ettirebilirsiniz." },
      ],
      howTo: {
        title: "Nasıl oynanır?",
        steps: [
          "Arduino'yu çalıştırın: ekranda karşılama mesajının ardından \"Baslamak Icin Butona Bas\" yazısı görünür.",
          "D2 butonuna basın; başlangıç melodisi çalar ve ilk soru gelir.",
          "Her soru için 20 saniyeniz var. Süre ekranın sağ üst köşesinde geri sayar, son 5 saniyede bip sesi duyulur.",
          "Cevabı A (D8), B (D9) veya C (D10) butonuyla seçin. Doğru cevap 10 puan kazandırır; yanlışta doğru cevap ekranda gösterilir.",
          "D2'ye kısa basarak soruyu pas geçebilir, 3 saniye basılı tutarak oyunu duraklatıp devam ettirebilirsiniz.",
          "Müzik butonu (D11) arka plan müziğini açıp kapatır. 100 sorunun sonunda toplam puanınız ekranda görünür.",
        ],
      },
      parts: {
        title: "Gerekli parçalar",
        items: [
          "Arduino Uno",
          "16x2 LCD ekran (I2C modüllü, adres 0x27)",
          "5 adet buton (4 oyun butonu + 1 müzik butonu)",
          "Buzzer veya küçük hoparlör",
          "Breadboard ve jumper kablolar",
        ],
        library: "Kod, LiquidCrystal_I2C kütüphanesini kullanır; Arduino IDE'deki Kütüphane Yöneticisi'nden kurulabilir.",
      },
      wiring: {
        title: "Bağlantı tablosu",
        subtitle: "Her bileşenin hangi Arduino pinine bağlanacağı. Butonlar dahili pull-up direnciyle çalışır; ek direnç gerekmez.",
        image: "Tablonun görselini aç",
        headers: {
          component: "Bileşen",
          pin: "Bileşen pini",
          arduino: "Arduino pini",
          note: "Açıklama",
        },
        groups: [
          {
            component: "LCD ekran (I2C)",
            rows: [
              { pin: "GND", arduino: "GND", note: "Toprak (güç dönüşü)" },
              { pin: "VCC", arduino: "5V", note: "Besleme gerilimi" },
              { pin: "SDA", arduino: "A4 (SDA)", note: "I2C veri hattı (Uno için)" },
              { pin: "SCL", arduino: "A5 (SCL)", note: "I2C saat hattı (Uno için)" },
            ],
          },
          {
            component: "Buton 1 (D2)",
            rows: [
              { pin: "Birinci uç", arduino: "Dijital pin 2", note: "Başlat; kısa basış: pas, uzun basış: duraklat" },
              { pin: "Diğer uç", arduino: "GND", note: "" },
            ],
          },
          {
            component: "Buton 2 (D8)",
            rows: [
              { pin: "Birinci uç", arduino: "Dijital pin 8", note: "A şıkkı" },
              { pin: "Diğer uç", arduino: "GND", note: "" },
            ],
          },
          {
            component: "Buton 3 (D9)",
            rows: [
              { pin: "Birinci uç", arduino: "Dijital pin 9", note: "B şıkkı" },
              { pin: "Diğer uç", arduino: "GND", note: "" },
            ],
          },
          {
            component: "Buton 4 (D10)",
            rows: [
              { pin: "Birinci uç", arduino: "Dijital pin 10", note: "C şıkkı" },
              { pin: "Diğer uç", arduino: "GND", note: "" },
            ],
          },
          {
            component: "Müzik butonu",
            rows: [
              { pin: "Birinci uç", arduino: "Dijital pin 11 (mz_ak)", note: "Müziği açma/kapama" },
              { pin: "Diğer uç", arduino: "GND", note: "" },
            ],
          },
          {
            component: "Buzzer / hoparlör",
            rows: [
              { pin: "Artı (+) uç", arduino: "Dijital pin 6", note: "Ses efektleri ve melodiler (tone çıkışı)" },
              { pin: "Eksi (−) uç", arduino: "GND", note: "" },
            ],
          },
        ],
      },
      platform: "Arduino Uno",
      library: "Kütüphane",
      zip: {
        title: "Zip'in içinde neler var?",
        body: "Quiz.zip; Arduino kodunu (Quiz.ino), bağlantı tablosunu (BAGLANTI.md ve görseli), kurulum anlatımını (README.md) ve MIT lisansını içerir. Zip'i açıp Quiz klasöründeki Quiz.ino dosyasını Arduino IDE ile açmanız yeterli.",
      },
    },
    about: {
      meta: {
        title: "Hakkımızda — NeXuS",
        description: "NeXuS kimdir, neden kod yazar? Hikâyemiz, değerlerimiz ve yol haritamız.",
      },
      eyebrow: "Hakkımızda",
      title: "Biz kimiz ve neden kod yazıyoruz?",
      subtitle: "Merhaba, biz NeXuS'uz. Amacımız dünyayı değiştirebilecek yazılımlar yapmak.",
      valuesSubtitle: "İşimizi şu dört ilkeyle yapıyoruz.",
      story: {
        eyebrow: "Hikâyemiz",
        title: "Küçük başladık, hedefimiz büyük",
        paragraphs: [
          "NeXuS, 24 Mayıs 2026'da kuruldu. O günden beri tek bir hedef için kod yazıyoruz: insanların işine yarayan, dünyayı değiştirebilecek yazılımlar üretmek.",
          "İlk projemiz PyAI oldu: kurulum gerektirmeyen, sohbetlerinizi kendi bilgisayarınızda saklayan bir sohbet botu. Ardından yazılımı donanımla buluşturduk ve Arduino ile çalışan, LCD ekranlı bir matematik yarışması olan Quiz'i geliştirdik.",
          "Her projede yeni bir şey öğreniyor, öğrendiklerimizi de paylaşıyoruz.",
          "Paylaşmayı önemsiyoruz: Quiz açık kaynaklıdır; kodu MIT lisansıyla GitHub'da herkese açık. PyAI ise ücretsiz olarak indirilebilir. Tüm projelerimizi GitHub hesabımızdan (github.com/nxs-studio) takip edebilirsiniz.",
        ],
      },
      facts: [
        { label: "Kuruluş", value: "24 Mayıs 2026'dan beri aktif" },
        { label: "Odak noktamız", value: "Yazılım geliştirme" },
        { label: "Vizyonumuz", value: "Dünyayı değiştirebilecek yazılımlar üretmek" },
      ],
    },
    contact: {
      meta: {
        title: "İletişim — NeXuS",
        description: "Proje fikirleriniz, iş birliği teklifleriniz ve sorularınız için NeXuS'a yazın.",
      },
      eyebrow: "Birlikte başlayalım",
      title: "İletişim",
      subtitle: "Proje fikirleriniz, iş birliği teklifleriniz ve sorularınız için bize yazın.",
      form: {
        title: "Bize mesaj gönderin",
        name: "Adınız",
        email: "E-posta adresiniz",
        subject: "Konu",
        message: "Mesajınız",
        send: "Mesajı Gönder",
        sending: "Gönderiliyor…",
        success: "Mesajınız bize ulaştı. Teşekkür ederiz!",
        error: "Mesaj gönderilemedi. Lütfen tekrar deneyin ya da doğrudan e-posta gönderin.",
        noteService: "Form, mesajınızı Web3Forms hizmeti aracılığıyla e-posta adresimize iletir. Bilgileriniz yalnızca size dönüş yapmak için kullanılır.",
        noteMail: "Gönder'e bastığınızda e-posta uygulamanız, mesajınız hazır şekilde açılır.",
        mailSubject: "NeXuS sitesinden mesaj",
      },
      info: {
        email: "E-posta",
        github: "GitHub",
        time: "Yerel saat",
        timeLabel: "Türkiye",
      },
    },
    faq: {
      meta: {
        title: "Sıkça Sorulan Sorular — NeXuS",
        description: "NeXuS, PyAI, Quiz, indirmeler ve iletişim hakkında sık sorulan sorular.",
      },
      eyebrow: "Merak Edilenler",
      title: "Sıkça sorulan sorular",
      subtitle: "NeXuS ve projelerimiz hakkında merak edilenler.",
      ask: {
        title: "Sorunuzun cevabı burada yok mu?",
        body: "Bize yazın, size dönüş yapalım.",
        cta: "İletişime Geç",
      },
    },
  },
  projects: {
    pyai: {
      title: "PyAI",
      tag: "Chatbot",
      body: "NeXuS'un ilk projesi. Tek dosyayla açılan bir sohbet botu; sohbetleriniz ve öğrendikleri yalnızca kendi bilgisayarınızda kalır.",
    },
    quiz: {
      title: "Quiz",
      tag: "Arduino",
      body: "Arduino ile çalışan bir matematik yarışması: dört işlem soruları LCD ekranda görünür, cevaplar üç butonla seçilir, buzzer ses efektlerini ve müziği çalar.",
    },
  },
  design: {
    meta: {
      title: "Tasarım Sistemi — NeXuS",
      description: "NeXuS sitesinde kullanılan renkler, yazı tipleri ve bileşenler.",
    },
    eyebrow: "Tasarım Sistemi",
    title: "NeXuS tasarım dili",
    subtitle:
      "Sitenin tüm sayfalarında kullanılan renkler, yazı tipleri ve bileşenler. Sağ üstteki düğmeyle açık ve koyu tema arasında geçiş yapabilirsiniz.",
    note: "Bu sayfa geliştirme amaçlıdır ve arama motorlarında listelenmez.",
    colors: {
      eyebrow: "Renkler",
      title: "Renk paleti",
      subtitle:
        "Logodaki neon camgöbeğinden türetildi. Açık temada okunabilirlik için vurgu rengi koyulaşır.",
    },
    type: {
      eyebrow: "Tipografi",
      title: "Yazı tipleri",
      display: "Başlıklar · Space Grotesk",
      body: "Metin · Inter",
      mono: "Etiketler · JetBrains Mono",
      sample: "Geleceği kodluyoruz.",
      paragraph:
        "Fikirlerden dijital deneyimlere uzanan yolculuğumuzu keşfedin. Türkçe karakter testi: çğıöşü ÇĞİÖŞÜ.",
    },
    components: {
      eyebrow: "Bileşenler",
      buttons: "Butonlar",
      badges: "Rozetler",
      cards: "Kartlar",
      sections: "Bölüm başlıkları",
      primary: "Projeleri Keşfet",
      outline: "Hakkımızda",
      ghost: "Daha fazla",
      external: "MicroCore",
      live: "Yayında",
      soon: "Yakında",
      partner: "Partner",
      details: "İncele",
      sampleEyebrow: "Portföyümüz",
      sampleTitle: "Projelerimiz",
      sampleSubtitle: "Üzerinde çalıştıklarımız ve yayında olanlar.",
    },
  },
  notFound: {
    title: "Sayfa bulunamadı",
    body: "Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.",
    home: "Ana sayfaya dön",
    links: "Belki bunlara bakmak istersiniz:",
  },
  error: {
    title: "Bir şeyler ters gitti",
    body: "Beklenmeyen bir hata oluştu. Lütfen sayfayı yenileyin.",
  },
} as const;
