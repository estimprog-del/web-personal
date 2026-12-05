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
