/* ==========================================================================
   api.js — data-access layer. Pages call these functions only.
   --------------------------------------------------------------------------
   Connects to backend REST API or returns resolved promises for static sites.
   No secrets live here. Auth is expected to be cookie/session based.
   ========================================================================== */
window.brokerApi = (function () {
  var cfg = (window.brokerConfig && window.brokerConfig.api) || {};
  var LATENCY = 400;

  function mock(data) {
    return new Promise(function (resolve) {
      setTimeout(function () {
        resolve(data ? JSON.parse(JSON.stringify(data)) : { ok: true });
      }, LATENCY);
    });
  }

  function request(path, options) {
    options = options || {};
    return fetch(cfg.baseUrl + path, {
      method: options.method || "GET",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      credentials: "include",
      body: options.body ? JSON.stringify(options.body) : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error("API error " + r.status);
      return r.json();
    });
  }

  function call(path, fallbackData, options) {
    return (cfg.baseUrl && !cfg.useMock) ? request(path, options) : mock(fallbackData);
  }

  return {
    getProducts: function () {
      return call("/products", (window.brokerConfig && window.brokerConfig.products) || []);
    },
    getPolicies: function () {
      return call("/customer/policies", []);
    },
    getPolicy: function (id) {
      return call("/customer/policies/" + id, { id: id, status: "active" });
    },
    getClaims: function () {
      return call("/customer/claims", []);
    },
    getRenewals: function () {
      return call("/customer/renewals", []);
    },
    getTestimonials: function () {
      return call("/content/testimonials", (window.brokerConfig && window.brokerConfig.testimonials) || []);
    },
    getArticles: function () {
      return call("/content/articles", []);
    },
    getCustomer: function () {
      return call("/customer/me", { name: "Valued Customer", initial: "C" });
    },
    submitLead: function (payload) {
      return call("/leads", { ok: true, id: "LD" + Date.now() }, { method: "POST", body: payload });
    },
    submitCallback: function (payload) {
      return call("/callbacks", { ok: true, id: "CB" + Date.now() }, { method: "POST", body: payload });
    },
    submitClaim: function (payload) {
      return call("/customer/claims", { ok: true, claimNumber: "CLM" + String(Date.now()).slice(-6) }, { method: "POST", body: payload });
    },
    submitContact: function (payload) {
      return call("/contact", { ok: true, id: "CT" + Date.now() }, { method: "POST", body: payload });
    },
    login: function (payload) {
      return call("/auth/login", { ok: true, otpSent: true }, { method: "POST", body: payload });
    },
    verifyOTP: function (payload) {
      return call("/auth/verify-otp", { ok: true, token: "session_valid" }, { method: "POST", body: payload });
    },
    register: function (payload) {
      return call("/auth/register", { ok: true }, { method: "POST", body: payload });
    },
    lookupRenewal: function (payload) {
      return call("/renewals/lookup", { ok: true }, { method: "POST", body: payload });
    }
  };
})();
