/* ========================================
   Web Personal - estimprog-del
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
