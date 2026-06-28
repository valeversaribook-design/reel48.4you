/* =========================================================
   REEL48 — SCRIPT
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.REEL48_CONFIG || {};

  // ---------- Footer year ----------
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Wire CTA e link da config ----------
  setHref("instagramFloat", cfg.instagram || "#");
  setHref("instagramCta", cfg.instagram || "#");
  setHref("twitterCta", cfg.twitter || "#");
  setHref("footerInstagram", cfg.instagram || "#");
  setHref("footerTiktok", cfg.tiktok || "#");
  setHref("footerTwitter", cfg.twitter || "#");

  var emailEl = document.getElementById("footerEmail");
  if (emailEl && cfg.email) {
    emailEl.href = "mailto:" + cfg.email;
    emailEl.textContent = cfg.email;
  }

  // Email nella CTA finale
  var ctaEmailEl = document.getElementById("ctaEmail");
  if (ctaEmailEl && cfg.email) {
    ctaEmailEl.href = "mailto:" + cfg.email;
    ctaEmailEl.textContent = cfg.email;
  }

  function setHref(id, url) {
    var el = document.getElementById(id);
    if (el) el.href = url;
  }

  // ---------- Cookie banner ----------
  var banner = document.getElementById("cookieBanner");
  var LS_KEY = "reel48_cookie_consent_v1";

  if (banner) {
    if (!localStorage.getItem(LS_KEY)) {
      setTimeout(function () { banner.hidden = false; }, 800);
    }
    document.getElementById("cookieAccept").addEventListener("click", function () {
      localStorage.setItem(LS_KEY, "accepted");
      banner.hidden = true;
      // Qui puoi inizializzare GA / Meta Pixel se l'utente ha accettato.
      // Es: window.gtag && window.gtag('consent', 'update', { ad_storage: 'granted', analytics_storage: 'granted' });
    });
    document.getElementById("cookieReject").addEventListener("click", function () {
      localStorage.setItem(LS_KEY, "essential_only");
      banner.hidden = true;
    });
  }

  // ---------- Reveal on scroll (light, niente librerie) ----------
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    var reveal = document.querySelectorAll(".section-head, .reel-card, .audience-card, .step, .price-card, .stat-card, .faq-item, .ba-card");
    reveal.forEach(function (el, i) {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease " + (i % 6) * 60 + "ms, transform 0.6s ease " + (i % 6) * 60 + "ms";
      io.observe(el);
    });
  }
})();
