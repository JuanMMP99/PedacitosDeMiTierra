/**
 * obra-detalle.js
 * Página de detalle de una obra
 */

// ============================================================
// SEGURO DE EJECUCIÓN ÚNICA
// ============================================================

if (typeof window.__OBRA_DETALLE_INICIALIZADO === "undefined") {
  window.__OBRA_DETALLE_INICIALIZADO = false;
}

if (window.__OBRA_DETALLE_INICIALIZADO) {
  console.log("obra-detalle.js ya está inicializado, saltando...");
} else {
  window.__OBRA_DETALLE_INICIALIZADO = true;
  console.log("obra-detalle.js inicializando...");

  function inicializarDetalle() {
    // 1. Extraer el ID directamente de la URL actual
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");

    console.log("🔍 URL Actual:", window.location.href);
    console.log("🆔 ID detectado:", id);

    if (!id) {
      mostrarError("No se especificó ninguna obra.");
      return;
    }

    // 2. Verificar si la base de datos de obras existe
    if (typeof window.getObraById !== "function") {
      console.warn("⚠️ getObraById no está lista aún. Reintentando en 100ms...");
      setTimeout(inicializarDetalle, 100);
      return;
    }

    // 3. Buscar el producto
    var obra = window.getObraById(id);
    console.log("📦 Obra encontrada en BD:", obra);

    if (!obra) {
      mostrarError("Obra no encontrada en el catálogo.");
      return;
    }

    // 4. Verificar que el contenedor existe
    var container = document.getElementById("obra-detalle-contenido");
    console.log("📦 Contenedor encontrado:", container);

    if (!container) {
      console.error("❌ No se encontró el contenedor #obra-detalle-contenido");
      return;
    }

    // 5. Renderizar el detalle
    renderizarDetalle(obra, container);
    cargarRelacionadas(obra);
  }

  function renderizarDetalle(obra, container) {
    console.log("🎨 Renderizando detalle para:", obra.nombre);

    // Si no se pasó container, intentar obtenerlo
    if (!container) {
      container = document.getElementById("obra-detalle-contenido");
    }

    if (!container) {
      console.error("❌ Contenedor no disponible para renderizar");
      return;
    }

    // Actualizar título de página
    document.title = obra.nombre + " | Taller Pedacitos de Mi Tierra";

    var estadoClass = obra.disponible
      ? "obra-detalle__estado--disponible"
      : "obra-detalle__estado--agotado";
    var estadoText = obra.disponible ? "Disponible" : "Agotado";

    var badgeHTML = "";
    if (obra.especial) {
      badgeHTML =
        '<span class="obra-detalle__badge obra-detalle__badge--especial">✦ Especial</span>';
    }
    if (!obra.disponible) {
      badgeHTML =
        '<span class="obra-detalle__badge obra-detalle__badge--agotado">Agotado</span>';
    }

    var tagsHTML = "";
    if (obra.tags && obra.tags.length > 0) {
      for (var i = 0; i < obra.tags.length; i++) {
        tagsHTML +=
          '<span class="obra-detalle__tag">#' + obra.tags[i] + "</span>";
      }
    }

    var disabledAttr = obra.disponible ? "" : "disabled";
    var imagenSrc = obra.imagen || "/assets/img/PULPO.png";

    // Construir el HTML del detalle
    var html = `
      <div class="obra-detalle__imagen" data-animar="izquierda">
        <img src="${imagenSrc}" alt="${obra.nombre}" onerror="this.style.display='none'; this.parentElement.innerHTML += '<div style=\\'background:#f0ebe5;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:300px;color:#a89585;font-family:var(--font-cuerpo);\\'><span style=\\'font-size:64px;\\'>🖼️</span><span style=\\'font-size:16px;margin-top:12px;\\'>Sin imagen</span></div>'">
        ${badgeHTML}
      </div>

      <div class="obra-detalle__info" data-animar="derecha">
        <span class="obra-detalle__categoria">${obra.categoria}</span>
        <h1 class="obra-detalle__nombre">${obra.nombre}</h1>
        <span class="obra-detalle__precio">${obra.precioTexto}</span>
        <p class="obra-detalle__descripcion">${obra.descripcion}</p>

        <span class="obra-detalle__estado ${estadoClass}">${estadoText}</span>

        ${tagsHTML ? '<div class="obra-detalle__tags">' + tagsHTML + "</div>" : ""}

        <div class="obra-detalle__acciones">
          <button class="obra-detalle__btn-carrito" onclick="window.agregarObraAlCarrito('${obra.id}')" ${disabledAttr}>
            <span>🛒</span> Agregar al carrito
          </button>
          <a href="#" class="obra-detalle__btn-whatsapp" id="btn-wa-detalle" target="_blank">
            <span>💬</span> Comprar por WhatsApp
          </a>
        </div>
      </div>
    `;

    console.log("📝 HTML generado, longitud:", html.length);
    container.innerHTML = html;
    console.log("✅ Detalle renderizado correctamente");

    // Configurar WhatsApp
    var waBtn = document.getElementById("btn-wa-detalle");
    if (waBtn && typeof TALLER !== "undefined") {
      waBtn.href =
        "https://wa.me/" +
        TALLER.contacto.whatsapp.numero +
        "?text=" +
        encodeURIComponent(
          'Hola, me interesa comprar "' +
            obra.nombre +
            '" (' +
            obra.precioTexto +
            "). ¿Está disponible?"
        );
    }

    // Forzar animaciones
    var animElements = container.querySelectorAll("[data-animar]");
    for (var i = 0; i < animElements.length; i++) {
      animElements[i].classList.add("en-vista");
    }
  }

  function cargarRelacionadas(obraActual) {
    var container = document.getElementById("obras-relacionadas-grid");
    if (!container) {
      console.warn("⚠️ No se encontró el contenedor de obras relacionadas");
      return;
    }

    // Obtener OBRAS desde la variable global de obras.js
    var todasLasObras = window.OBRAS || [];

    // Si no está disponible, intentar obtener desde la función
    if (todasLasObras.length === 0 && typeof window.getObras === "function") {
      todasLasObras = window.getObras();
    }

    console.log("Todas las obras disponibles:", todasLasObras.length);

    if (todasLasObras.length === 0) {
      container.innerHTML =
        '<p style="text-align:center; color:var(--texto-suave);">No hay obras relacionadas disponibles.</p>';
      return;
    }

    // Obtener obras de la misma categoría, excluyendo la actual
    var relacionadas = [];
    for (var i = 0; i < todasLasObras.length; i++) {
      if (
        todasLasObras[i].categoria === obraActual.categoria &&
        todasLasObras[i].id !== obraActual.id
      ) {
        relacionadas.push(todasLasObras[i]);
      }
    }
    relacionadas = relacionadas.slice(0, 4);

    console.log("Obras relacionadas encontradas:", relacionadas.length);

    if (relacionadas.length === 0) {
      container.innerHTML =
        '<p style="text-align:center; color:var(--texto-suave);">No hay obras relacionadas disponibles.</p>';
      return;
    }

    var html = "";
    for (var i = 0; i < relacionadas.length; i++) {
      var obra = relacionadas[i];
      var badgeHTML = "";
      if (obra.especial) {
        badgeHTML =
          '<span class="obra-card__badge obra-card__badge--especial">✦ Especial</span>';
      }
      if (!obra.disponible) {
        badgeHTML =
          '<span class="obra-card__badge obra-card__badge--agotado">Agotado</span>';
      }

      var imgSrc = obra.imagen || "/assets/img/PULPO.png";

      html +=
        '<a href="/obra-detalle.html?id=' +
        obra.id +
        '" class="obra-card" data-id="' +
        obra.id +
        '">';
      html += '  <div class="obra-card__imagen">';
      html +=
        '    <img src="' +
        imgSrc +
        '" alt="' +
        obra.nombre +
        '" loading="lazy" onerror="this.style.display=\'none\'; this.parentElement.innerHTML += \'<div style=\\\'background:#f0ebe5;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:150px;color:#a89585;font-family:var(--font-cuerpo);font-size:12px;\\\'><span style=\\\'font-size:32px;\\\'>🖼️</span><span>Sin imagen</span></div>\'" />';
      html += badgeHTML;
      html += "  </div>";
      html += '  <div class="obra-card__info">';
      html +=
        '    <span class="obra-card__categoria">' + obra.categoria + "</span>";
      html += '    <h3 class="obra-card__nombre">' + obra.nombre + "</h3>";
      html +=
        '    <span class="obra-card__precio">' + obra.precioTexto + "</span>";
      html += "  </div>";
      html += "</a>";
    }
    container.innerHTML = html;
    console.log("✅ Obras relacionadas renderizadas");
  }

  function mostrarError(mensaje) {
    var container = document.getElementById("obra-detalle-contenido");
    if (!container) return;
    container.innerHTML = `
      <div style="text-align:center; padding:var(--space-2xl); grid-column: 1 / -1;">
        <h2 style="color:var(--color-oxido);">😕 ${mensaje}</h2>
        <p style="color:var(--texto-suave); margin-top:var(--space-sm);">
          <a href="/obras" style="color:var(--color-barro); text-decoration:underline;">← Volver al catálogo</a>
        </p>
      </div>
    `;
  }

  // ============================================================
  // EJECUTAR CUANDO EL DOM ESTÉ LISTO
  // ============================================================

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarDetalle);
  } else {
    inicializarDetalle();
  }
}