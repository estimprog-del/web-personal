/* ========================================
   Web Personal - estimprog
   JavaScript vanilla
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Actualizar el año del footer dinámicamente
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Inicializar los bloques de AdSense presentes en la página
  document.querySelectorAll("ins.adsbygoogle").forEach(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      // Sin conexión, bloqueador de anuncios o cuenta no aprobada
    }
  });

  // Consentimiento de cookies para AdSense
  if (window.__wpConsent) {
    const updateConsentStatus = () => {
      const status = document.getElementById("consent-status");
      if (!status) return;
      const choice = window.__wpConsent.get();
      status.textContent =
        choice === "granted"
          ? "Ahora mismo has aceptado los anuncios personalizados."
          : choice === "denied"
            ? "Ahora mismo has rechazado los anuncios personalizados."
            : "Todavía no has elegido.";
    };

    if (!window.__wpConsent.get() && !document.getElementById("consent-banner")) {
      const banner = document.createElement("div");
      banner.id = "consent-banner";
      banner.className = "consent-banner";
      banner.innerHTML = `
        <p>
          Usamos cookies de Google AdSense para mostrar anuncios. Puedes aceptarlas
          o rechazarlas; también puedes cambiarlo en la
          <a href="privacidad.html#cookies">política de privacidad</a>.
        </p>
        <div class="consent-banner__actions">
          <button type="button" class="consent-btn consent-btn--reject" data-consent-choice="denied">Rechazar</button>
          <button type="button" class="consent-btn consent-btn--accept" data-consent-choice="granted">Aceptar</button>
        </div>`;
      document.body.appendChild(banner);
    }

    document.querySelectorAll("[data-consent-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        window.__wpConsent.set(button.getAttribute("data-consent-choice"));
        document.getElementById("consent-banner")?.remove();
        updateConsentStatus();
      });
    });

    updateConsentStatus();
  }

  // Visor de capturas: clic en una imagen para verla a tamaño completo
  const screenshots = document.querySelectorAll(".screenshots img");
  if (screenshots.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Captura ampliada");
    lightbox.innerHTML = `
      <button type="button" class="lightbox__close" aria-label="Cerrar captura">×</button>
      <img alt="" />`;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const close = () => {
      lightbox.hidden = true;
      lightboxImage.removeAttribute("src");
      document.body.style.overflow = "";
    };

    screenshots.forEach((image) => {
      image.tabIndex = 0;
      image.setAttribute("role", "button");
      const open = () => {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        lightbox.querySelector(".lightbox__close").focus();
      };
      image.addEventListener("click", open);
      image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target.closest(".lightbox__close")) {
        close();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) close();
    });
  }

  // Cerrar el desplegable del menú al hacer clic fuera o pulsar Escape
  const navDropdowns = document.querySelectorAll(".nav-dropdown");
  if (navDropdowns.length > 0) {
    document.addEventListener("click", (event) => {
      navDropdowns.forEach((dropdown) => {
        if (dropdown.open && !dropdown.contains(event.target)) {
          dropdown.open = false;
        }
      });
    });
    navDropdowns.forEach((dropdown) => {
      dropdown.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          dropdown.open = false;
          dropdown.querySelector("summary")?.focus();
        }
      });
    });
  }

  // Contador anónimo de visitas (Abacus), como en las demás webs
  const ABACUS_BASE = "https://abacus.jasoncameron.dev";
  const VISITS_NAMESPACE = "estimprog.github.io";
  const VISITS_KEY = "web-personal";
  const VISITS_SESSION_FLAG = "web_personal_visit_counted";

  const footerText = document.querySelector(".footer__text");
  if (footerText) {
    const wrapper = document.createElement("span");
    wrapper.className = "visit-counter";
    wrapper.innerHTML = ' &middot; <span id="visit-counter-value">–</span> visitas ';
    const shareButton = footerText.querySelector("#btn-share");
    if (shareButton) footerText.insertBefore(wrapper, shareButton);
    else footerText.appendChild(wrapper);

    const valueEl = wrapper.querySelector("#visit-counter-value");

    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem(VISITS_SESSION_FLAG) === "1";
    } catch (e) {
      /* sessionStorage no disponible */
    }

    const action = alreadyCounted ? "get" : "hit";
    fetch(`${ABACUS_BASE}/${action}/${VISITS_NAMESPACE}/${VISITS_KEY}`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Abacus respondió " + response.status);
        return response.json();
      })
      .then((data) => {
        const total = Number(data && data.value);
        if (!Number.isFinite(total)) throw new Error("Respuesta de Abacus inválida");
        if (action === "hit") {
          try {
            sessionStorage.setItem(VISITS_SESSION_FLAG, "1");
          } catch (e) {
            /* no crítico */
          }
        }
        valueEl.textContent = total.toLocaleString("es-ES");
      })
      .catch(() => {
        wrapper.hidden = true;
      });
  }

  // Botón de compartir (Web Share API)
  const btnShare = document.getElementById("btn-share");
  if (btnShare && navigator.share) {
    btnShare.addEventListener("click", () => {
      navigator.share({
        title: document.title,
        text: "Aplicaciones y proyectos del desarrollador estimprog",
        url: window.location.href
      }).catch(() => {});
    });
  } else if (btnShare) {
    btnShare.style.display = "none";
  }
});
