/*
 * Proje listesi.
 * Yeni proje eklemek için bu diziye bir nesne ekleyin. Alanlar:
 *   id        : benzersiz kısa ad (terminalde "open <id>" ile açılır)
 *   title     : görünen ad
 *   year      : yıl (sıralama için)
 *   category  : "iot" | "embedded" | "tools" | "web" | "fun" | "work"
 *   desc      : bir iki cümlelik açıklama
 *   tags      : teknolojiler
 *   repo      : GitHub depo adı (yıldız sayısı otomatik çekilir)  [isteğe bağlı]
 *   links     : { demo, site, download, store }                   [isteğe bağlı]
 *   image     : ekran görüntüsü yolu                               [isteğe bağlı]
 *   featured  : true ise üstteki "pinned" bölümünde ekran görüntüsüyle görünür
 *   snippet   : ekran görüntüsü yoksa kartta gösterilecek kısa terminal çıktısı
 *   type      : (öne çıkanlar için) ne olduğu, ör. "Masaüstü uygulaması · Windows & Linux"
 *   highlights: (öne çıkanlar için) 2-3 maddelik "ne yapar" listesi
 */
window.CATEGORIES = {
  iot:      "IoT & Endüstriyel",
  embedded: "Gömülü & Donanım",
  tools:    "Linux & Araçlar",
  web:      "Web & Mobil",
  fun:      "Oyun & Eğlence",
  work:     "İş Projeleri"
};

