/**
 * obra-detalle.js
 * Página de detalle de una obra
 */

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");

  if (!id) {
    mostrarError("No se especificó ninguna obra.");
    return;
  }

  const obra = getObraById(id);
  if (!obra) {
    mostrarError("Obra no encontrada.");
    return;
  }

  renderizarDetalle(obra);
  cargarRelacionadas(obra);
});

function renderizarDetalle(obra) {
  const container = document.getElementById("obra-detalle-contenido");

  // Actualizar título de página
  document.title = `${obra.nombre} | Taller Pedacitos de Mi Tierra`;
  document.getElementById("page-title").textContent = document.title;

  const estadoClass = obra.disponible
    ? "obra-detalle__estado--disponible"
    : "obra-detalle__estado--agotado";
  const estadoText = obra.disponible ? "Disponible" : "Agotado";

  const badgeHTML = obra.especial
    ? `<span class="obra-detalle__badge obra-detalle__badge--especial">✦ Especial</span>`
    : !obra.disponible
      ? `<span class="obra-detalle__badge obra-detalle__badge--agotado">Agotado</span>`
      : "";

  const tagsHTML =
    obra.tags && obra.tags.length > 0
      ? obra.tags
          .map((tag) => `<span class="obra-detalle__tag">#${tag}</span>`)
          .join("")
      : "";

  container.innerHTML = `
    <div class="obra-detalle__imagen" data-animar="izquierda">
      <img src="${obra.imagen}" alt="${obra.nombre}" onerror="this.style.display='none'; this.parentElement.innerHTML += '<div style=\'background:#f0ebe5;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:300px;color:#a89585;font-family:var(--font-cuerpo);\'><span style=\'font-size:64px;\'>🖼️</span><span style=\'font-size:16px;margin-top:12px;\'>Sin imagen</span></div>'" />
      ${badgeHTML}
    </div>

    <div class="obra-detalle__info" data-animar="derecha">
      <span class="obra-detalle__categoria">${obra.categoria}</span>
      <h1 class="obra-detalle__nombre">${obra.nombre}</h1>
      <span class="obra-detalle__precio">${obra.precioTexto}</span>
      <p class="obra-detalle__descripcion">${obra.descripcion}</p>

      <span class="obra-detalle__estado ${estadoClass}">${estadoText}</span>

      ${tagsHTML ? `<div class="obra-detalle__tags">${tagsHTML}</div>` : ""}

      <div class="obra-detalle__acciones">
        <button class="obra-detalle__btn-carrito" onclick="agregarObraAlCarrito('${obra.id}')" ${!obra.disponible ? "disabled" : ""}>
          <span>🛒</span> Agregar al carrito
        </button>
        <a href="#" class="obra-detalle__btn-whatsapp" id="btn-wa-detalle" target="_blank">
          <span>💬</span> Comprar por WhatsApp
        </a>
      </div>
    </div>
  `;

  // Configurar WhatsApp
  const waBtn = document.getElementById("btn-wa-detalle");
  if (waBtn) {
    waBtn.href = `https://wa.me/${TALLER.contacto.whatsapp.numero}?text=${encodeURIComponent(
      `Hola, me interesa comprar "${obra.nombre}" (${obra.precioTexto}). ¿Está disponible?`,
    )}`;
  }
}

function cargarRelacionadas(obraActual) {
  const container = document.getElementById("obras-relacionadas-grid");

  // Obtener obras de la misma categoría, excluyendo la actual
  const relacionadas = OBRAS.filter(
    (o) => o.categoria === obraActual.categoria && o.id !== obraActual.id,
  ).slice(0, 4);

  if (relacionadas.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:var(--texto-suave);">No hay obras relacionadas disponibles.</p>`;
    return;
  }

  container.innerHTML = relacionadas
    .map(
      (obra) => `
    <a href="/obra-detalle.html?id=${obra.id}" class="obra-card" data-id="${obra.id}">
      <div class="obra-card__imagen">
        <img src="${obra.imagen}" alt="${obra.nombre}" loading="lazy" onerror="this.src='/assets/img/placeholder.jpg'" />
        ${obra.especial ? `<span class="obra-card__badge obra-card__badge--especial">✦ Especial</span>` : ""}
        ${!obra.disponible ? `<span class="obra-card__badge obra-card__badge--agotado">Agotado</span>` : ""}
      </div>
      <div class="obra-card__info">
        <span class="obra-card__categoria">${obra.categoria}</span>
        <h3 class="obra-card__nombre">${obra.nombre}</h3>
        <span class="obra-card__precio">${obra.precioTexto}</span>
      </div>
    </a>
  `,
    )
    .join("");
}

function mostrarError(mensaje) {
  const container = document.getElementById("obra-detalle-contenido");
  container.innerHTML = `
    <div style="text-align:center; padding:var(--space-2xl);">
      <h2 style="color:var(--color-oxido);">😕 ${mensaje}</h2>
      <p style="color:var(--texto-suave); margin-top:var(--space-sm);">
        <a href="/obras" style="color:var(--color-barro);">← Volver al catálogo</a>
      </p>
    </div>
  `;
}
