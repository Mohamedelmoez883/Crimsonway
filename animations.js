/* ============================================================
   CrimsonWay — animations.js
   أضف هذا الملف في كل صفحة HTML قبل إغلاق الـ </body>
   وبعد main.js مباشرة:
   <script src="animations.js"></script>
   ============================================================ */

(function () {
  "use strict";

  /* ─────────────────────────────────────────
     1. إنشاء عنصر اللودينج وإضافته للصفحة
  ───────────────────────────────────────── */
  function createLoader() {
    const loader = document.createElement("div");
    loader.id = "cw-loader";
    loader.innerHTML = `
      <div class="loader-brand">
        <div class="loader-dot"></div>
        <span class="loader-title">Crimsonway</span>
      </div>
      <div class="loader-bar-wrap">
        <div class="loader-bar"></div>
      </div>
      <p class="loader-tagline">Saving lives · One drop at a time</p>
      <div class="loader-drop">
        <span></span><span></span><span></span>
      </div>
    `;
    document.body.prepend(loader);
    document.body.classList.add("cw-loading");
  }

  /* ─────────────────────────────────────────
     2. إخفاء اللودر وإظهار المحتوى
  ───────────────────────────────────────── */
  function hideLoader() {
    const loader = document.getElementById("cw-loader");
    if (!loader) return;

    // مدة اللودر: 2 ثانية كاملة
    const minDuration = 2000;
    const elapsed = Date.now() - window._cwStart;
    const delay = Math.max(0, minDuration - elapsed);

    setTimeout(function () {
      loader.classList.add("hidden");
      document.body.classList.remove("cw-loading");
      document.body.classList.add("cw-ready");

      // إزالة اللودر من الـ DOM بعد انتهاء الـ transition
      setTimeout(function () {
        loader.remove();
      }, 700);
    }, delay);
  }

  /* ─────────────────────────────────────────
     3. Scroll Reveal — عناصر تظهر عند التمرير
  ───────────────────────────────────────── */
  function initScrollReveal() {
    // العناصر اللي هتتأثر بالـ scroll reveal
    const selectors = [
      ".donor-card",
      ".hospital-card",
      ".faq-box",
      ".contact-info",
      ".contact-form",
      ".quick-help",
      ".info-item",
      ".profile-card",
      ".guid",
      ".card",
      ".form-section",
      ".title h1",
      ".title p",
    ];

    const elements = document.querySelectorAll(selectors.join(", "));

    elements.forEach(function (el) {
      el.classList.add("cw-reveal");
    });

    // Intersection Observer
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ─────────────────────────────────────────
     4. Stagger للبطاقات المتجاورة
  ───────────────────────────────────────── */
  function staggerCards() {
    const containers = document.querySelectorAll(
      ".cards-container, .cards-container-1, .cards-container-2, .faq-container, .contact-parts"
    );

    containers.forEach(function (container) {
      const children = container.querySelectorAll(".cw-reveal");
      children.forEach(function (child, i) {
        child.style.transitionDelay = i * 0.12 + "s";
      });
    });
  }

  /* ─────────────────────────────────────────
     5. تشغيل كل حاجة
  ───────────────────────────────────────── */
  window._cwStart = Date.now();

  // اللودر يتعمل فوراً
  createLoader();

  // بعد كما تحمل الصفحة
  window.addEventListener("load", function () {
    hideLoader();
    initScrollReveal();
    staggerCards();
  });

  // Fallback لو load اتأخر
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
      initScrollReveal();
      staggerCards();
    }, 2200);
  });
})();
