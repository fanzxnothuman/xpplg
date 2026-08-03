// Papan mading X PPLG 2 — JS seperlunya doang, ga ada dependency luar.
(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ambil nama halaman dari path, dan bikin tahan terhadap "clean URL" /
  // trailing slash yang suka diterapkan otomatis oleh hosting kayak
  // Cloudflare Pages / Netlify (mis. "/galeri.html" bisa jadi "/galeri"
  // atau "/galeri/"). Jadi selalu dibalikin ke bentuk "nama.html" biar
  // gampang dicocokin ke daftar halaman.
  function normalizePageName(pathname) {
    var clean = pathname.split("?")[0].split("#")[0];
    var segment = clean.split("/").filter(Boolean).pop() || "index.html";
    if (!/\.html?$/i.test(segment)) {
      segment += ".html";
    }
    return segment.toLowerCase();
  }

  // ---------- highlight menu yang lagi aktif ----------
  var current = normalizePageName(location.pathname);
  document.querySelectorAll(".nav-link").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === current) {
      link.setAttribute("aria-current", "page");
    }
  });

  // ---------- toggle nav buat layar kecil ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  var toggleLabel = toggle ? toggle.querySelector(".nav-toggle__label") : null;

  function setNavOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    if (toggleLabel) toggleLabel.textContent = isOpen ? "Tutup" : "Menu";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNavOpen(!nav.classList.contains("is-open"));
    });

    // tutup menu otomatis kalau layar dibesarin balik ke ukuran desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 680 && nav.classList.contains("is-open")) {
        setNavOpen(false);
      }
    });
  }

  // ---------- reveal saat discroll (kartu "ditempel" ke papan) ---------
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      // stagger ringan per grup (berdasarkan parent yang sama)
      var groupCount = new WeakMap();
      revealEls.forEach(function (el) {
        var parent = el.parentElement;
        var i = groupCount.get(parent) || 0;
        el.style.setProperty("--reveal-delay", Math.min(i, 6) * 70 + "ms");
        groupCount.set(parent, i + 1);
      });

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  // ---------- tombol navigasi antar halaman (melayang, kanan bawah) ----------
  var pages = [
    { file: "index.html", label: "Profil" },
    { file: "galeri.html", label: "Galeri" },
    { file: "struktur.html", label: "Struktur" },
    { file: "jadwal.html", label: "Jadwal" },
    { file: "siswa.html", label: "Siswa" }
  ];

  var pageNow = current;
  var pageIndex = 0;
  pages.forEach(function (p, i) {
    if (p.file === pageNow) pageIndex = i;
  });

  var prevPage = pages[(pageIndex - 1 + pages.length) % pages.length];
  var nextPage = pages[(pageIndex + 1) % pages.length];

  var pageNav = document.createElement("nav");
  pageNav.className = "page-nav";
  pageNav.setAttribute("aria-label", "Navigasi antar halaman");

  function buildNavButton(target, direction, arrowD) {
    var a = document.createElement("a");
    a.className = "page-nav__btn page-nav__btn--" + direction;
    a.href = target.file;
    a.setAttribute(
      "aria-label",
      (direction === "prev" ? "Halaman sebelumnya: " : "Halaman berikutnya: ") +
        target.label
    );
    a.innerHTML =
      '<svg class="page-nav__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      arrowD +
      '"></path></svg>' +
      '<span class="page-nav__tip" aria-hidden="true">' +
      target.label +
      "</span>";
    return a;
  }

  pageNav.appendChild(buildNavButton(prevPage, "prev", "M15 18l-6-6 6-6"));
  pageNav.appendChild(buildNavButton(nextPage, "next", "M9 6l6 6-6 6"));
  document.body.appendChild(pageNav);

  // ---------- transisi masuk halaman ----------
  document.body.classList.add("is-ready");

  // pulihkan tampilan kalau halaman muncul lagi dari bfcache (tombol back/forward)
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("is-leaving");
    document.body.classList.add("is-ready");
  });

  // ---------- transisi keluar halaman (fade sebelum pindah) ----------
  if (!reduceMotion) {
    document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
      if (link.hostname && link.hostname !== location.hostname) return;
      if (link.target === "_blank") return;

      link.addEventListener("click", function (e) {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }
        var href = link.getAttribute("href");
        if (!href) return;

        e.preventDefault();
        document.body.classList.add("is-leaving");
        window.setTimeout(function () {
          window.location.href = href;
        }, 200);
      });
    });
  }

  // ---------- bayangan header pas discroll ----------
  var header = document.querySelector(".site-header");
  if (header) {
    var ticking = false;
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateHeader);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateHeader();
  }
  // ---------- lightbox foto (Pengurus Kelas & Koordinator Bidang) ----------
  var avatarImgs = document.querySelectorAll(
    ".org-avatar, .coord-person__avatar"
  );

  if (avatarImgs.length) {
    function getPersonInfo(img) {
      var card = img.closest(".card");
      if (card) {
        var roleEl = card.querySelector(".org-role");
        var nameEl = card.querySelector("h3");
        return {
          name: nameEl ? nameEl.textContent.trim() : "",
          subtitle: roleEl ? roleEl.textContent.trim() : ""
        };
      }
      var person = img.closest(".coord-person");
      if (person) {
        var personNameEl = person.querySelector(".coord-person__name");
        var item = img.closest(".coord-item");
        var fieldEl = item ? item.querySelector(".coord-item__field") : null;
        return {
          name: personNameEl ? personNameEl.textContent.trim() : "",
          subtitle: fieldEl
            ? fieldEl.textContent.replace(/^\d+\.\s*/, "").trim()
            : ""
        };
      }
      return { name: (img.alt || "").replace(/^Foto\s*/i, ""), subtitle: "" };
    }

    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML =
      '<div class="lightbox__backdrop"></div>' +
      '<div class="lightbox__panel">' +
      '<button type="button" class="lightbox__close" aria-label="Tutup">&times;</button>' +
      '<img class="lightbox__img" src="" alt="" />' +
      '<p class="lightbox__caption">' +
      '<span class="lightbox__name"></span>' +
      '<span class="lightbox__role"></span>' +
      "</p>" +
      "</div>";
    document.body.appendChild(lightbox);

    var lbImg = lightbox.querySelector(".lightbox__img");
    var lbName = lightbox.querySelector(".lightbox__name");
    var lbRole = lightbox.querySelector(".lightbox__role");
    var lbClose = lightbox.querySelector(".lightbox__close");
    var lastFocused = null;

    function openLightbox(img) {
      var info = getPersonInfo(img);
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbName.textContent = info.name;
      lbRole.textContent = info.subtitle;
      lastFocused = document.activeElement;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    avatarImgs.forEach(function (img) {
      var info = getPersonInfo(img);
      img.classList.add("is-clickable");
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute(
        "aria-label",
        "Lihat foto " + info.name + (info.subtitle ? " — " + info.subtitle : "")
      );
      img.addEventListener("click", function () {
        openLightbox(img);
      });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
          e.preventDefault();
          openLightbox(img);
        }
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox
      .querySelector(".lightbox__backdrop")
      .addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }
})();
