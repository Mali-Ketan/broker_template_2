/* ==========================================================================
   components.js — dynamic global header, footer, modals and compliance bits.
   Reads from window.brokerConfig.
   ========================================================================== */
(function () {
  "use strict";
  var cfg = window.brokerConfig || {};
  var c = cfg.company || {}, contact = cfg.contact || {}, social = cfg.social || {};
  var f = cfg.features || {}, legal = cfg.legal || {}, nav = cfg.nav || {};

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/[&<>"']/g, function (m) {
        return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m];
      });
  }

  function on(id) { return id ? f[id] !== false : true; }

  var currentPath = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function activeCls(targets) {
    for (var i = 0; i < targets.length; i++) {
      if (currentPath === targets[i].toLowerCase()) return " active";
    }
    return "";
  }

  var logoHtml = c.logo
    ? '<img class="logo-img" src="' + esc(c.logo) + '" alt="' + esc(c.name) + '">'
    : '<span class="logo-mark"><i class="fa-solid ' + esc(c.logoIcon || "fa-shield-halved") + '"></i></span><span class="logo-text">' + esc(c.shortName || c.name || "Insurance Broker") + '</span>';

  var personal = (nav.personal || []).filter(function (i) { return on(i.id); });
  var business = (nav.business || []).filter(function (i) { return on(i.id); });
  var resources = (nav.resources || []).filter(function (i) { return on(i.id); });

  function megaLinks(list, withSub) {
    return list.map(function (i) {
      return '<a class="mega-link" href="' + esc(i.href) + '">' +
        '<i class="fa-solid ' + esc(i.icon) + '"></i>' +
        '<span>' + esc(i.label) + (withSub && i.sub ? '<small class="d-block text-muted fw-normal" style="font-size:.78rem">' + esc(i.sub) + '</small>' : '') + '</span></a>';
    }).join("");
  }

  /* ---------------- Header ---------------- */
  var personalHalf = Math.ceil(personal.length / 2);
  var businessHalf = Math.ceil(business.length / 2);

  var header =
    '<a class="skip-link" href="#main">Skip to content</a>' +
    '<header class="header" id="header">' +
    '<div class="container header-inner">' +
    '<a class="header-logo" href="index.html" aria-label="' + esc(c.name) + '">' + logoHtml + '</a>' +
    '<ul class="header-nav" id="headerNav">' +
    (personal.length ? '<li class="has-mega has-wide' + activeCls(personal.map(function (i) { return i.href; })) + '">' +
      '<a href="#" aria-haspopup="true" aria-expanded="false">Insurance <i class="fa-solid fa-chevron-down"></i></a>' +
      '<div class="mega" role="menu">' +
      '<div class="row g-4">' +
      '<div class="col-lg-4 mega-col"><h6>Health &amp; Life</h6>' + megaLinks(personal.slice(0, personalHalf), true) + '</div>' +
      '<div class="col-lg-4 mega-col"><h6>Motor, Travel &amp; Focused Cover</h6>' + megaLinks(personal.slice(personalHalf), true) +
      '<a class="mega-link fw-semibold text-primary mt-2 pt-2 border-top" href="all-insurance.html"><i class="fa-solid fa-grip"></i><span>All Insurance Categories &rarr;</span></a>' +
      '</div>' +
      '<div class="col-lg-4"><div class="mega-promo"><div><span class="small-caps text-accent">Advisor Support</span><h5 class="mt-2">Not sure where to start?</h5><p>Tell us what you want to protect and an advisor will explain suitable options from multiple insurers.</p></div><button class="btn btn-light btn-sm" data-bs-toggle="modal" data-bs-target="#callbackModal">Talk to an Advisor <span class="btn-icon"><i class="fa-solid fa-arrow-right"></i></span></button></div></div>' +
      '</div>' +
      '</div></li>' : '') +
    (f.business !== false && business.length ? '<li class="has-mega has-wide' + activeCls(["business-insurance.html", "group-health-insurance.html", "fire-insurance.html", "marine-insurance.html", "cyber-insurance.html", "contractors-all-risk.html", "commercial-vehicle.html"]) + '">' +
      '<a href="business-insurance.html" aria-haspopup="true" aria-expanded="false">SME &amp; Commercial <i class="fa-solid fa-chevron-down"></i></a>' +
      '<div class="mega" role="menu">' +
      '<div class="row g-4">' +
      '<div class="col-lg-4 mega-col"><h6>People, Property &amp; Cargo</h6>' + megaLinks(business.slice(0, businessHalf), true) + '</div>' +
      '<div class="col-lg-4 mega-col"><h6>Projects &amp; Vehicles</h6>' + megaLinks(business.slice(businessHalf), true) +
      '<a class="mega-link fw-semibold text-primary mt-2 pt-2 border-top" href="business-insurance.html"><i class="fa-solid fa-briefcase"></i><span>SME &amp; Commercial Overview &rarr;</span></a>' +
      '</div>' +
      '<div class="col-lg-4"><div class="mega-promo"><div><span class="small-caps text-accent">For Businesses</span><h5 class="mt-2">Cover for people, property and operations</h5><p>Group health, fire, marine cargo, cyber and liability insurance explained for your business.</p></div><a class="btn btn-light btn-sm" href="business-insurance.html">Explore SME &amp; Commercial <span class="btn-icon"><i class="fa-solid fa-arrow-right"></i></span></a></div></div>' +
      '</div>' +
      '</div></li>' : '') +
    (f.claims !== false ? '<li class="' + activeCls(["claims.html", "claim-support.html"]) + '"><a href="claims.html">Claims</a></li>' : '') +

    (resources.length ? '<li class="has-mega' + activeCls(["blog.html", "blog-details.html", "faq.html", "insurance-guides.html", "glossary.html", "why-us.html"]) + '">' +
      '<a href="#" aria-haspopup="true" aria-expanded="false">Support <i class="fa-solid fa-chevron-down"></i></a>' +
      '<div class="mega mega-sm" role="menu"><div class="mega-col">' + megaLinks(resources, false) + '</div></div></li>' : '') +
    '<li class="' + activeCls(["about.html"]) + '"><a href="about.html">About</a></li>' +
    '</ul>' +
    '<div class="header-actions">' +
    '<button class="btn btn-primary" type="button" data-bs-toggle="modal" data-bs-target="#callbackModal">Talk to an Advisor <span class="btn-icon"><i class="fa-solid fa-arrow-right"></i></span></button>' +
    '</div>' +
    '<button class="header-toggle" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileNav" aria-controls="mobileNav" aria-label="Open menu"><i class="fa-solid fa-bars"></i></button>' +
    '</div></header>';

  /* ---------------- Mobile nav ---------------- */
  function subList(items) {
    return items.map(function (i) {
      return '<a href="' + esc(i.href) + '"><i class="fa-solid ' + esc(i.icon) + '"></i>' + esc(i.label) + '</a>';
    }).join("");
  }

  var mobile =
    '<div class="offcanvas offcanvas-end mobile-nav" tabindex="-1" id="mobileNav" aria-labelledby="mobileNavLabel">' +
    '<div class="offcanvas-header"><a class="header-logo" href="index.html" id="mobileNavLabel">' + logoHtml + '</a><button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button></div>' +
    '<div class="offcanvas-body p-0 d-flex flex-column align-items-stretch">' +
    (personal.length ? '<div class="nav-group"><button type="button" data-bs-toggle="collapse" data-bs-target="#mnPersonal" aria-expanded="false" aria-controls="mnPersonal">Insurance <i class="fa-solid fa-chevron-down"></i></button><div class="collapse nav-sub" id="mnPersonal">' + subList(personal) + '<a class="fw-semibold text-primary border-top pt-2" href="all-insurance.html"><i class="fa-solid fa-grip"></i>All Insurance Categories</a></div></div>' : '') +
    (f.business !== false && business.length ? '<div class="nav-group"><button type="button" data-bs-toggle="collapse" data-bs-target="#mnBusiness" aria-expanded="false" aria-controls="mnBusiness">SME &amp; Commercial <i class="fa-solid fa-chevron-down"></i></button><div class="collapse nav-sub" id="mnBusiness"><a href="business-insurance.html"><i class="fa-solid fa-building"></i>SME &amp; Commercial overview</a>' + subList(business) + '</div></div>' : '') +
    (f.claims !== false ? '<div class="nav-group"><a href="claims.html">Claims <i class="fa-solid fa-arrow-right"></i></a></div><div class="nav-group"><a href="claim-support.html">Claim Support <i class="fa-solid fa-arrow-right"></i></a></div>' : '') +

    (resources.length ? '<div class="nav-group"><button type="button" data-bs-toggle="collapse" data-bs-target="#mnResources" aria-expanded="false" aria-controls="mnResources">Services &amp; Resources <i class="fa-solid fa-chevron-down"></i></button><div class="collapse nav-sub" id="mnResources">' + subList(resources) + '</div></div>' : '') +
    '<div class="nav-group"><a href="about.html">About Us <i class="fa-solid fa-arrow-right"></i></a></div>' +
    '<div class="nav-group"><a href="why-us.html">Why Choose Us <i class="fa-solid fa-arrow-right"></i></a></div>' +
    '<div class="nav-group"><a href="contact.html">Contact <i class="fa-solid fa-arrow-right"></i></a></div>' +
    '<div class="offcanvas-footer">' +
    '<button class="btn btn-primary w-100" type="button" data-bs-toggle="modal" data-bs-target="#callbackModal" data-bs-dismiss="offcanvas">Talk to an Advisor <span class="btn-icon"><i class="fa-solid fa-arrow-right"></i></span></button>' +
    '<a class="btn btn-outline w-100" href="all-insurance.html">Explore Insurance</a>' +
    '<a class="d-block text-center small mt-2" href="tel:' + esc(contact.phoneRaw) + '"><i class="fa-solid fa-phone me-1"></i> ' + esc(contact.phone) + '</a>' +
    '</div>' +
    '</div></div>';

  /* ---------------- Footer ---------------- */
  var year = new Date().getFullYear();
  var socialHtml = [["facebook", "fa-facebook-f"], ["instagram", "fa-instagram"], ["linkedin", "fa-linkedin-in"], ["youtube", "fa-youtube"], ["x", "fa-x-twitter"]]
    .filter(function (s) { return social[s[0]]; })
    .map(function (s) { return '<a href="' + esc(social[s[0]]) + '" aria-label="' + s[0] + '" target="_blank" rel="noopener"><i class="fa-brands ' + s[1] + '"></i></a>'; }).join("");

  var footer =
    '<footer class="footer" id="footer"><div class="container">' +
    '<div class="footer-top">' +
    '<div class="footer-brand" data-aos="fade-up"><a class="header-logo" href="index.html">' + logoHtml + '</a><p>' + esc(c.description) + '</p>' +
    '<div class="footer-contact"><a href="tel:' + esc(contact.phoneRaw) + '"><i class="fa-solid fa-phone"></i>' + esc(contact.phone) + '</a><a href="mailto:' + esc(contact.email) + '"><i class="fa-solid fa-envelope"></i>' + esc(contact.email) + '</a><span class="d-inline-flex gap-2" style="color:var(--on-dark-muted);font-size:.9rem"><i class="fa-solid fa-location-dot" style="color:var(--accent);width:18px;margin-top:4px"></i>' + esc(contact.address) + '</span></div>' +
    (socialHtml ? '<div class="footer-social">' + socialHtml + '</div>' : '') +
    '</div>' +
    '<div data-aos="fade-up" data-aos-delay="50"><h5>Insurance</h5><ul>' +
    '<li><a href="health-insurance.html">Health Insurance</a></li>' +
    '<li><a href="car-insurance.html">Car Insurance</a></li>' +
    '<li><a href="bike-insurance.html">Bike Insurance</a></li>' +
    '<li><a href="life-insurance.html">Life Insurance</a></li>' +
    '<li><a href="travel-insurance.html">Travel Insurance</a></li>' +
    '<li><a href="home-insurance.html">Home Insurance</a></li>' +
    '<li><a class="fw-semibold text-accent" href="all-insurance.html">All Insurance Categories &rarr;</a></li>' +
    '</ul></div>' +
    '<div data-aos="fade-up" data-aos-delay="100"><h5>SME &amp; Commercial</h5><ul>' +
    '<li><a href="business-insurance.html">Business Insurance</a></li>' +
    '<li><a href="group-health-insurance.html">Group Health &amp; Employee Benefits</a></li>' +
    '<li><a href="fire-insurance.html">Fire Insurance</a></li>' +
    '<li><a href="marine-insurance.html">Marine Cargo Insurance</a></li>' +
    '<li><a href="cyber-insurance.html">Cyber Insurance</a></li>' +
    '<li><a href="commercial-vehicle.html">Commercial Vehicle</a></li>' +
    '</ul></div>' +
    '<div data-aos="fade-up" data-aos-delay="150"><h5>Services</h5><ul>' +
    (f.claims !== false ? '<li><a href="claims.html">Claims</a></li><li><a href="claim-support.html">Claim Support</a></li>' : '') +
    '<li><a href="policy-support.html">Policy Support</a></li>' +
    '<li><a href="renewals.html">Renewals</a></li>' +
    '<li><a href="advisor-support.html">Advisor Support</a></li>' +
    '<li><a href="grievance.html">Grievance Redressal</a></li>' +
    '</ul></div>' +
    '<div data-aos="fade-up" data-aos-delay="200"><h5>Company &amp; Resources</h5><ul>' +
    '<li><a href="about.html">About Us</a></li>' +
    '<li><a href="why-us.html">Why Us</a></li>' +
    '<li><a href="partners.html">Insurer Partners</a></li>' +
    '<li><a href="careers.html">Careers</a></li>' +
    '<li><a href="contact.html">Contact</a></li>' +
    '<li><a href="insurance-guides.html">Insurance Guides</a></li>' +
    '<li><a href="faq.html">FAQs</a></li>' +
    '</ul></div>' +
    '</div>' +
    '<div class="footer-disclaimer" data-aos="fade-up">' +
    '<p class="mb-2"><strong>Broker disclosure:</strong> ' + esc(c.name) + ' (' + esc(legal.licenceLine) + '). ' + esc(legal.disclaimer) + '</p>' +
    '<p class="mb-0 text-muted" style="font-size:0.76rem">' + esc(legal.spuriousWarning) + '</p>' +
    '</div>' +
    '<div class="footer-bottom">' +
    '<div>&copy; ' + year + ' ' + esc(c.name) + '. All rights reserved. IRDAI-registered insurance broker.</div>' +
    '<div class="d-flex flex-wrap gap-3">' +
    '<a href="privacy-policy.html">Privacy Policy</a>' +
    '<a href="terms.html">Terms &amp; Conditions</a>' +
    '<a href="disclaimer.html">Disclaimer</a>' +
    '<a href="cookie-policy.html">Cookie Policy</a>' +
    '</div>' +
    '</div>' +
    '</div></footer>';

  var personalOpt = personal.map(function (i) {
    return '<option value="' + esc(i.id || i.href) + '">&nbsp;&nbsp;' + esc(i.label) + '</option>';
  }).join("");

  var businessOpt = business.map(function (i) {
    return '<option value="' + esc(i.id || i.href) + '">&nbsp;&nbsp;' + esc(i.label) + '</option>';
  }).join("");

  var productOptions =
    '<optgroup label="📋 &nbsp; Personal Insurance">' +
    personalOpt +
    '</optgroup>' +
    '<optgroup label="🏢 &nbsp; SME &amp; Commercial Insurance">' +
    businessOpt +
    '<option value="business">&nbsp;&nbsp;Other SME &amp; Commercial Cover</option>' +
    '</optgroup>' +
    '<optgroup label="🤝 &nbsp; Claims, Servicing &amp; Advice">' +
    '<option value="claims">&nbsp;&nbsp;Claim Support</option>' +
    '<option value="audit">&nbsp;&nbsp;Policy Support or Renewal Review</option>' +
    '<option value="general_advisory">&nbsp;&nbsp;General Insurance Guidance</option>' +
    '</optgroup>';

  var themeModal =
    '<div class="modal fade theme-customizer-modal" id="themeModal" tabindex="-1" aria-labelledby="themeModalLabel" aria-hidden="true">' +
    '<div class="modal-dialog modal-dialog-centered modal-lg">' +
    '<div class="modal-content border-0 shadow-lg" style="border-radius:18px; overflow:hidden;">' +
    '<div class="modal-header border-0 px-4 pt-4 pb-0">' +
    '<div>' +
    '<span class="section-eyebrow mb-1"><i class="fa-solid fa-wand-magic-sparkles me-1 text-accent"></i> Display Settings</span>' +
    '<h4 class="modal-title fw-bold" id="themeModalLabel">Choose a Colour Theme</h4>' +
    '</div>' +
    '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
    '</div>' +
    '<div class="modal-body px-4 py-3">' +
    '<p class="text-muted small mb-4">Pick a colour palette or the dark mode for this website. Your preference is remembered across all pages on this device.</p>' +
    '<div class="row g-3" id="themeOptionsGrid">' +
    '<div class="col-sm-6 col-lg-4">' +
    '<div class="theme-card" data-theme-choice="default">' +
    '<div class="d-flex justify-content-between align-items-center mb-2">' +
    '<span class="theme-swatch-box"><span class="swatch-c" style="background:#0057B8"></span><span class="swatch-c" style="background:#FFB400"></span><span class="swatch-c" style="background:#F4F7FB"></span></span>' +
    '<span class="badge bg-light text-muted border active-badge">Default</span>' +
    '</div>' +
    '<h5 class="h6 mb-1">Classic Trust</h5>' +
    '<p class="small text-muted mb-0">Royal blue with a gold accent. A clear, classic look.</p>' +
    '</div>' +
    '</div>' +
    '<div class="col-sm-6 col-lg-4">' +
    '<div class="theme-card" data-theme-choice="emerald">' +
    '<div class="d-flex justify-content-between align-items-center mb-2">' +
    '<span class="theme-swatch-box"><span class="swatch-c" style="background:#0E766E"></span><span class="swatch-c" style="background:#14B8A6"></span><span class="swatch-c" style="background:#F0FDFA"></span></span>' +
    '<span class="badge bg-light text-muted border active-badge">Theme</span>' +
    '</div>' +
    '<h5 class="h6 mb-1">Fresh Mint</h5>' +
    '<p class="small text-muted mb-0">Emerald and teal tones for a fresh, calm feel.</p>' +
    '</div>' +
    '</div>' +
    '<div class="col-sm-6 col-lg-4">' +
    '<div class="theme-card" data-theme-choice="indigo">' +
    '<div class="d-flex justify-content-between align-items-center mb-2">' +
    '<span class="theme-swatch-box"><span class="swatch-c" style="background:#4338CA"></span><span class="swatch-c" style="background:#6366F1"></span><span class="swatch-c" style="background:#EEF2FF"></span></span>' +
    '<span class="badge bg-light text-muted border active-badge">Theme</span>' +
    '</div>' +
    '<h5 class="h6 mb-1">Deep Indigo</h5>' +
    '<p class="small text-muted mb-0">Indigo and violet tones with a formal, business feel.</p>' +
    '</div>' +
    '</div>' +
    '<div class="col-sm-6 col-lg-4">' +
    '<div class="theme-card" data-theme-choice="ruby">' +
    '<div class="d-flex justify-content-between align-items-center mb-2">' +
    '<span class="theme-swatch-box"><span class="swatch-c" style="background:#BE123C"></span><span class="swatch-c" style="background:#FB7185"></span><span class="swatch-c" style="background:#FFF1F2"></span></span>' +
    '<span class="badge bg-light text-muted border active-badge">Theme</span>' +
    '</div>' +
    '<h5 class="h6 mb-1">Warm Ruby</h5>' +
    '<p class="small text-muted mb-0">Crimson and rose accents for a warm, personal feel.</p>' +
    '</div>' +
    '</div>' +
    '<div class="col-sm-6 col-lg-4">' +
    '<div class="theme-card" data-theme-choice="midnight">' +
    '<div class="d-flex justify-content-between align-items-center mb-2">' +
    '<span class="theme-swatch-box"><span class="swatch-c" style="background:#090D16"></span><span class="swatch-c" style="background:#38BDF8"></span><span class="swatch-c" style="background:#1E293B"></span></span>' +
    '<span class="badge bg-light text-muted border active-badge">Dark</span>' +
    '</div>' +
    '<h5 class="h6 mb-1">Midnight Dark</h5>' +
    '<p class="small text-muted mb-0">Dark mode with blue accents and high-contrast text.</p>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '<div class="modal-footer border-0 px-4 pb-4 pt-2 d-flex flex-wrap justify-content-between align-items-center gap-2">' +
    '<div class="d-flex align-items-center gap-2">' +
    '<button class="btn btn-outline btn-sm" id="resetThemeBtn" type="button"><i class="fa-solid fa-rotate-left me-1"></i> Reset to Default</button>' +
    '<span id="themeFeedbackToast" class="badge bg-light text-muted border px-2 py-1" style="font-size:0.75rem;display:none;"></span>' +
    '</div>' +
    '<button class="btn btn-primary btn-sm" type="button" data-bs-dismiss="modal">Done &amp; Close</button>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>';

  var modals = themeModal +
    '<div class="modal fade advisor-callback-modal" id="callbackModal" tabindex="-1" aria-labelledby="callbackModalLabel" aria-hidden="true">' +
    '<div class="modal-dialog modal-dialog-centered modal-lg">' +
    '<div class="modal-content border-0 shadow-lg">' +
    '<div class="row g-0">' +
    '<!-- Left Value / Trust Column -->' +
    '<div class="col-lg-5 d-none d-lg-flex flex-column justify-content-between advisor-modal-side p-4 p-xl-5 text-white">' +
    '<div>' +
    '<div class="advisor-side-badge mb-3">' +
    '<i class="fa-solid fa-headset text-warning me-1"></i> Advisor Callback' +
    '</div>' +
    '<h3 class="advisor-side-title mb-2">Speak with an Insurance Advisor</h3>' +
    '<p class="advisor-side-desc mb-4">Tell us what you need and an advisor will explain suitable options from multiple insurers, with no obligation to buy.</p>' +
    '<div class="advisor-perks-list">' +
    '<div class="advisor-perk-item d-flex align-items-start gap-3 mb-3">' +
    '<div class="advisor-perk-icon"><i class="fa-solid fa-scale-balanced"></i></div>' +
    '<div>' +
    '<h6 class="text-white mb-0 fs-6 fw-bold">Needs-Based Guidance</h6>' +
    '<p class="text-white-75 mb-0 small">We start with what you want to protect, then explain suitable options.</p>' +
    '</div>' +
    '</div>' +
    '<div class="advisor-perk-item d-flex align-items-start gap-3 mb-3">' +
    '<div class="advisor-perk-icon"><i class="fa-solid fa-bolt"></i></div>' +
    '<div>' +
    '<h6 class="text-white mb-0 fs-6 fw-bold">Callback at Your Preferred Time</h6>' +
    '<p class="text-white-75 mb-0 small">Choose a time slot and we will call you during working hours.</p>' +
    '</div>' +
    '</div>' +
    '<div class="advisor-perk-item d-flex align-items-start gap-3 mb-3">' +
    '<div class="advisor-perk-icon"><i class="fa-solid fa-shield-heart"></i></div>' +
    '<div>' +
    '<h6 class="text-white mb-0 fs-6 fw-bold">Claims &amp; Servicing Support</h6>' +
    '<p class="text-white-75 mb-0 small">Help with documents, follow-up, renewals and policy changes.</p>' +
    '</div>' +
    '</div>' +
    '<div class="advisor-perk-item d-flex align-items-start gap-3">' +
    '<div class="advisor-perk-icon"><i class="fa-solid fa-user-shield"></i></div>' +
    '<div>' +
    '<h6 class="text-white mb-0 fs-6 fw-bold">Your Details Stay Private</h6>' +
    '<p class="text-white-75 mb-0 small">Used only to respond to your request, as per our Privacy Policy.</p>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '<div class="advisor-side-trust mt-4 pt-3 border-top border-white-15">' +
    '<div class="d-flex align-items-center justify-content-between">' +
    '<div class="d-flex align-items-center gap-1 text-warning small">' +
    '<i class="fa-solid fa-shield-halved"></i>' +
    '</div>' +
    '<span class="small fw-bold text-white">IRDAI-registered insurance broker</span>' +
    '</div>' +
    '<div class="text-white-50 small mt-1">Guidance for personal and business insurance</div>' +
    '</div>' +
    '</div>' +
    '<!-- Right Form Column -->' +
    '<div class="col-lg-7 col-12 d-flex flex-column justify-content-between p-4 p-sm-5 bg-modal-form">' +
    '<div>' +
    '<div class="d-flex align-items-start justify-content-between mb-2">' +
    '<div>' +
    '<span class="section-eyebrow mb-1"><i class="fa-solid fa-wand-magic-sparkles me-1 text-primary"></i> Request a Callback</span>' +
    '<h4 class="modal-title fw-bold" id="callbackModalLabel">Talk to an Advisor</h4>' +
    '</div>' +
    '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
    '</div>' +
    '<p class="text-muted small mb-4">Share your details and an advisor from our team will contact you.</p>' +
    '<form class="js-form" data-api="submitCallback" novalidate>' +
    '<div class="mb-3">' +
    '<label class="form-label fw-semibold small" for="cbName">Full Name <span class="text-danger">*</span></label>' +
    '<div class="input-icon-wrapper">' +
    '<i class="fa-solid fa-user input-icon"></i>' +
    '<input class="form-control" id="cbName" name="name" placeholder="Your full name" required>' +
    '</div>' +
    '<div class="invalid-feedback">Please enter your full name.</div>' +
    '</div>' +
    '<div class="mb-3">' +
    '<label class="form-label fw-semibold small" for="cbMobile">Mobile Number <span class="text-danger">*</span></label>' +
    '<div class="input-icon-wrapper">' +
    '<span class="input-country-prefix">+91</span>' +
    '<input class="form-control input-with-prefix" id="cbMobile" name="mobile" inputmode="numeric" pattern="^[6-9][0-9]{9}$" placeholder="10-digit mobile number" required>' +
    '</div>' +
    '<div class="invalid-feedback">Enter a valid 10-digit mobile number.</div>' +
    '</div>' +
    '<div class="mb-3">' +
    '<label class="form-label fw-semibold small" for="cbProduct">Insurance Requirement <span class="text-danger">*</span></label>' +
    '<div class="input-icon-wrapper">' +
    '<i class="fa-solid fa-shield-halved input-icon"></i>' +
    '<select class="form-select" id="cbProduct" name="product" required>' +
    '<option value="">Select insurance category / requirement</option>' +
    productOptions +
    '</select>' +
    '</div>' +
    '<div class="invalid-feedback">Please select an insurance requirement.</div>' +
    '</div>' +
    '<div class="mb-3">' +
    '<label class="form-label fw-semibold small" for="cbTime">Preferred Callback Time Slot</label>' +
    '<div class="input-icon-wrapper">' +
    '<i class="fa-regular fa-clock input-icon"></i>' +
    '<select class="form-select" id="cbTime" name="preferredTime">' +
    '<option value="Immediate">&#9889; As soon as possible (working hours)</option>' +
    '<option value="Morning">&#127749; Morning Slot (9:30 AM – 1:00 PM)</option>' +
    '<option value="Afternoon">&#9728;&#65039; Afternoon Slot (1:00 PM – 4:00 PM)</option>' +
    '<option value="Evening">&#127769; Evening Slot (4:00 PM – 6:30 PM)</option>' +
    '</select>' +
    '</div>' +
    '</div>' +
    '<button class="btn btn-primary w-100 py-2.5 fw-bold advisor-submit-btn mt-2" type="submit">' +
    '<span class="btn-text d-inline-flex align-items-center justify-content-center gap-2">' +
    '<i class="fa-solid fa-phone-volume"></i> Request a Callback <i class="fa-solid fa-arrow-right"></i>' +
    '</span>' +
    '</button>' +
    '<div class="form-status mt-2" role="status" aria-live="polite"></div>' +
    '</form>' +
    '</div>' +
    '<div class="advisor-trust-badges mt-3 pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-2 text-muted">' +
    '<span class="d-inline-flex align-items-center gap-1"><i class="fa-solid fa-lock text-primary"></i> Privacy respected</span>' +
    '<span class="d-inline-flex align-items-center gap-1"><i class="fa-solid fa-shield-check text-success"></i> No obligation</span>' +
    '<span class="d-inline-flex align-items-center gap-1"><i class="fa-solid fa-building-columns text-accent"></i> IRDAI-registered broker</span>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>';

  var floating =
    (f.whatsapp !== false && contact.whatsapp ? '<a class="whatsapp-float" href="https://wa.me/' + esc(contact.whatsapp) + '?text=' + encodeURIComponent("Hi, I'd like help with insurance.") + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' : '') +
    '<button class="theme-switcher-fab" id="themeSwitcherFab" type="button" data-bs-toggle="modal" data-bs-target="#themeModal" aria-label="Theme Customizer" title="Customize Design Theme"><i class="fa-solid fa-palette"></i><span class="fab-tooltip">Switch Theme</span></button>' +
    '<button class="back-top" id="backTop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>' +
    (f.stickyMobileCta !== false && document.body.hasAttribute("data-sticky-cta") ? '<div class="sticky-cta" id="stickyCta"><a class="btn btn-outline" href="tel:' + esc(contact.phoneRaw) + '"><i class="fa-solid fa-phone"></i> Call</a><button class="btn btn-primary" type="button" data-bs-toggle="modal" data-bs-target="#callbackModal">Talk to an Advisor</button></div>' : '');

  var h = document.getElementById("site-header"); if (h) h.outerHTML = header + mobile;
  var ft = document.getElementById("site-footer"); if (ft) ft.outerHTML = footer + modals + floating;
  if (document.body.hasAttribute("data-sticky-cta")) document.body.classList.add("has-sticky-cta");
  setTimeout(function () { if (window.AOS) window.AOS.refresh(); }, 60);

  /* replace {{broker}} tokens in page copy */
  document.querySelectorAll("[data-broker]").forEach(function (el) { el.textContent = c.shortName || c.name; });
  document.querySelectorAll("[data-broker-full]").forEach(function (el) { el.textContent = c.name; });
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var k = el.getAttribute("data-contact"); var v = contact[k]; if (v == null) return;
    if (el.tagName === "A") { if (k === "email") el.href = "mailto:" + v; if (k === "phone") el.href = "tel:" + (contact.phoneRaw || v); if (k === "whatsapp") el.href = "https://wa.me/" + v; }
    if (!el.hasAttribute("data-keep-text")) el.textContent = k === "whatsapp" ? ("+" + v) : v;
  });
  /* feature-gated elements: <div data-feature="travel"> */
  document.querySelectorAll("[data-feature]").forEach(function (el) { if (!on(el.getAttribute("data-feature"))) el.classList.add("is-hidden"); });

  /* Theme Customizer Interactive Logic */
  var themeNames = {
    default: "Classic Trust (Default)",
    emerald: "Fresh Mint",
    indigo: "Deep Indigo",
    ruby: "Warm Ruby",
    midnight: "Midnight Dark Mode"
  };

  function updateThemeModalUI(current, showFeedback) {
    current = current || (window.getSiteTheme ? window.getSiteTheme() : "default");
    document.querySelectorAll("[data-theme-choice]").forEach(function (card) {
      var choice = card.getAttribute("data-theme-choice");
      var badge = card.querySelector(".active-badge");
      if (choice === current) {
        card.classList.add("is-active");
        if (badge) {
          badge.className = "badge bg-primary text-white active-badge";
          badge.innerHTML = '<i class="fa-solid fa-check me-1"></i> Active';
        }
      } else {
        card.classList.remove("is-active");
        if (badge) {
          badge.className = "badge bg-light text-muted border active-badge";
          badge.textContent = choice === "default" ? "Default" : (choice === "midnight" ? "Dark" : "Theme");
        }
      }
    });

    var toast = document.getElementById("themeFeedbackToast");
    if (toast && showFeedback) {
      toast.style.display = "inline-flex";
      toast.innerHTML = '<i class="fa-solid fa-circle-check text-success me-1"></i> Applied: ' + (themeNames[current] || current);
    }
  }

  document.querySelectorAll("[data-theme-choice]").forEach(function (card) {
    card.addEventListener("click", function () {
      var choice = this.getAttribute("data-theme-choice");
      if (window.setSiteTheme) window.setSiteTheme(choice);
      updateThemeModalUI(choice, true);
    });
  });

  var resetBtn = document.getElementById("resetThemeBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (window.setSiteTheme) window.setSiteTheme("default");
      updateThemeModalUI("default", true);
    });
  }

  var themeModalEl = document.getElementById("themeModal");
  if (themeModalEl) {
    themeModalEl.addEventListener("show.bs.modal", function () {
      var toast = document.getElementById("themeFeedbackToast");
      if (toast) toast.style.display = "none";
      updateThemeModalUI();
    });
  }

  window.addEventListener("themetoggle", function (e) {
    updateThemeModalUI(e.detail && e.detail.theme);
  });

  updateThemeModalUI();

  /* ---------------- Universal Custom Select Dropdown Builder ---------------- */
  function setupCustomSelects() {
    document.querySelectorAll("select.form-select").forEach(function (nativeSelect) {
      if (nativeSelect.closest(".custom-select-ui")) return;

      var iconClass = "fa-solid fa-shield-halved";
      if (nativeSelect.id === "cbTime") iconClass = "fa-regular fa-clock";
      else if (nativeSelect.id === "bzSize") iconClass = "fa-solid fa-users";
      else if (nativeSelect.id === "bzNeed") iconClass = "fa-solid fa-briefcase";

      var placeholderText = nativeSelect.querySelector("option[value='']")
        ? nativeSelect.querySelector("option[value='']").textContent.trim()
        : (nativeSelect.options[0] ? nativeSelect.options[0].textContent.trim() : "Select option");

      var wrapper = document.createElement("div");
      wrapper.className = "custom-select-ui";

      var trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "custom-select-trigger";
      trigger.setAttribute("aria-haspopup", "listbox");
      trigger.setAttribute("aria-expanded", "false");

      var initialText = placeholderText;
      var isPlaceholder = true;
      if (nativeSelect.value && nativeSelect.value !== "") {
        var selOpt = nativeSelect.querySelector("option[value='" + nativeSelect.value + "']");
        if (selOpt) {
          initialText = selOpt.textContent.trim();
          isPlaceholder = false;
        }
      }

      trigger.innerHTML =
        '<i class="' + iconClass + ' select-lead-icon"></i>' +
        '<span class="select-label' + (isPlaceholder ? ' is-placeholder' : '') + '">' + esc(initialText) + '</span>' +
        '<i class="fa-solid fa-chevron-down select-arrow"></i>';

      var dropdown = document.createElement("div");
      dropdown.className = "custom-select-dropdown";
      dropdown.setAttribute("role", "listbox");

      // Populate options & optgroups
      var children = Array.prototype.slice.call(nativeSelect.children);
      children.forEach(function (child) {
        if (child.tagName === "OPTGROUP") {
          var groupHeader = document.createElement("div");
          groupHeader.className = "custom-optgroup-title";
          groupHeader.textContent = child.getAttribute("label") || "";
          dropdown.appendChild(groupHeader);

          Array.prototype.slice.call(child.children).forEach(function (opt) {
            appendCustomOption(opt, dropdown, nativeSelect, trigger, wrapper);
          });
        } else if (child.tagName === "OPTION") {
          if (child.value === "" && child.textContent.trim().toLowerCase().indexOf("select") !== -1) {
            // Placeholder option
            return;
          }
          appendCustomOption(child, dropdown, nativeSelect, trigger, wrapper);
        }
      });

      // Hide native select visually while keeping it for FormData & validation
      nativeSelect.style.position = "absolute";
      nativeSelect.style.opacity = "0";
      nativeSelect.style.pointerEvents = "none";
      nativeSelect.style.width = "0";
      nativeSelect.style.height = "0";

      // Replace in DOM
      var inputWrapper = nativeSelect.closest(".input-icon-wrapper");
      if (inputWrapper) {
        var parent = inputWrapper.parentNode;
        parent.insertBefore(wrapper, inputWrapper);
        wrapper.appendChild(trigger);
        wrapper.appendChild(dropdown);
        wrapper.appendChild(nativeSelect);
        inputWrapper.remove();
      } else {
        var parentNode = nativeSelect.parentNode;
        parentNode.insertBefore(wrapper, nativeSelect);
        wrapper.appendChild(trigger);
        wrapper.appendChild(dropdown);
        wrapper.appendChild(nativeSelect);
      }

      // Toggle dropdown open/close
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var isOpen = wrapper.classList.contains("is-open");
        closeAllCustomSelects();
        if (!isOpen) {
          wrapper.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    function appendCustomOption(opt, dropdown, nativeSelect, trigger, wrapper) {
      var item = document.createElement("div");
      item.className = "custom-option-item" + (nativeSelect.value === opt.value ? " is-selected" : "");
      item.setAttribute("data-value", opt.value);
      item.setAttribute("role", "option");
      item.innerHTML =
        '<span class="opt-text">' + esc(opt.textContent.trim()) + '</span>' +
        '<i class="fa-solid fa-check opt-check"></i>';

      item.addEventListener("click", function (e) {
        e.stopPropagation();
        nativeSelect.value = opt.value;
        nativeSelect.dispatchEvent(new Event("change", { bubbles: true }));
        nativeSelect.dispatchEvent(new Event("input", { bubbles: true }));

        var labelSpan = trigger.querySelector(".select-label");
        if (labelSpan) {
          labelSpan.textContent = opt.textContent.trim();
          labelSpan.classList.remove("is-placeholder");
        }

        dropdown.querySelectorAll(".custom-option-item").forEach(function (i) { i.classList.remove("is-selected"); });
        item.classList.add("is-selected");
        wrapper.classList.remove("is-invalid");
        wrapper.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      });

      dropdown.appendChild(item);
    }

    function closeAllCustomSelects() {
      document.querySelectorAll(".custom-select-ui.is-open").forEach(function (w) {
        w.classList.remove("is-open");
        var btn = w.querySelector(".custom-select-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".custom-select-ui")) {
        closeAllCustomSelects();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllCustomSelects();
    });
  }

  // Run on startup and modal show
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupCustomSelects);
  } else {
    setupCustomSelects();
  }
  var callbackModalEl = document.getElementById("callbackModal");
  if (callbackModalEl) {
    callbackModalEl.addEventListener("show.bs.modal", setupCustomSelects);
  }
})();