window.PROJECTS = [
  /* ---------- Öne çıkanlar ---------- */
  {
    id: "mqtt-workbench", title: "MQTT Workbench", year: 2026, category: "iot", featured: true,
    type: "Masaüstü uygulaması · Windows & Linux",
    highlights: ["Broker'a bağlanıp topic'leri canlı izleme", "Mesaj yayınlama, trafiği kaydedip yeniden oynatma", "Cihaz simülasyonuyla donanım olmadan test"],
    desc: "MQTT trafiğini izleme, mesaj yayınlama, kayıtları yeniden oynatma ve cihaz simülasyonu için masaüstü uygulaması. Windows ve Linux için.",
    tags: [".NET", "MQTT 3.1.1 / 5.0", "Masaüstü"],
    image: "images/projects/mqtt-workbench.jpg",
    links: {
      site: "https://anilaras.com.tr/mqtt-workbench-website/",
      download: "/mqttworkbench/0.1.5/MQTT-Workbench-0.1.5-win-x64-setup.exe"
    }
  },
  {
    id: "tedit", title: "TEDIT", year: 2026, category: "tools", featured: true,
    type: "Terminal uygulaması · Linux & Windows",
    highlights: ["Seri konsol, metin ve hex editörü aynı pencerede", "32 sekme, arka plandaki seri portlar okunmaya devam eder", "ncurses dahil hiçbir bağımlılık gerektirmez"],
    desc: "Seri konsol, metin ve hex editörünü tek bir terminal çalışma alanında birleştiren, bağımlılıksız TUI uygulaması. ncurses bile gerekmez.",
    tags: ["C", "POSIX", "termios", "TUI"],
    repo: "tedit", image: "images/projects/tedit.jpg"
  },
  {
    id: "lumos", title: "Lumos", year: 2025, category: "tools", featured: true,
    type: "Linux arka plan servisi",
    highlights: ["Webcam ile ortam ışığını ölçüp parlaklığı ayarlar", "Görüntü kaydetmez, kare RAM'de işlenip atılır", "Masaüstü ve terminal arayüzü, harici monitör desteği"],
    desc: "Webcam'den ortam ışığını ölçerek ekran parlaklığını otomatik ayarlayan Linux daemon'u. Görüntü kaydetmez. GUI ve TUI arayüzü var.",
    tags: ["C", "Linux", "Daemon", "TUI"],
    repo: "lumos",
    snippet: "ortam ışığı  ▁▂▃▄▅▆▇█▇▆\nparlaklık    ██████████▒▒▒▒  68%\nmod          auto\nkayıt        yok (RAM'de işlenip atılır)"
  },
  {
    id: "modterm", title: "ModTerm", year: 2026, category: "iot", featured: true,
    type: "Masaüstü uygulaması · Linux & Windows",
    highlights: ["Seri terminal ve Modbus RTU/ASCII aracı bir arada", "RS-485 cihaz testi, devreye alma ve arıza tespiti", "Türkçe ve İngilizce arayüz"],
    desc: "Endüstriyel seri terminal ve Modbus RTU/ASCII çalışma tezgahı. RS-485 cihaz testi, devreye alma ve protokol geliştirme için.",
    tags: ["Python", "Modbus", "RS-485"],
    repo: "ModTerm",
    snippet: "TX → 01 03 00 00 00 0A C5 CD\nRX ← 01 03 14 00 19 00 2A 01 F4 …\n     slave 1 · read holding regs\n     40001..40010 ✓ CRC ok"
  },

  /* ---------- IoT & Endüstriyel ---------- */
  {
    id: "teltonika", title: "Teltonika Client", year: 2022, category: "iot",
    desc: "Teltonika GPS takip cihazlarıyla haberleşen .NET 6 istemcisi.",
    tags: ["C#", ".NET 6", "GPS"], repo: "Teltonika-Client-.Net-6"
  },
  {
    id: "akilli-sera", title: "Akıllı Sera İklimlendirme", year: 2024, category: "iot",
    desc: "Sera ortamını sensörlerle izleyip iklimlendirmeyi yöneten sistem.",
    tags: ["PHP", "IoT", "Sensör"], repo: "akilli-sera-iklimlendirme-sistemi"
  },
  {
    id: "ekap-monitor", title: "EKAP Monitor", year: 2026, category: "iot",
    desc: "EKAP'taki açık ihaleleri takip eden, yerel bir LLM ile ilgili olanları ayıklayıp e-postayla bildiren Docker servisi.",
    tags: ["Node.js", "Playwright", "LLM", "Docker"], repo: "ekap-monitor"
  },
  {
    id: "esp-weather", title: "ESP Hava İstasyonu", year: 2022, category: "iot",
    desc: "ESP mikrodenetleyici ile kurulmuş hava istasyonu.",
    tags: ["C++", "ESP", "Arduino"], repo: "ESPWeatherStation"
  },
  {
    id: "rov", title: "Raspberry Pi ROV Kumandası", year: 2017, category: "iot",
    desc: "Ağ üzerinden kontrol edilen insansız sualtı aracı (ROV) için Raspberry Pi yazılımı. µMarine Ar-Ge grubundaki çalışmalardan.",
    tags: ["Python", "Raspberry Pi", "ROV"], repo: "Network-Remote-RasberryPi-ROV"
  },
  {
    id: "web-remote", title: "Web Uzaktan Kumanda", year: 2017, category: "iot",
    desc: "Web üzerinden araç kontrolü için PHP, C ve Python ile yapılmış IoT projesi.",
    tags: ["PHP", "C", "Python"], repo: "Web_remote_control"
  },

  /* ---------- Gömülü & Donanım ---------- */
  {
    id: "gps-angle", title: "GPS Angle Find", year: 2018, category: "embedded",
    desc: "GPS verisinden açı (yön) hesaplayan Arduino kütüphanesi.",
    tags: ["C++", "Arduino", "GPS"], repo: "GPS-ANGLE-FIND"
  },
  {
    id: "osram-ir", title: "OSRAM LED IR Kodları", year: 2019, category: "embedded",
    desc: "OSRAM Led Star+ RGBW ampul kumandasının çözülmüş IR (NEC) kodları. Kendi projelerinizde ampulü kontrol etmek için.",
    tags: ["IR", "NEC", "Hardware hacking"], repo: "OSRAM-Led-Star-RGBW-Remote-E27-9W-Remote-control-codes"
  },
  {
    id: "softpwm", title: "libSoftPwm (FreeBSD)", year: 2019, category: "embedded",
    desc: "Banana Pi üzerinde FreeBSD ile yazılımsal PWM üreten kütüphane.",
    tags: ["C", "FreeBSD", "Banana Pi"], repo: "libSoftPwm-FreeBSD-BananaPi"
  },
  {
    id: "i2c-lcd", title: "Raspberry Pi I2C LCD", year: 2018, category: "embedded",
    desc: "16x2 I2C LCD ekran sürücüsü.",
    tags: ["Python", "I2C", "Raspberry Pi"], repo: "RaspberryPi-i2c-lcd-module"
  },
  {
    id: "bananapi-ir", title: "Banana Pi IR", year: 2017, category: "embedded",
    desc: "Banana Pi ile kızılötesi kontrol için bash betiği.",
    tags: ["Shell", "IR", "Banana Pi"], repo: "BananaPi_IR"
  },

  /* ---------- Linux & Araçlar ---------- */
  {
    id: "tmux-tr", title: "Türkçe Q için tmux", year: 2025, category: "tools",
    desc: "Türkçe Q klavye kullananlar için ergonomik, ek font gerektirmeyen minimalist tmux yapılandırması.",
    tags: ["Shell", "tmux"], repo: "Turkce-Q-Klavye-icin-Minimalist-Tmux-Yapilandirmasi"
  },
  {
    id: "change-tracker", title: "Website Change Tracker", year: 2025, category: "tools",
    desc: "Takip ettiğiniz web sitelerini belirlediğiniz aralıklarla kontrol edip değişiklik olunca bildirim gönderen Chrome eklentisi.",
    tags: ["JavaScript", "Chrome Extension"], repo: "Website-Change-Tracker"
  },
  {
    id: "dns-notifier", title: "DNS Change Notifier", year: 2016, category: "tools",
    desc: "Bir alan adının DNS kaydı değiştiğinde masaüstü bildirimi gösteren betik.",
    tags: ["Shell", "DNS"], repo: "dnschangenotifier"
  },

  /* ---------- Web & Mobil ---------- */
  {
    id: "kuafor-kasa", title: "Kuaför Kasa & Randevu", year: 2025, category: "web",
    desc: "Gelir-gider takibi, personel bazlı raporlama ve müşterilerin kendi randevusunu alabildiği takvimle kuaför işletme yönetimi.",
    tags: ["PHP", "FullCalendar"], repo: "KuaforKasa"
  },
  {
    id: "pts", title: "Personel Takip Sistemi", year: 2025, category: "web",
    desc: "Kurum içi personel yönetimini dijitalleştiren ve raporlamayı hızlandıran takip otomasyonu.",
    tags: ["Web", "Veritabanı"], repo: "PersonelTakipSistemi_vt"
  },
  {
    id: "ipgeo", title: "IP Geolocation API", year: 2025, category: "web",
    desc: "IP adresinden şehir, ülke, para birimi ve dil bilgisi döndüren RESTful API servisi.",
    tags: ["C#", "REST API"], repo: "IPGeolocation_New"
  },
  {
    id: "justnote", title: "JustNote", year: 2021, category: "web",
    desc: "Tamamen Java ile yazılmış Android not alma uygulaması.",
    tags: ["Java", "Android"], repo: "JustNote_Android_App"
  },

  /* ---------- Oyun & Eğlence ---------- */
  {
    id: "paperrace", title: "PaperRace", year: 2022, category: "fun",
    desc: "Android için Java ve LibGDX ile yazılmış hyper-casual yarış oyunu.",
    tags: ["Java", "LibGDX", "Android"], repo: "PaperRace"
  },
  {
    id: "pong", title: "MonoGame Pong", year: 2025, category: "fun",
    desc: "MonoGame ile klasik Pong'un yeniden yorumu.",
    tags: ["C#", "MonoGame"], repo: "monogame_pong"
  },
  {
    id: "mini-c", title: "Eğlenceli Mini C Projeleri", year: 2025, category: "fun",
    desc: "Rastgele yürüyüş, görüntü işleme, BIFF filtresi, repdigit gibi küçük deneyler.",
    tags: ["C", "C++"], repo: "fun-mini-c-projects"
  },

  /* ---------- İş projeleri (CV'den) ---------- */
  {
    id: "mlops", title: "MLOps Altyapısı", year: 2024, category: "work",
    desc: "Görsentam'da yapay zeka modellerinin eğitim, test, versiyonlama ve API üzerinden servis edilmesini otomatikleştiren altyapı.",
    tags: ["MLOps", "GPU", "Linux"]
  },
  {
    id: "proxmox", title: "GPU Sanallaştırma (Proxmox)", year: 2024, category: "work",
    desc: "NVIDIA A4500 GPU'lu sanal sunucular için Proxmox kurulumu. Ağ, snapshot ve yedekleme yönetimi de dahil.",
    tags: ["Proxmox", "Sanallaştırma", "Red Hat"]
  },
  {
    id: "wiome-otopark", title: "Akıllı Otopark & Giriş Kapısı", year: 2021, category: "work",
    desc: "Wiome'da devre tasarımından gömülü yazılıma, Android uygulamasından sunucu tarafına kadar uçtan uca geliştirilen ürün.",
    tags: ["Elektronik", "Embedded", "Android", ".NET"]
  },
  {
    id: "wiome-build", title: "Wiome Build System", year: 2022, category: "work",
    desc: "Farklı donanım revizyonları için tek kod tabanından firmware derleyip Android uygulaması üzerinden cihazlara dağıtan otomatik güncelleme sistemi.",
    tags: ["PowerShell", ".NET", "OTA"]
  },
  {
    id: "e-imza", title: "Belge Doğrulama & E-İmza", year: 2022, category: "work",
    desc: "Laboratuvar raporlarını QR kodlu doğrulanabilir belgeye dönüştüren ve e-imza donanımıyla imzalama akışı ekleyen sistem.",
    tags: [".NET MVC", "PostgreSQL", "Java"]
  },
  {
    id: "belediye", title: "Belediye Uygulamaları", year: 2021, category: "work",
    desc: "Bursa BB kentsel dönüşüm (CBS) uygulaması ve Sakarya BB \"Spor Şehri\" mobil uygulaması için yönetim paneli ve REST API.",
    tags: [".NET MVC", "Web API", "PostgreSQL"]
  }
];
