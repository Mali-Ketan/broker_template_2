/* ==========================================================================
   main.js — common interactions + config-driven renderers + page modules.
   Order: config.js → theme.js → (demo-data.js) → api.js → components.js → main.js
   No quote / pricing functionality: all CTAs are informational or service-led.
   ========================================================================== */
(function () {
  "use strict";
  var cfg = window.brokerConfig || {}, api = window.brokerApi, f = cfg.features || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]; }); };
  var on = function (id) { return id ? f[id] !== false : true; };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var products = (cfg.products || []).filter(function (p) { return on(p.id); });

  /* ---------------- Header behaviour ---------------- */
  function initHeader() {
    var header = $("#header"); if (!header) return;
    var last = 0;
    function onScroll() {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 10);
      /* Navbar stays permanently sticky/fixed at top */
      last = y;
      var bt = $("#backTop"); if (bt) bt.classList.toggle("show", y > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    $$(".header-nav > li.has-mega").forEach(function (li) {
      var trigger = li.querySelector("a"), timer;
      function open() { clearTimeout(timer); $$(".header-nav > li.open").forEach(function (o) { if (o !== li) close(o); }); li.classList.add("open"); trigger.setAttribute("aria-expanded", "true"); }
      function close(el) { el = el || li; el.classList.remove("open"); el.querySelector("a").setAttribute("aria-expanded", "false"); }
      li.addEventListener("mouseenter", open);
      li.addEventListener("mouseleave", function () { timer = setTimeout(function () { close(); }, 120); });
      trigger.addEventListener("click", function (e) { e.preventDefault(); li.classList.contains("open") ? close() : open(); });
      li.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); trigger.focus(); } });
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".header-nav")) $$(".header-nav > li.open").forEach(function (o) { o.classList.remove("open"); o.querySelector("a").setAttribute("aria-expanded", "false"); }); });
    var bt = $("#backTop"); if (bt) bt.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });
    var sc = $("#stickyCta"); if (sc) { window.addEventListener("scroll", function () { sc.classList.toggle("show", window.scrollY > 500); }, { passive: true }); }
  }

  /* ---------------- Libraries ---------------- */
  function initLibs() {
    if (window.AOS) {
      AOS.init({
        duration: 600, easing: "ease-out-cubic", once: true, offset: 60,
        disable: reduced
      });
      if (!reduced) {
        /* trigger points are measured at init; re-measure when images/fonts, accordions or tabs change the layout */
        window.addEventListener("load", function () { AOS.refresh(); });
        ["shown.bs.collapse", "hidden.bs.collapse", "shown.bs.tab"].forEach(function (ev) { document.addEventListener(ev, function () { AOS.refresh(); }); });
        /* once an entrance has played, hand transform/transition back to the element's own CSS (hover lifts, colour transitions) */
        document.addEventListener("transitionend", function (e) {
          var el = e.target;
          if (e.propertyName === "opacity" && el.hasAttribute && el.hasAttribute("data-aos") && el.classList.contains("aos-animate")) el.removeAttribute("data-aos");
        });
      }
    }
    if (window.gsap && !reduced) {
      if ($(".hero-card-renewal")) gsap.to(".hero-card-renewal", { y: -10, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" });
      if ($(".hero-card-support")) gsap.to(".hero-card-support", { y: 8, duration: 3.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
      if ($(".hero-shape")) gsap.to(".hero-shape", { rotate: 8, duration: 8, yoyo: true, repeat: -1, ease: "sine.inOut" });
    }
  }

  /* ---------------- Marquee ---------------- */
  function initMarquee() {
    $$(".marquee-track[data-render='marquee']").forEach(function (track) {
      var items = products.map(function (p) { return '<span class="marquee-item"><i class="fa-solid ' + esc(p.icon) + '"></i>' + esc(p.name) + "</span>"; });
      items.push('<span class="marquee-item"><i class="fa-solid fa-headset"></i>Advisor Support</span>', '<span class="marquee-item"><i class="fa-solid fa-file-circle-check"></i>Claim Support</span>', '<span class="marquee-item"><i class="fa-solid fa-rotate"></i>Renewal Support</span>');
      track.innerHTML = items.join("") + items.join("");
    });
  }

  /* ---------------- Product cards / options ---------------- */
  function productCard(p, dark, i) {
    return '<div class="col-md-6 col-lg-4" data-aos="fade-up"' + (i % 3 ? ' data-aos-delay="' + (i % 3) * 100 + '"' : "") + '><a class="card-base product-card' + (dark ? " product-card-dark" : "") + '" href="' + esc(p.href) + '">' +
      (p.tag ? '<span class="pc-tag">' + esc(p.tag) + "</span>" : "") +
      '<span class="pc-icon"><i class="fa-solid ' + esc(p.icon) + '"></i></span><h3>' + esc(p.name) + "</h3><p>" + esc(p.desc) + "</p>" +
      '<div class="pc-foot"><span class="pc-price"><strong>View coverage</strong></span><span class="pc-arrow"><i class="fa-solid fa-arrow-right"></i></span></div></a></div>';
  }
  function initProducts() {
    $$("[data-render='products']").forEach(function (el) {
      var list = el.getAttribute("data-featured") === "true" ? products.filter(function (p) { return p.featured; }) : products;
      el.innerHTML = list.map(function (p, i) { return productCard(p, el.getAttribute("data-dark") === "true", i); }).join("");
    });
    $$("[data-render='product-options']").forEach(function (sel) {
      sel.innerHTML = '<option value="">Select insurance type</option>' + products.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>"; }).join("");
    });
  }

  /* ---------------- Stats / partners / testimonials / articles ---------------- */
  function initStats() {
    var wrap = $("[data-render='stats']"); if (!wrap) return;
    var s = cfg.stats || {}, items = [["customers", "Customers served"], ["policies", "Policies serviced"], ["insurers", "Insurer partners"], ["claimsSupported", "Claims supported"]].filter(function (i) { return s[i[0]]; });
    var qual = $("[data-render='stats-fallback']");
    if (!items.length) { wrap.classList.add("d-none"); if (qual) qual.classList.remove("d-none"); return; }
    if (qual) qual.classList.add("d-none");
    wrap.innerHTML = items.map(function (i, n) { return '<div class="col-6 col-lg-3" data-aos="fade-up"' + (n ? ' data-aos-delay="' + n * 100 + '"' : "") + '><div class="stat-card"><div class="stat-value"><span class="counter" data-count="' + s[i[0]] + '">0</span><span>+</span></div><div class="stat-label">' + i[1] + "</div></div></div>"; }).join("");
    var counters = $$(".counter", wrap);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return; io.unobserve(en.target);
        var target = +en.target.getAttribute("data-count");
        if (window.gsap && !reduced) { var o = { v: 0 }; gsap.to(o, { v: target, duration: 1.8, ease: "power2.out", onUpdate: function () { en.target.textContent = Math.round(o.v).toLocaleString("en-IN"); } }); }
        else en.target.textContent = target.toLocaleString("en-IN");
      });
    }, { threshold: .4 });
    counters.forEach(function (c) { io.observe(c); });
  }
  function initPartners() {
    var partners = (cfg.partners || []).filter(function (p) { return p.name; });
    $$("[data-render='partners']").forEach(function (el) {
      if (!partners.length) { el.closest("section").classList.add("d-none"); return; }
      var tile = function (p) { return '<div class="partner-tile">' + (p.logo ? '<img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '" loading="lazy">' : esc(p.name)) + "</div>"; };
      if (el.classList.contains("swiper-wrapper")) { el.innerHTML = partners.map(function (p) { return '<div class="swiper-slide" style="width:200px">' + tile(p) + "</div>"; }).join(""); }
      else el.innerHTML = partners.map(function (p, i) { return '<div class="col-6 col-md-4 col-lg-2" data-aos="fade-up"' + (i % 6 ? ' data-aos-delay="' + (i % 6) * 50 + '"' : "") + '>' + tile(p) + "</div>"; }).join("");
    });
    if (window.Swiper && $(".logo-swiper")) new Swiper(".logo-swiper", { slidesPerView: "auto", spaceBetween: 16, loop: partners.length > 5, speed: 5000, autoplay: reduced ? false : { delay: 0, disableOnInteraction: false }, allowTouchMove: true });
  }
  function initTestimonials() {
    var wrap = $("[data-render='testimonials']"); if (!wrap) return;
    api.getTestimonials().then(function (list) {
      var isDemo = !(cfg.testimonials && cfg.testimonials.length);
      if (!list.length) { wrap.closest("section").classList.add("d-none"); if (window.AOS) AOS.refresh(); return; }
      wrap.innerHTML = list.map(function (t) {
        var stars = t.rating ? '<div class="tc-stars">' + "★".repeat(Math.round(t.rating)) + "</div>" : "";
        return '<div class="swiper-slide h-auto"><div class="card-base testimonial-card">' + (isDemo ? '<span class="demo-badge align-self-start">Demo content</span>' : "") + stars + '<p class="tc-quote">“' + esc(t.text) + '”</p><div class="tc-author"><span class="tc-avatar">' + esc((t.name || "?").charAt(0)) + "</span><div><strong>" + esc(t.name) + "</strong><span>" + esc([t.city, t.role].filter(Boolean).join(" · ")) + "</span></div></div></div></div>";
      }).join("");
      if (window.Swiper) new Swiper(".testimonial-swiper", { slidesPerView: 1, spaceBetween: 20, pagination: { el: ".testimonial-swiper .swiper-pagination", clickable: true }, navigation: { nextEl: ".testimonial-next", prevEl: ".testimonial-prev" }, breakpoints: { 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } } });
      if (window.AOS) AOS.refresh();
    });
  }
  function initArticles() {
    var grid = $("#articlesGrid") || $("[data-render='articles']");
    if (!grid) return;

    var cards = $(".article-card-item", grid);
    if (!cards.length) return;

    var currentCat = "All";
    var currentSearch = "";

    function filterCards() {
      var visibleCount = 0;
      var q = currentSearch.toLowerCase();

      cards.forEach(function (card) {
        var cat = (card.getAttribute("data-cat") || "").toLowerCase();
        var matchCat = (currentCat === "All" || cat === currentCat.toLowerCase());
        var text = (card.textContent || "").toLowerCase();
        var matchSearch = !q || (text.indexOf(q) !== -1);

        if (matchCat && matchSearch) {
          card.style.display = "";
          visibleCount++;
        } else {
          card.style.display = "none";
        }
      });

      var noMatch = $("#noArticlesMsg");
      if (visibleCount === 0) {
        if (!noMatch) {
          noMatch = document.createElement("div");
          noMatch.id = "noArticlesMsg";
          noMatch.className = "col-12 text-center py-5";
          noMatch.innerHTML = '<div class="p-4 bg-light rounded-4"><i class="fa-solid fa-file-magnifying-glass fs-1 text-muted mb-3 d-block"></i><h4>No matching articles found</h4><p class="text-muted">Try searching with a different keyword or category.</p></div>';
          grid.appendChild(noMatch);
        } else {
          noMatch.style.display = "";
        }
      } else if (noMatch) {
        noMatch.style.display = "none";
      }

      if (window.AOS) AOS.refresh();
    }

    var filterButtons = $(".blog-filter button");
    filterButtons.forEach(function (b) {
      b.addEventListener("click", function () {
        filterButtons.forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        currentCat = b.getAttribute("data-filter") || b.textContent.trim();
        filterCards();
      });
    });

    var searchInput = $("#blogSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        currentSearch = searchInput.value.trim();
        filterCards();
      });
    }
  }

  /* ---------------- Forms ---------------- */
  function validate(form) {
    var ok = true;
    $("input, select, textarea", form).forEach(function (el) {
      if (el.type === "hidden" || el.type === "radio") return;
      var valid = el.checkValidity();
      el.classList.toggle("is-invalid", !valid);
      var customUi = el.closest(".custom-select-ui");
      if (customUi) customUi.classList.toggle("is-invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      var first = $(".is-invalid", form);
      if (first) {
        var trigger = first.closest(".custom-select-ui") ? first.closest(".custom-select-ui").querySelector(".custom-select-trigger") : null;
        if (trigger) trigger.focus(); else first.focus();
      }
    }
    return ok;
  }
  function setLoading(btn, on) {
    var t = btn.querySelector(".btn-text") || btn;
    if (on) { btn.disabled = true; btn.setAttribute("data-label", t.innerHTML); t.innerHTML = '<span class="spinner-border me-2" role="status" aria-hidden="true"></span>Submitting…'; }
    else { btn.disabled = false; t.innerHTML = btn.getAttribute("data-label") || t.innerHTML; }
  }
  function initForms() {
    $$("form.js-form").forEach(function (form) {
      $$("input, select, textarea", form).forEach(function (el) { el.addEventListener("input", function () { if (el.classList.contains("is-invalid") && el.checkValidity()) el.classList.remove("is-invalid"); }); });
      form.addEventListener("submit", function (e) {
        e.preventDefault(); if (!validate(form)) return;
        var btn = form.querySelector("[type='submit']"), status = form.querySelector(".form-status"), fn = form.getAttribute("data-api") || "submitLead";
        var payload = {}; new FormData(form).forEach(function (v, k) { payload[k] = v; });
        setLoading(btn, true); if (status) { status.className = "form-status"; status.textContent = ""; }
        api[fn](payload).then(function () {
          if (status) { status.className = "form-status show success"; status.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + (form.getAttribute("data-success") || "Request submitted successfully. We'll get back to you shortly."); }
          form.reset(); var redirect = form.getAttribute("data-redirect"); if (redirect) setTimeout(function () { location.href = redirect; }, 900);
        }).catch(function () {
          if (status) { status.className = "form-status show error"; status.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Something went wrong. Please try again.'; }
        }).finally(function () { setLoading(btn, false); });
      });
    });
  }

  /* ---------------- Page modules ---------------- */
  var pages = {};

  function emptyPolicies() { return '<div class="card-base empty-state"><div class="es-icon"><i class="fa-solid fa-folder-open"></i></div><h3>You don\'t have any policies yet</h3><p>Explore insurance products or talk to an advisor to get started.</p><a class="btn btn-primary" href="index.html#products">Explore insurance</a></div>'; }
  function policyCard(p) {
    var st = { active: "Active", expiring: "Expiring soon", expired: "Expired" }[p.status] || p.status;
    return '<div class="card-base policy-card"><span class="pc-ico"><i class="fa-solid ' + esc(p.icon) + '"></i></span><div><div class="pc-title">' + esc(p.product) + ' <span class="badge-status ' + esc(p.status) + '">' + st + '</span></div><div class="pc-meta"><span>Insurer: <strong>' + esc(p.insurer) + "</strong></span><span>Policy no: <strong>" + esc(p.policyNumber) + "</strong></span><span>Cover: <strong>" + esc(p.cover) + "</strong></span><span>Expires: <strong>" + esc(p.expiry) + '</strong></span></div></div><div class="pc-actions"><a class="btn btn-outline btn-sm" href="policy-details.html?id=' + p.id + '">View</a><a class="btn btn-outline btn-sm" href="#" onclick="return false" aria-label="Download policy"><i class="fa-solid fa-download"></i></a>' + (p.status !== "active" ? '<a class="btn btn-primary btn-sm" href="policy-support.html">Contact Support</a>' : "") + "</div></div>";
  }
  pages.dashboard = function () {
    api.getCustomer().then(function (c) { $$("[data-customer='name']").forEach(function (el) { el.textContent = c.name || "there"; }); $$("[data-customer='initial']").forEach(function (el) { el.textContent = (c.name || "U").charAt(0); }); $$("[data-customer='mobile']").forEach(function (el) { el.textContent = c.mobile || ""; }); });
    api.getPolicies().then(function (list) {
      var active = list.filter(function (p) { return p.status === "active" || p.status === "expiring"; });
      $("#kpiActive").textContent = active.length; $("#kpiRenew").textContent = list.filter(function (p) { return p.status === "expiring"; }).length;
      var el = $("#dashPolicies"); el.innerHTML = active.length ? active.slice(0, 3).map(policyCard).join("") : emptyPolicies();
    });
    api.getClaims().then(function (cl) { $("#kpiClaims").textContent = cl.filter(function (c) { return c.status === "review"; }).length; });
  };
  pages.policies = function () {
    var el = $("#policyList"), tabs = $$("[data-policy-filter]"), all = [];
    function render(filter) { var arr = filter === "all" ? all : all.filter(function (p) { return filter === "renewal" ? p.status === "expiring" : p.status === filter; }); el.innerHTML = arr.length ? arr.map(policyCard).join("") : (all.length ? '<div class="card-base empty-state"><div class="es-icon"><i class="fa-solid fa-filter"></i></div><h3>No policies in this category</h3></div>' : emptyPolicies()); }
    api.getPolicies().then(function (list) { all = list; render("all"); tabs.forEach(function (t) { t.addEventListener("click", function () { tabs.forEach(function (x) { x.classList.remove("active"); }); t.classList.add("active"); render(t.getAttribute("data-policy-filter")); }); }); });
  };
  pages.policyDetails = function () {
    var id = new URLSearchParams(location.search).get("id");
    api.getPolicy(id).then(function (p) {
      if (!p) return; $("#pdTitle").textContent = p.product; $("#pdStatus").className = "badge-status " + p.status; $("#pdStatus").textContent = { active: "Active", expiring: "Expiring soon", expired: "Expired" }[p.status];
      $("#pdIcon").className = "fa-solid " + p.icon;
      $("#pdDetails").innerHTML = [["Policy number", p.policyNumber], ["Insurer", p.insurer], ["Product", p.product], ["Premium", p.premium], ["Coverage", p.cover], ["Start date", p.start], ["Expiry date", p.expiry], ["Nominee", p.nominee]].map(function (r) { return "<div><span>" + r[0] + "</span><strong>" + esc(r[1]) + "</strong></div>"; }).join("");
      $("#pdMembers").innerHTML = p.members.map(function (m) { return '<li><i class="fa-solid fa-check"></i>' + esc(m) + "</li>"; }).join("");
      $("#pdAddons").innerHTML = p.addons.length ? p.addons.map(function (a) { return '<span class="tag"><i class="fa-solid fa-plus"></i>' + esc(a) + "</span>"; }).join("") : '<span class="text-muted">No add-ons</span>';
      $("#pdDocs").innerHTML = p.documents.map(function (d) { return '<a class="card-base d-flex align-items-center gap-3 p-3 text-reset" href="#" onclick="return false"><i class="fa-regular fa-file-pdf text-primary fs-4"></i><span class="fw-semibold">' + esc(d) + '</span><i class="fa-solid fa-download ms-auto text-muted"></i></a>'; }).join("");
      var rn = $("#pdRenew"); if (rn) { rn.classList.add("d-none"); }
    });
  };
  pages.claims = function () {
    var el = $("#claimList"); if (!el) return;
    api.getClaims().then(function (list) {
      if (!list.length) { el.innerHTML = '<div class="card-base empty-state"><div class="es-icon"><i class="fa-solid fa-file-circle-check"></i></div><h3>No active claims</h3><p>When you file a claim, its progress will appear here.</p></div>'; return; }
      el.innerHTML = list.map(function (c) {
        return '<div class="card-base p-4 mb-3"><div class="d-flex flex-wrap align-items-center gap-3 mb-3"><span class="pc-ico" style="width:50px;height:50px;border-radius:16px;background:rgba(var(--primary-rgb),.1);color:var(--primary);display:grid;place-items:center"><i class="fa-solid ' + esc(c.icon) + '"></i></span><div class="me-auto"><div class="fw-display fw-bold fs-5">' + esc(c.product) + ' <span class="text-muted fw-normal fs-6">· ' + esc(c.claimNumber) + '</span></div><div class="small text-muted">Filed ' + esc(c.filed) + " · " + esc(c.insurer) + " · Claimed " + esc(c.amount) + '</div></div><span class="badge-status ' + esc(c.status) + '">' + esc(c.statusLabel) + '</span></div><ul class="timeline">' + c.steps.map(function (s) { return '<li class="' + s.state + '"><span class="tl-dot"><i class="fa-solid fa-check"></i></span><strong>' + esc(s.label) + "</strong><span>" + esc(s.date) + "</span></li>"; }).join("") + "</ul></div>";
      }).join("");
    });
  };
  pages.renewals = function () {
    var el = $("#renewalList"); if (!el) return;
    api.getRenewals().then(function (list) {
      if (!list.length) { el.innerHTML = '<div class="card-base empty-state"><div class="es-icon"><i class="fa-solid fa-rotate"></i></div><h3>No renewals due</h3><p>All your policies are up to date.</p></div>'; return; }
      el.innerHTML = list.map(function (p) { var d = p.daysToExpiry; return '<div class="card-base policy-card"><span class="pc-ico"><i class="fa-solid ' + esc(p.icon) + '"></i></span><div><div class="pc-title">' + esc(p.product) + ' <span class="badge-status ' + (d < 0 ? "expired" : "expiring") + '">' + (d < 0 ? "Expired " + Math.abs(d) + " days ago" : "Expires in " + d + " days") + '</span></div><div class="pc-meta"><span>Policy no: <strong>' + esc(p.policyNumber) + "</strong></span><span>Insurer: <strong>" + esc(p.insurer) + "</strong></span><span>Expiry: <strong>" + esc(p.expiry) + '</strong></span></div></div><div class="pc-actions"><a class="btn btn-primary btn-sm" href="policy-support.html">Contact Support <span class="btn-icon"><i class="fa-solid fa-arrow-right"></i></span></a></div></div>'; }).join("");
    });
  };
  pages.login = function () {
    var form = $("#otpRequestForm"), otpForm = $("#otpVerifyForm"); if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (!validate(form)) return; var btn = form.querySelector("[type='submit']"); setLoading(btn, true);
      api.login({ mobile: $("#loginMobile").value }).then(function () { form.classList.add("d-none"); otpForm.classList.remove("d-none"); $("#otpMobile").textContent = "+91 " + $("#loginMobile").value; $(".otp-inputs input", otpForm).focus(); startResend(); }).finally(function () { setLoading(btn, false); });
    });
    var inputs = $$(".otp-inputs input", otpForm);
    inputs.forEach(function (inp, i) {
      inp.addEventListener("input", function () { inp.value = inp.value.replace(/\D/g, "").slice(-1); if (inp.value && inputs[i + 1]) inputs[i + 1].focus(); });
      inp.addEventListener("keydown", function (e) { if (e.key === "Backspace" && !inp.value && inputs[i - 1]) inputs[i - 1].focus(); });
      inp.addEventListener("paste", function (e) { var t = (e.clipboardData.getData("text") || "").replace(/\D/g, ""); if (t.length === 6) { e.preventDefault(); inputs.forEach(function (x, j) { x.value = t[j]; }); inputs[5].focus(); } });
    });
    otpForm.addEventListener("submit", function (e) {
      e.preventDefault(); var code = inputs.map(function (x) { return x.value; }).join(""); var status = $(".form-status", otpForm);
      if (code.length < 6) { status.className = "form-status show error"; status.textContent = "Please enter the 6-digit OTP."; return; }
      var btn = otpForm.querySelector("[type='submit']"); setLoading(btn, true);
      api.verifyOTP({ otp: code }).then(function () { status.className = "form-status show success"; status.innerHTML = '<i class="fa-solid fa-circle-check"></i> Verified. Redirecting to your account…'; setTimeout(function () { location.href = "policy-support.html"; }, 800); }).catch(function () { status.className = "form-status show error"; status.textContent = "Invalid OTP. Please try again."; }).finally(function () { setLoading(btn, false); });
    });
    function startResend() { var b = $("#resendOtp"), n = 30; b.disabled = true; var t = setInterval(function () { n--; b.textContent = "Resend OTP in " + n + "s"; if (n <= 0) { clearInterval(t); b.disabled = false; b.textContent = "Resend OTP"; } }, 1000); }
    var rb = $("#resendOtp"); if (rb) rb.addEventListener("click", function () { api.login({ mobile: $("#loginMobile").value }); startResend(); });
    var back = $("#otpBack"); if (back) back.addEventListener("click", function () { otpForm.classList.add("d-none"); form.classList.remove("d-none"); });
  };
  pages.blogDetails = function () {
    var slug = new URLSearchParams(location.search).get("slug");
    api.getArticles().then(function (list) {
      var a = list.filter(function (x) { return x.slug === slug; })[0] || list[0]; if (!a) return;
      $$("[data-article='title']").forEach(function (el) { el.textContent = a.title; }); $("[data-article='cat']").textContent = a.cat; $("[data-article='date']").textContent = a.date; $("[data-article='read']").textContent = a.read + " read"; $("[data-article='icon']").className = "fa-solid " + a.icon; document.title = a.title + " | " + (cfg.company.shortName || "");
      var rel = $("[data-render='related']"); if (rel) rel.innerHTML = list.filter(function (x) { return x.slug !== a.slug; }).slice(0, 3).map(function (r, i) { return '<a class="card-base edu-card text-reset" data-aos="fade-up"' + (i ? ' data-aos-delay="' + i * 100 + '"' : "") + ' href="blog-details.html?slug=' + esc(r.slug) + '"><span class="ec-icon"><i class="fa-solid ' + esc(r.icon) + '"></i></span><div><h4>' + esc(r.title) + "</h4><span>" + esc(r.cat) + " · " + esc(r.read) + '</span></div><i class="fa-solid fa-arrow-right ec-arrow"></i></a>'; }).join("");
    });
  };
  pages.renew = function () {
    var form = $("#renewLookup"); if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (!validate(form)) return; var btn = form.querySelector("[type='submit']"), res = $("#renewResult"); setLoading(btn, true);
      api.lookupRenewal({ policyNumber: $("#rnPolicy").value, mobile: $("#rnMobile").value }).then(function (p) {
        res.classList.remove("d-none");
        res.innerHTML = p ? '<div class="alert border-0 rounded-lg p-4 mb-0" style="background:rgba(22,163,74,.08)"><div class="d-flex align-items-center gap-3 flex-wrap"><i class="fa-solid fa-circle-check text-success fs-3"></i><div class="me-auto"><strong class="fw-display">' + esc(p.product) + " · " + esc(p.policyNumber) + '</strong><div class="small text-muted">Expires ' + esc(p.expiry) + " · " + esc(p.insurer) + '</div></div><button class="btn btn-primary" type="button" data-bs-toggle="modal" data-bs-target="#callbackModal">Talk to an advisor <span class="btn-icon"><i class="fa-solid fa-arrow-right"></i></span></button></div><p class="small text-muted mt-3 mb-0">An advisor will confirm your details and complete the renewal with the insurer.</p></div>' : '<div class="alert alert-warning rounded-lg mb-0">We couldn\'t find a policy with those details. Please check and try again, or <a href="contact.html">contact support</a>.</div>';
      }).catch(function () { res.classList.remove("d-none"); res.innerHTML = '<div class="alert alert-danger rounded-lg mb-0">Something went wrong. Please try again.</div>'; }).finally(function () { setLoading(btn, false); });
    });
  };

  /* ---------------- Boot ---------------- */
  function boot() {
    initHeader(); initMarquee(); initProducts(); initStats(); initPartners(); initTestimonials(); initArticles(); initForms(); initLibs();
    var page = document.body.getAttribute("data-page"); if (page && pages[page]) pages[page]();
    if (cfg.contact && cfg.contact.mapEmbedUrl && $("#mapFrame")) { $("#mapFrame").innerHTML = '<iframe src="' + esc(cfg.contact.mapEmbedUrl) + '" width="100%" height="360" style="border:0;border-radius:var(--radius-lg)" allowfullscreen loading="lazy" title="Office location"></iframe>'; }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
