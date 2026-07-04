/**
 * galeria.js
 * Filtros por categoría + lightbox propio sin dependencias.
 */

document.addEventListener("DOMContentLoaded", () => {
  inicializarFiltros();
  inicializarLightbox();
});

/* ===== FILTROS ===== */
function inicializarFiltros() {
  const botones  = document.querySelectorAll("[data-filtro]");
  const items    = document.querySelectorAll("[data-categoria]");
  const contador = document.querySelector("[data-contador]");
  const vacia    = document.querySelector(".galeria-vacia");

  if (!botones.length || !items.length) return;

  function aplicarFiltro(filtro) {
    let visibles = 0;

    items.forEach((item, i) => {
      const coincide = filtro === "todos" || item.dataset.categoria === filtro;

      if (coincide) {
        item.classList.remove("oculto");
        item.style.position = "";
        item.style.visibility = "";
        // Retraso escalonado para la entrada
        item.style.transitionDelay = `${(i % 12) * 0.04}s`;
        visibles++;
      } else {
        item.style.transitionDelay = "0s";
        item.classList.add("oculto");
        // Colapsar en el DOM después de la transición
        setTimeout(() => {
          if (item.classList.contains("oculto")) {
            item.style.position = "absolute";
            item.style.visibility = "hidden";
          }
        }, 400);
      }
    });

    if (contador) contador.textContent = `${visibles} foto${visibles !== 1 ? "s" : ""}`;
    if (vacia) vacia.classList.toggle("visible", visibles === 0);
  }

  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      botones.forEach((b) => b.classList.remove("activo"));
      btn.classList.add("activo");
      aplicarFiltro(btn.dataset.filtro);
    });
  });

  // Estado inicial
  aplicarFiltro("todos");
}

/* ===== LIGHTBOX ===== */
function inicializarLightbox() {
  const lightbox   = document.querySelector(".lightbox");
  if (!lightbox) return;

  const img        = lightbox.querySelector(".lightbox__img");
  const categoria  = lightbox.querySelector(".lightbox__categoria");
  const contadorLb = lightbox.querySelector(".lightbox__contador");
  const btnCerrar  = lightbox.querySelector(".lightbox__cerrar");
  const btnPrev    = lightbox.querySelector(".lightbox__flecha--prev");
  const btnNext    = lightbox.querySelector(".lightbox__flecha--next");

  let items        = [];
  let indiceActual = 0;

  function getItemsVisibles() {
    return Array.from(document.querySelectorAll("[data-categoria]:not(.oculto)"));
  }

  function abrirEn(indice) {
    items = getItemsVisibles();
    if (!items.length) return;

    indiceActual = (indice + items.length) % items.length;
    const item   = items[indiceActual];

    img.classList.add("cambiando");
    setTimeout(() => {
      img.src = item.querySelector("img").src;
      img.alt = item.querySelector("img").alt;
      if (categoria) {
        const cat = item.dataset.categoria;
        const etiquetas = {
          proceso:   "El proceso",
          piezas:    "Las piezas",
          familia:   "La familia",
          visitantes:"Visitantes",
          taller:    "El taller",
        };
        categoria.textContent = etiquetas[cat] || cat;
      }
      if (contadorLb) contadorLb.textContent = `${indiceActual + 1} / ${items.length}`;
      img.classList.remove("cambiando");
    }, 200);

    lightbox.classList.add("abierto");
    document.body.style.overflow = "hidden";
  }

  function cerrar() {
    lightbox.classList.remove("abierto");
    document.body.style.overflow = "";
  }

  // Click en cada foto
  document.querySelectorAll("[data-categoria]").forEach((item, i) => {
    item.addEventListener("click", () => {
      items = getItemsVisibles();
      const idxVisible = items.indexOf(item);
      abrirEn(idxVisible >= 0 ? idxVisible : 0);
    });
  });

  btnCerrar?.addEventListener("click", cerrar);
  btnPrev?.addEventListener("click",   () => abrirEn(indiceActual - 1));
  btnNext?.addEventListener("click",   () => abrirEn(indiceActual + 1));

  // Click fuera de la imagen cierra
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) cerrar();
  });

  // Teclado
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("abierto")) return;
    if (e.key === "Escape")      cerrar();
    if (e.key === "ArrowRight")  abrirEn(indiceActual + 1);
    if (e.key === "ArrowLeft")   abrirEn(indiceActual - 1);
  });

  // Swipe táctil
  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend",   (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) abrirEn(diff > 0 ? indiceActual + 1 : indiceActual - 1);
  });
}