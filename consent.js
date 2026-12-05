/**
 * consent.js - Consentimiento de cookies para la web personal.
 * Debe cargarse antes del script de AdSense.
 *
 * Guarda la elección en localStorage y aplica Google Consent Mode v2:
 * por defecto los anuncios quedan denegados hasta que el usuario acepte.
 */
(function () {
  var KEY = "web_personal_consent";

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  function read() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function apply(value) {
    var granted = value === "granted";
    gtag("consent", "update", {
      ad_storage: granted ? "granted" : "denied",
      ad_user_data: granted ? "granted" : "denied",
      ad_personalization: granted ? "granted" : "denied",
      personalization_storage: granted ? "granted" : "denied"
    });
  }

  var stored = read();
  gtag("consent", "default", {
    ad_storage: stored === "granted" ? "granted" : "denied",
    ad_user_data: stored === "granted" ? "granted" : "denied",
    ad_personalization: stored === "granted" ? "granted" : "denied",
    analytics_storage: "denied",
    functionality_storage: "granted",
    personalization_storage: stored === "granted" ? "granted" : "denied",
    security_storage: "granted",
    wait_for_update: 500
  });

  window.__wpConsent = {
    get: read,
    set: function (value) {
      try {
        localStorage.setItem(KEY, value);
      } catch (e) {
        /* sin almacenamiento disponible */
      }
      apply(value);
    }
  };
})();
