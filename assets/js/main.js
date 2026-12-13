/* anilaras.com.tr — sayfa davranışları. Kütüphane yok, derleme yok. */
(function () {
  "use strict";

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var PROJECTS = window.PROJECTS || [];
  var CATS = window.CATEGORIES || {};
  var GH = "anilaras";
  var CAREER_START = new Date(2017, 0, 1);
  var GUN = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  var AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var AY_UZUN = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var stars = {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function hms(d) { return two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds()); }
  function repoUrl(p) { return p.repo ? "https://github.com/" + GH + "/" + p.repo : null; }
  function mainUrl(p) { return (p.links && (p.links.demo || p.links.site)) || repoUrl(p); }
  function ext(url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""; }

  /* ---------------- motd: gerçek "son giriş" ---------------- */
  (function motd() {
    var el = $("#motd"), prev = null;
    try { prev = localStorage.getItem("lastLogin"); localStorage.setItem("lastLogin", Date.now()); } catch (e) {}
    if (!prev) { el.textContent = "Welcome to anilaras.com.tr — ilk girişiniz, hoş geldiniz."; return; }
    var d = new Date(+prev);
    el.textContent = "Last login: " + GUN[d.getDay()] + " " + AY[d.getMonth()] + " " + two(d.getDate()) + " " +
      hms(d) + " " + d.getFullYear() + " from tarayıcınız";
  })();

  /* ---------------- uptime + tmux saati ---------------- */
  function uptimeText(now) {
    var y = now.getFullYear() - CAREER_START.getFullYear(), m = now.getMonth() - CAREER_START.getMonth();
    if (m < 0) { y--; m += 12; }
    var t = now.getTime() / 1000;
    var l1 = (0.32 + 0.3 * Math.abs(Math.sin(t / 9))).toFixed(2);
    var l5 = (0.30 + 0.12 * Math.abs(Math.sin(t / 60))).toFixed(2);
    var l15 = (0.28 + 0.05 * Math.abs(Math.sin(t / 300))).toFixed(2);
    return " " + hms(now) + " up " + y + " yıl " + m + " ay, 1 user, load average: " + l1 + ", " + l5 + ", " + l15;
  }
  function tick() {
    var now = new Date();
    $("#uptime").textContent = uptimeText(now);
    $("#clock").textContent = '"aras" ' + two(now.getHours()) + ":" + two(now.getMinutes()) + " " +
      two(now.getDate()) + "-" + AY[now.getMonth()] + "-" + String(now.getFullYear()).slice(2);
  }
  tick();
  setInterval(tick, 1000);
  $("#manDate").textContent = AY_UZUN[new Date().getMonth()] + " " + new Date().getFullYear();

  /* ---------------- ASCII avatar ---------------- */
  var RAMP = " .:-=+*#%@";
  var img = $("#avatarImg"), asciiEl = $("#ascii"), avatar = $("#avatar");
  function drawAscii() {
    if (!img.complete || !img.naturalWidth) return;
    var cols = 40;
    // yüze odaklanmak için fotoğrafın ortasını kırp
    var W = img.naturalWidth, H = img.naturalHeight;
    var sx = W * 0.14, sy = 0, sw = W * 0.78, sh = H * 0.875;
    var rows = Math.round(cols * (sh / sw) * 0.6);
    var c = document.createElement("canvas");
    c.width = cols; c.height = rows;
    var ctx = c.getContext("2d");
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    var px;
    try { px = ctx.getImageData(0, 0, cols, rows).data; } catch (e) { avatar.classList.add("is-photo"); return; }
    // parlaklık + histogram eşitleme (düz duvar yüzü bastırmasın diye)
    var lum = [], hist = new Array(256).fill(0), i;
    for (i = 0; i < px.length; i += 4) {
      var v = Math.round(0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]);
      lum.push(v); hist[v]++;
    }
    var cdf = [], acc = 0;
    for (i = 0; i < 256; i++) { acc += hist[i]; cdf[i] = acc / lum.length; }
    var light = document.documentElement.getAttribute("data-theme") === "light";
    var out = "";
    for (i = 0; i < lum.length; i++) {
      var n = cdf[lum[i]];
      if (light) n = 1 - n;
      out += RAMP[Math.min(RAMP.length - 1, Math.floor(n * RAMP.length))];
      if ((i + 1) % cols === 0) out += "\n";
    }
    asciiEl.textContent = out;
    var cs = getComputedStyle(avatar);
    var w = avatar.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    asciiEl.style.fontSize = (w / (cols * 0.6)).toFixed(2) + "px";
    asciiEl.style.minHeight = "0";
  }
  avatar.classList.add("is-photo"); // küçük boyutta foto daha iyi seçiliyor; ASCII üstüne gelince
  if (img.complete) drawAscii(); else img.addEventListener("load", drawAscii);
  window.addEventListener("resize", function () { clearTimeout(drawAscii.t); drawAscii.t = setTimeout(drawAscii, 150); });
  function toggleAvatar() {
    var photo = avatar.classList.toggle("is-photo");
    $("#avatarToggle").textContent = photo ? "[ascii]" : "[foto]";
  }
  $("#avatarToggle").addEventListener("click", toggleAvatar);
  asciiEl.addEventListener("click", toggleAvatar);

  /* ---------------- öne çıkan projeler (vitrin) ---------------- */
  function btnsHTML(p) {
    var l = [];
    if (p.links && p.links.demo) l.push('<a class="btn btn--go" href="' + esc(p.links.demo) + '"' + ext(p.links.demo) + ">▶ Tarayıcıda oyna</a>");
    if (p.links && p.links.site) l.push('<a class="btn btn--go" href="' + esc(p.links.site) + '"' + ext(p.links.site) + ">Web sitesi →</a>");
    if (p.links && p.links.download) l.push('<a class="btn" href="' + esc(p.links.download) + '">İndir (Windows)</a>');
    if (p.links && p.links.store) l.push('<a class="btn" href="' + esc(p.links.store) + '"' + ext(p.links.store) + ">Mağazada</a>");
    if (p.repo) l.push('<a class="btn' + (l.length ? "" : " btn--go") + '" href="' + repoUrl(p) + '" target="_blank" rel="noopener">Kaynak kod</a>');
    return l.join("");
  }
  function starHTML(p) { return p.repo ? '<span class="star" data-repo="' + esc(p.repo) + '"></span>' : ""; }

  $("#showcase").innerHTML = PROJECTS.filter(function (p) { return p.featured; }).map(function (p) {
    var media = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' ekran görüntüsü" loading="lazy">'
      : '<pre class="show__snippet">' + esc(p.snippet || "$ ./" + p.id) + "</pre>";
    var url = mainUrl(p);
    var open = url
      ? '<a class="show__media panel" href="' + esc(url) + '"' + ext(url) + ' tabindex="-1" aria-hidden="true">'
      : '<div class="show__media panel">';
    return '<article class="show">' +
      open + '<span class="panel__title">' + esc(p.id) + "/</span>" + media + (url ? "</a>" : "</div>") +
      '<div class="show__text">' +
        '<p class="show__type">' + esc(p.type || CATS[p.category] || "") + "</p>" +
        "<h3>" + esc(p.title) + " " + starHTML(p) + "</h3>" +
        '<p class="show__desc">' + esc(p.desc) + "</p>" +
        (p.highlights ? '<ul class="show__list">' + p.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" : "") +
        '<p class="show__tech">' + esc((p.tags || []).join(" · ")) + "</p>" +
        '<div class="show__btns">' + btnsHTML(p) + "</div>" +
      "</div></article>";
  }).join("");

  /* ---------------- diğer projeler (kartlar) ---------------- */
  var state = { cat: "all", q: "" };
  var REST = PROJECTS.filter(function (p) { return !p.featured; });

  function renderChips() {
    var counts = {};
    REST.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
    var html = '<button class="chip" type="button" aria-pressed="true" data-cat="all">Tümü <span class="n">' + REST.length + "</span></button>";
    Object.keys(CATS).forEach(function (k) {
      if (counts[k]) html += '<button class="chip" type="button" aria-pressed="false" data-cat="' + k + '">' + esc(CATS[k]) + ' <span class="n">' + counts[k] + "</span></button>";
    });
    $("#chips").innerHTML = html;
  }
  $("#chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.getAttribute("data-cat");
    $$(".chip").forEach(function (f) { f.setAttribute("aria-pressed", String(f === b)); });
    renderCards();
  });

  function smallLinks(p) {
    var l = [];
    if (p.links && p.links.demo) l.push('<a class="play" href="' + esc(p.links.demo) + '"' + ext(p.links.demo) + ">▶ oyna</a>");
    if (p.links && p.links.site) l.push('<a href="' + esc(p.links.site) + '"' + ext(p.links.site) + ">site</a>");
    if (p.repo) l.push('<a href="' + repoUrl(p) + '" target="_blank" rel="noopener">kaynak kod →</a>');
    return l.join("");
  }
  function renderCards() {
    var q = state.q.toLocaleLowerCase("tr");
    // arama yapılınca öne çıkanlar da sonuçlara girsin
    var pool = q ? PROJECTS : REST;
    var list = pool.filter(function (p) {
      if (state.cat !== "all" && p.category !== state.cat) return false;
      if (!q) return true;
      return (p.id + " " + p.title + " " + p.desc + " " + (p.type || "") + " " + (p.tags || []).join(" ") + " " + (CATS[p.category] || "")).toLocaleLowerCase("tr").indexOf(q) !== -1;
    }).sort(function (a, b) { return b.year - a.year || a.title.localeCompare(b.title, "tr"); });

    // filtre/arama yokken ilk 8'i göster, gerisi "tümünü göster" ile
    var LIMIT = 8;
    var filtered = q || state.cat !== "all";
    var shown = filtered || state.all ? list : list.slice(0, LIMIT);

    $("#plist").innerHTML = shown.map(function (p) {
      var work = p.category === "work";
      var url = work ? null : mainUrl(p);
      var title = url ? '<a href="' + esc(url) + '"' + ext(url) + ">" + esc(p.title) + "</a>" : esc(p.title);
      var meta = esc(CATS[p.category] || "") + " · " + (work ? "kapalı kaynak" : p.year);
      var link = "";
      if (p.links && p.links.demo) link = '<a class="play" href="' + esc(p.links.demo) + '"' + ext(p.links.demo) + ">▶ oyna</a>";
      else if (p.repo) link = '<a href="' + repoUrl(p) + '" target="_blank" rel="noopener">kaynak →</a>';
      return '<li class="pitem' + (work ? " pitem--work" : "") + '">' +
        '<div class="pitem__head"><h4>' + title + "</h4>" +
          '<p class="pitem__meta">' + meta + " " + starHTML(p) + "</p></div>" +
        '<p class="pitem__desc">' + esc(p.desc) + '<span class="pitem__tags">' + esc((p.tags || []).join(" · ")) + "</span></p>" +
        '<p class="pitem__link">' + link + "</p>" +
        "</li>";
    }).join("");
    $("#empty").hidden = list.length > 0;
    var more = $("#moreBtn");
    more.hidden = shown.length >= list.length;
    more.textContent = "Tümünü göster (" + list.length + ")";
    paintStars();
  }
  $("#moreBtn").addEventListener("click", function () { state.all = true; renderCards(); });
  $("#search").addEventListener("input", function (e) { state.q = e.target.value.trim(); renderCards(); });

  function loadStars() {
    try {
      var c = sessionStorage.getItem("gh-stars");
      if (c) { stars = JSON.parse(c); paintStars(); return; }
    } catch (e) {}
    fetch("https://api.github.com/users/" + GH + "/repos?per_page=100")
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (repos) {
        repos.forEach(function (r) { stars[r.name] = r.stargazers_count; });
        try { sessionStorage.setItem("gh-stars", JSON.stringify(stars)); } catch (e) {}
        paintStars();
      })
      .catch(function () {});
  }
  function paintStars() {
    $$(".star[data-repo]").forEach(function (s) {
      var n = stars[s.getAttribute("data-repo")];
      s.textContent = n ? "★ " + n : "";
    });
  }

  /* ---------------- tmux: aktif pencere ---------------- */
  var winLinks = $$("#tmuxWins a");
  function setActive(n) {
    winLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-win") === String(n)); });
  }
  setActive(0);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.getAttribute("data-win")); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$(".win").forEach(function (s) { io.observe(s); });
  }
  function gotoWin(n) {
    var s = document.querySelector('.win[data-win="' + n + '"]');
    if (s) s.scrollIntoView({ behavior: "smooth" });
  }

  /* sekmeden çıkınca tmux gibi "detach" */
  var realTitle = document.title;
  document.addEventListener("visibilitychange", function () {
    document.title = document.hidden ? "[detached (from session anil)]" : realTitle;
  });

  /* ---------------- tema ---------------- */
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
    $('meta[name="theme-color"]').setAttribute("content", t === "light" ? "#fbf1c7" : "#1d2021");
    $("#themeName").textContent = t;
    drawAscii();
  }
  function toggleTheme() { setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light"); }
  $("#themeName").textContent = document.documentElement.getAttribute("data-theme");
  $("#themeBtn").addEventListener("click", toggleTheme);

  /* ---------------- bildirim ---------------- */
  var toastT;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------------- retro mod ---------------- */
  var KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  var kpos = 0;
  function retro() {
    var on = !document.body.classList.contains("retro");
    if (on && !document.getElementById("pixelFont")) {
      var l = document.createElement("link");
      l.id = "pixelFont"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";
      document.head.appendChild(l);
    }
    document.body.classList.toggle("retro", on);
    toast(on ? "RETRO MOD · +30 HAYAT" : "retro mod kapandı");
  }

  /* ---------------- terminal ---------------- */
  var term = $("#term"), out = $("#termOut"), input = $("#termIn"), body = $("#termBody");
  var hist = [], hpos = 0, booted = false;

  function print(html) {
    var pre = document.createElement("pre");
    pre.innerHTML = html;
    out.appendChild(pre);
    body.scrollTop = body.scrollHeight;
  }
  function openTerm() {
    term.hidden = false;
    if (!booted) {
      booted = true;
      print('<span class="t-dim">' + esc($("#motd").textContent) + "</span>");
      print('Komutlar için <span class="t-y">help</span>. Çıkış: <span class="t-y">exit</span>, Esc ya da Ctrl+D.\n ');
    }
    setTimeout(function () { input.focus(); }, 20);
  }
  function closeTerm() { term.hidden = true; }

  function byId(id) { id = (id || "").toLowerCase().replace(/[\/*]$/, ""); return PROJECTS.filter(function (p) { return p.id === id; })[0]; }
  function pad(s, n) { s = String(s); while (s.length < n) s += " "; return s; }

  var SECTIONS = { "~": 0, home: 0, projects: 1, projeler: 1, man: 2, about: 2, hakkimda: 2, log: 3, deneyim: 3, mail: 4, contact: 4, iletisim: 4 };
  var C = {
    help: function () {
      return [
        '<span class="t-y">GNU bash, sürüm anilaras.com.tr</span>',
        "  whoami | uptime | uname -a        sistem",
        "  ls [-l] [kategori]                projeleri listele",
        "  cat &lt;proje&gt;                       detay",
        "  open &lt;proje&gt;                      yeni sekmede aç",
        "  cd projects|man|log|mail          bölüme git",
        "  man anil | last | finger anil     hakkımda",
        "  theme | clear | history | exit",
        '<span class="t-dim">Tab tamamlar, ↑/↓ geçmiş. Sayfada Ctrl+b ardından 0-4 tmux gibi çalışır.</span>'
      ].join("\n");
    },
    whoami: function () { return "anil"; },
    id: function () { return "uid=1000(anil) gid=1000(anil) groups=1000(anil),4(adm),20(dialout),998(docker)"; },
    hostname: function () { return "aras"; },
    uname: function (a) {
      return a[0] === "-a" ? "Linux aras 6.12.0-anil #1 SMP PREEMPT_DYNAMIC " + GUN[new Date().getDay()] + " x86_64 GNU/Linux" : "Linux";
    },
    uptime: function () { return uptimeText(new Date()); },
    ls: function (a) {
      var long = a[0] === "-l" || a[0] === "-la";
      if (long) a = a.slice(1);
      var cat = (a[0] || "").replace(/^--?/, "").replace(/\/$/, "");
      if (cat === "projects" || cat === "~/projects") cat = "";
      if (cat && !CATS[cat]) return '<span class="t-r">ls: \'' + esc(a[0]) + "' erişilemedi: Böyle bir dosya ya da dizin yok</span>\nkategoriler: " + Object.keys(CATS).join(" ");
      var list = PROJECTS.filter(function (p) { return !cat || p.category === cat; });
      if (!long) return list.map(function (p) { return '<span class="' + (p.links && p.links.demo ? "t-g" : "t-b") + '">' + esc(p.id) + "</span>"; }).join("  ");
      return "total " + list.length + "\n" + list.map(function (p) {
        return '<span class="t-dim">' + (p.category === "work" ? "drwx------" : "drwxr-xr-x") + " anil " + pad(p.category, 8) + " " + p.year + "</span> " +
          '<span class="' + (p.links && p.links.demo ? "t-g" : "t-b") + '">' + esc(p.id) + "</span>";
      }).join("\n");
    },
    cat: function (a) {
      if (a[0] === "/etc/passwd") return "anil:x:1000:1000:Anıl Aras:/home/anil:/bin/bash";
      var p = byId(a[0]);
      if (!p) return '<span class="t-r">cat: ' + esc(a[0] || "") + ": Böyle bir dosya ya da dizin yok</span>";
      var l = ['<span class="t-y"># ' + esc(p.title) + '</span>  <span class="t-dim">' + p.year + " · " + esc(CATS[p.category] || "") + "</span>", esc(p.desc),
        '<span class="t-dim">stack:</span> ' + esc((p.tags || []).join(", "))];
      if (p.links && p.links.demo) l.push('<span class="t-dim">oyna:</span>  <a href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">' + esc(p.links.demo) + "</a>");
      if (p.links && p.links.site) l.push('<span class="t-dim">site:</span>  <a href="' + esc(p.links.site) + '" target="_blank" rel="noopener">' + esc(p.links.site) + "</a>");
      if (p.repo) l.push('<span class="t-dim">kaynak:</span> <a href="' + repoUrl(p) + '" target="_blank" rel="noopener">' + repoUrl(p) + "</a>");
      if (!p.repo && p.category === "work") l.push('<span class="t-dim">kaynak: kapalı (müşteri/şirket projesi)</span>');
      return l.join("\n");
    },
    open: function (a) {
      var p = byId(a[0]);
      if (!p) return '<span class="t-r">open: ' + esc(a[0] || "") + ": bulunamadı</span>";
      var url = mainUrl(p);
      if (!url) return "Bu kapalı kaynak bir iş projesi, açık bir bağlantısı yok. Detay: cat " + p.id;
      window.open(url, "_blank", "noopener");
      return "açılıyor → " + esc(url);
    },
    cd: function (a) {
      var t = (a[0] || "~").replace(/^~?\/?/, "").replace(/\/$/, "") || "~";
      if (!(t in SECTIONS)) return '<span class="t-r">bash: cd: ' + esc(a[0]) + ": Böyle bir dosya ya da dizin yok</span>";
      closeTerm(); gotoWin(SECTIONS[t]); return null;
    },
    man: function (a) {
      if (a[0] !== "anil") return a[0] ? esc(a[0]) + " için kılavuz yok. Şunu dene: man anil" : "Hangi kılavuz? Örn: man anil";
      closeTerm(); gotoWin(2); return null;
    },
    last: function () { closeTerm(); gotoWin(3); return null; },
    finger: function () { closeTerm(); gotoWin(4); return null; },
    history: function () { return hist.map(function (h, i) { return pad(i + 1, 5) + esc(h); }).join("\n"); },
    theme: function () { toggleTheme(); return ":set background=" + document.documentElement.getAttribute("data-theme"); },
    clear: function () { out.innerHTML = ""; return null; },
    exit: function () { closeTerm(); return null; },
    date: function () { return new Date().toString(); },
    echo: function (a) { return esc(a.join(" ")); },
    pwd: function () { return "/home/anil"; },
    sudo: function (a) {
      if (a.join(" ") === "make me a sandwich") return "Okay.";
      return "[sudo] password for anil: \n" + '<span class="t-r">Sorry, try again.</span>\n' +
        "anil is not in the sudoers file. This incident will be reported.";
    },
    rm: function (a) { return /-[a-z]*r[a-z]*f|-[a-z]*f[a-z]*r/.test(a.join(" ")) ? "rm: '/' üzerinde özyinelemeli işlem tehlikeli. Tabii ki hayır." : "rm: salt okunur dosya sistemi"; },
    vim: function () { return "vim açıldı. Çıkmak için :q! … şaka, burada vim yok. tedit dene: cat tedit"; },
    nano: function () { return "nano? Ciddi misin? :)"; },
    ping: function () { return "PING anilaras.com.tr: 64 bytes, time=0.042 ms\n(oynamak istersen: cat pong)"; },
    make: function () { return "make: *** Hedef belirtilmedi ve makefile bulunamadı.  Durdu."; },
    exit_: null
  };
  delete C.exit_;
  C.ll = function () { return C.ls(["-l"]); };
  C.projects = C.ll;
  C.vi = C.vim;
  C.contact = C.finger;

  function run(line) {
    var parts = line.trim().split(/\s+/), cmd = (parts.shift() || "");
    print('<span class="ps1">anil@aras</span>:<span class="path">~</span>$ ' + esc(line));
    if (!cmd) return;
    var fn = Object.prototype.hasOwnProperty.call(C, cmd) ? C[cmd] : null;
    var res = fn ? fn(parts) : '<span class="t-r">bash: ' + esc(cmd) + ": komut bulunamadı</span>";
    if (res) print(res);
  }
  function complete() {
    var parts = input.value.split(/\s+/), last = parts[parts.length - 1].toLowerCase();
    var pool = parts.length === 1 ? Object.keys(C)
      : parts[0] === "cd" ? Object.keys(SECTIONS)
      : parts[0] === "ls" ? Object.keys(CATS)
      : PROJECTS.map(function (p) { return p.id; });
    var hits = pool.filter(function (x) { return x.indexOf(last) === 0; });
    if (hits.length === 1) { parts[parts.length - 1] = hits[0]; input.value = parts.join(" ") + " "; }
    else if (hits.length > 1) print('<span class="t-dim">' + hits.join("  ") + "</span>");
  }

  $("#termForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    if (v.trim()) hist.push(v);
    hpos = hist.length; input.value = "";
    run(v);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Tab") { e.preventDefault(); complete(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (hpos > 0) input.value = hist[--hpos]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hpos = Math.min(hist.length, hpos + 1); input.value = hist[hpos] || ""; }
    else if (e.ctrlKey && e.key === "l") { e.preventDefault(); out.innerHTML = ""; }
    else if (e.ctrlKey && e.key === "c") {
      if (window.getSelection && String(window.getSelection())) return; // kopyalamaya izin ver
      e.preventDefault();
      print('<span class="ps1">anil@aras</span>:<span class="path">~</span>$ ' + esc(input.value) + "^C");
      input.value = "";
    }
    else if (e.ctrlKey && e.key === "d") { e.preventDefault(); closeTerm(); }
  });
  body.addEventListener("click", function (e) { if (!e.target.closest("a")) input.focus(); });
  term.addEventListener("click", function (e) { if (e.target === term) closeTerm(); });
  $("#termClose").addEventListener("click", closeTerm);
  $("#termBtn").addEventListener("click", openTerm);
  $("#termHint").addEventListener("click", openTerm);

  /* ---------------- klavye: ` terminal, / arama, Ctrl+b tmux, konami ---------------- */
  var prefix = false, prefixT;
  document.addEventListener("keydown", function (e) {
    if (!term.hidden) { if (e.key === "Escape") closeTerm(); return; }
    var typing = /INPUT|TEXTAREA/.test((e.target || {}).tagName || "");
    if (typing) { if (e.key === "Escape") e.target.blur(); return; }

    if (e.ctrlKey && (e.key === "b" || e.key === "B")) {
      e.preventDefault(); prefix = true;
      clearTimeout(prefixT); prefixT = setTimeout(function () { prefix = false; }, 1500);
      return;
    }
    if (prefix) {
      prefix = false;
      if (/^[0-4]$/.test(e.key)) { e.preventDefault(); gotoWin(e.key); return; }
      if (e.key === "c") { e.preventDefault(); openTerm(); return; }
      if (e.key === "d") { e.preventDefault(); toast("[detached (from session anil)]"); return; }
      if (e.key === "?") { e.preventDefault(); toast("C-b 0-4: pencere · c: yeni terminal · d: detach"); return; }
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "`") { e.preventDefault(); openTerm(); return; }
    if (e.key === "/") { e.preventDefault(); $("#search").focus(); $("#archive").scrollIntoView({ behavior: "smooth" }); return; }

    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === KONAMI[kpos]) { if (++kpos === KONAMI.length) { kpos = 0; retro(); } }
    else kpos = k === "ArrowUp" ? (kpos === 2 ? 2 : 1) : 0;
  });

  /* ---------------- girişteki canlı komut satırı ---------------- */
  var heroIn = $("#heroIn"), heroPrompt = $("#heroPrompt");
  function heroState() { heroPrompt.classList.toggle("has-text", heroIn.value.length > 0); }
  heroIn.addEventListener("input", heroState);
  heroIn.addEventListener("focus", function () { heroPrompt.classList.add("is-focus"); });
  heroIn.addEventListener("blur", function () { heroPrompt.classList.remove("is-focus"); });
  heroPrompt.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = heroIn.value.trim() || "help";
    heroIn.value = ""; heroState(); heroIn.blur();
    openTerm();
    hist.push(v); hpos = hist.length;
    run(v);
  });

  /* ---------------- başlat ---------------- */
  renderChips();
  renderCards();
  loadStars();

  console.log(
    "%c anil@aras %c merhaba, kaynağa bakan meslektaş.",
    "background:#b8bb26;color:#1d2021;font-weight:bold", "color:inherit",
    "\n\n  `          terminal\n  Ctrl+b 0-4  tmux pencereleri\n  /          grep\n  ↑↑↓↓←→←→BA  bilirsin\n\nKaynak: https://github.com/anilaras/anilaras.github.io"
  );
})();
