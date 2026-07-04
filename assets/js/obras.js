/**
 * obras.js
 * Catálogo de obras del Taller Pedacitos de Mi Tierra
 * Versión optimizada - ejecución única
 */

// ============================================================
// SEGURO DE EJECUCIÓN ÚNICA
// ============================================================

if (typeof window.__OBRAS_INICIALIZADO === "undefined") {
  window.__OBRAS_INICIALIZADO = false;
}

if (window.__OBRAS_INICIALIZADO) {
} else {
  window.__OBRAS_INICIALIZADO = true;

  // ============================================================
  // BASE DE DATOS DE OBRAS (usando imágenes existentes)
  // ============================================================

  var OBRAS = [
    // ── ALBRIJES ──
    {
      id: "alebrije-001",
      categoria: "alebrijes",
      nombre: "Alebrije Venado",
      descripcion:
        "Alebrije tallado en madera de copal, pintado a mano con motivos tradicionales.",
      precio: 1250,
      precioTexto: "$1,250 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: false,
      tags: ["alebrije", "venado", "copal", "artesanal"],
    },
    {
      id: "alebrije-002",
      categoria: "alebrijes",
      nombre: "Alebrije Jaguar",
      descripcion:
        "Majestuoso jaguar tallado en copal con detalles pintados a mano.",
      precio: 1800,
      precioTexto: "$1,800 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: true,
      tags: ["alebrije", "jaguar", "copal", "artesanal"],
    },
    {
      id: "alebrije-003",
      categoria: "alebrijes",
      nombre: "Alebrije Águila",
      descripcion:
        "Águila real tallada en madera de copal, símbolo de fuerza y libertad.",
      precio: 1500,
      precioTexto: "$1,500 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: false,
      especial: false,
      tags: ["alebrije", "aguila", "copal", "artesanal"],
    },
    {
      id: "alebrije-004",
      categoria: "alebrijes",
      nombre: "Alebrije Coyote",
      descripcion: "Coyote tallado y pintado a mano con colores vibrantes.",
      precio: 1100,
      precioTexto: "$1,100 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: false,
      tags: ["alebrije", "coyote", "copal", "artesanal"],
    },

    // ── FIGURAS ──
    {
      id: "figura-001",
      categoria: "figuras",
      nombre: "Figura de Toro",
      descripcion: "Toro tallado en madera de copal con acabado natural.",
      precio: 850,
      precioTexto: "$850 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: false,
      tags: ["figura", "toro", "copal", "natural"],
    },
    {
      id: "figura-002",
      categoria: "figuras",
      nombre: "Figura de Venado",
      descripcion: "Venado tallado en copal con decoración zapoteca.",
      precio: 950,
      precioTexto: "$950 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: false,
      tags: ["figura", "venado", "copal", "zapoteca"],
    },
    {
      id: "figura-003",
      categoria: "figuras",
      nombre: "Figura de Cactus",
      descripcion: "Cactus de copal con flores pintadas a mano.",
      precio: 780,
      precioTexto: "$780 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: false,
      tags: ["figura", "cactus", "copal", "decoracion"],
    },

    // ── DECORACIÓN ──
    {
      id: "deco-001",
      categoria: "decoracion",
      nombre: "Máscara de Madera",
      descripcion: "Máscara tallada en copal con pintura tradicional zapoteca.",
      precio: 650,
      precioTexto: "$650 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: false,
      tags: ["mascara", "decoracion", "copal", "zapoteca"],
    },
    {
      id: "deco-002",
      categoria: "decoracion",
      nombre: "Plato Decorativo",
      descripcion: "Plato de madera de copal decorado con patrones zapotecos.",
      precio: 450,
      precioTexto: "$450 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: false,
      tags: ["plato", "decoracion", "copal", "zapoteca"],
    },

    // ── PIEZAS ESPECIALES ──
    {
      id: "especial-001",
      categoria: "especiales",
      nombre: "Alebrije Dragón (Edición Limitada)",
      descripcion:
        "Alebrije dragón tallado en copal, pieza única de edición limitada.",
      precio: 3500,
      precioTexto: "$3,500 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: true,
      tags: ["alebrije", "dragon", "edicion-limitada", "especial"],
    },
    {
      id: "especial-002",
      categoria: "especiales",
      nombre: "Figura de Sirena (Gran Formato)",
      descripcion: "Sirena tallada en copal de gran formato, pieza única.",
      precio: 4200,
      precioTexto: "$4,200 MXN",
      imagen: "/assets/img/PULPO.png",
      disponible: true,
      especial: true,
      tags: ["figura", "sirena", "gran-formato", "especial"],
    },
  ];

  // ============================================================
  // FUNCIONES DEL CATÁLOGO
  // ============================================================

  var obrasFiltradas = [];
  var obrasPorPagina = 8;
  var paginaActual = 1;
  var filtroActual = "todos";
  var busquedaActual = "";
  var ordenActual = "default";

  // Cache para evitar recálculos
  var obrasCache = [];
  var cacheKey = "";

  function getObras() {
    return OBRAS;
  }

  function getObraById(id) {
    for (var i = 0; i < OBRAS.length; i++) {
      if (OBRAS[i].id === id) {
        return OBRAS[i];
      }
    }
    return null;
  }

  function obtenerObrasFiltradas() {
    var key = filtroActual + "|" + busquedaActual + "|" + ordenActual;
    if (key === cacheKey && obrasCache.length > 0) {
      return obrasCache;
    }

    var resultado = OBRAS.slice();

    if (filtroActual !== "todos") {
      resultado = resultado.filter(function (o) {
        return o.categoria === filtroActual;
      });
    }

    if (busquedaActual.trim()) {
      var q = busquedaActual.toLowerCase().trim();
      resultado = resultado.filter(function (o) {
        var coincide =
          o.nombre.toLowerCase().includes(q) ||
          o.descripcion.toLowerCase().includes(q);
        if (!coincide && o.tags) {
          for (var t = 0; t < o.tags.length; t++) {
            if (o.tags[t].toLowerCase().includes(q)) {
              coincide = true;
              break;
            }
          }
        }
        return coincide;
      });
    }

    // Ordenar
    if (ordenActual === "price-asc") {
      resultado.sort(function (a, b) {
        return a.precio - b.precio;
      });
    } else if (ordenActual === "price-desc") {
      resultado.sort(function (a, b) {
        return b.precio - a.precio;
      });
    } else if (ordenActual === "name") {
      resultado.sort(function (a, b) {
        return a.nombre.localeCompare(b.nombre);
      });
    } else {
      resultado.sort(function (a, b) {
        if (a.especial && !b.especial) return -1;
        if (!a.especial && b.especial) return 1;
        if (a.disponible && !b.disponible) return -1;
        if (!a.disponible && b.disponible) return 1;
        return 0;
      });
    }

    obrasCache = resultado;
    cacheKey = key;
    return resultado;
  }

  // ============================================================
  // RENDERIZADO
  // ============================================================

  function renderizarObras() {
    var grid = document.getElementById("obras-grid");
    var contador = document.querySelector("[data-obras-contador]");
    var vacia = document.getElementById("obras-vacia");
    var cargarWrap = document.getElementById("obras-cargar");

    if (!grid) return;

    obrasFiltradas = obtenerObrasFiltradas();
    var total = obrasFiltradas.length;
    var fin = Math.min(paginaActual * obrasPorPagina, total);
    var obrasAMostrar = obrasFiltradas.slice(0, fin);

    if (contador) {
      contador.textContent =
        "Mostrando " + obrasAMostrar.length + " de " + total + " obras";
    }

    if (total === 0) {
      grid.innerHTML = "";
      if (vacia) vacia.classList.add("visible");
      if (cargarWrap) cargarWrap.classList.add("hidden");
      return;
    }

    if (vacia) vacia.classList.remove("visible");

    var html = "";
    for (var i = 0; i < obrasAMostrar.length; i++) {
      var obra = obrasAMostrar[i];
      var badgeHTML = "";
      if (obra.especial) {
        badgeHTML =
          '<span class="obra-card__badge obra-card__badge--especial">✦ Especial</span>';
      }
      if (!obra.disponible) {
        badgeHTML =
          '<span class="obra-card__badge obra-card__badge--agotado">Agotado</span>';
      }
      var disabledAttr = obra.disponible
        ? ""
        : 'disabled style="opacity:0.5;cursor:not-allowed;"';
      var estadoTexto = obra.disponible ? "Disponible" : "Agotado";

      // ⚠️ ESTA ES LA LÍNEA CLAVE - Asegúrate que tenga ?id=
      //  Por esto (Ruta relativa, removiendo el primer "/")
      html +=
        '<a href="obra-detalle?id=' +
        obra.id +
        '" class="obra-card" data-id="' +
        obra.id +
        '" role="listitem">';

      html += '  <div class="obra-card__imagen">';
      html +=
        '    <img src="' +
        obra.imagen +
        '" alt="' +
        obra.nombre +
        "\" loading=\"lazy\" onerror=\"this.style.display='none'; this.parentElement.innerHTML += '<div style=\\'background:#f0ebe5;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:200px;color:#a89585;font-family:var(--font-cuerpo);\\'><span style=\\'font-size:48px;\\'>🖼️</span><span style=\\'font-size:14px;margin-top:8px;\\'>Sin imagen</span></div>'\" />";
      html += badgeHTML;
      html += "  </div>";
      html += '  <div class="obra-card__info">';
      html +=
        '    <span class="obra-card__categoria">' + obra.categoria + "</span>";
      html += '    <h3 class="obra-card__nombre">' + obra.nombre + "</h3>";
      html +=
        '    <span class="obra-card__precio">' + obra.precioTexto + "</span>";
      html += '    <div class="obra-card__acciones">';
      html +=
        '      <span style="font-size:var(--fs-cuerpo-sm); color:var(--texto-suave);">' +
        estadoTexto +
        "</span>";
      html +=
        '      <button class="obra-card__btn-carrito" onclick="event.preventDefault(); event.stopPropagation(); agregarObraAlCarrito(\'' +
        obra.id +
        "')\" " +
        disabledAttr +
        ">";
      html += "        <span>🛒</span> Agregar";
      html += "      </button>";
      html += "    </div>";
      html += "  </div>";
      html += "</a>";
    }
    grid.innerHTML = html;

    if (cargarWrap) {
      if (fin >= total) {
        cargarWrap.classList.add("hidden");
      } else {
        cargarWrap.classList.remove("hidden");
      }
    }
  }

  function cargarMasObras() {
    paginaActual++;
    renderizarObras();
  }

  // ============================================================
  // CARRITO
  // ============================================================

  var carritoObras = [];

  function agregarObraAlCarrito(id) {
    var obra = getObraById(id);
    if (!obra || !obra.disponible) return;

    var existente = null;
    for (var i = 0; i < carritoObras.length; i++) {
      if (carritoObras[i].id === id) {
        existente = carritoObras[i];
        break;
      }
    }

    if (existente) {
      existente.cantidad++;
    } else {
      carritoObras.push({
        id: obra.id,
        nombre: obra.nombre,
        precio: obra.precio,
        precioTexto: obra.precioTexto,
        imagen: obra.imagen,
        cantidad: 1,
      });
    }

    actualizarBadgeCarrito();
    mostrarMensaje(obra.nombre + " agregada al carrito");
  }

  function actualizarBadgeCarrito() {
    var total = 0;
    for (var i = 0; i < carritoObras.length; i++) {
      total += carritoObras[i].cantidad;
    }
    var badges = document.querySelectorAll("[data-carrito-badge]");
    for (var j = 0; j < badges.length; j++) {
      var badge = badges[j];
      badge.textContent = total;
      if (total > 0) {
        badge.classList.add("visible");
      } else {
        badge.classList.remove("visible");
      }
    }

    try {
      localStorage.setItem("carrito_obras", JSON.stringify(carritoObras));
    } catch (e) {}
  }

  function cargarCarritoDesdeStorage() {
    try {
      var data = localStorage.getItem("carrito_obras");
      if (data) {
        carritoObras = JSON.parse(data);
        actualizarBadgeCarrito();
      }
    } catch (e) {}
  }

  function mostrarMensaje(mensaje) {
    var notificacion = document.createElement("div");
    notificacion.textContent = mensaje;
    notificacion.style.cssText =
      "position:fixed;bottom:100px;left:50%;transform:translateX(-50%);" +
      "background:var(--color-verde);color:white;padding:12px 24px;" +
      "border-radius:var(--radio-md);font-family:var(--font-cuerpo);font-weight:500;" +
      "z-index:999;box-shadow:var(--sombra-fuerte);";
    document.body.appendChild(notificacion);
    setTimeout(function () {
      notificacion.style.opacity = "0";
      notificacion.style.transition = "all 0.3s ease";
      setTimeout(function () {
        notificacion.remove();
      }, 300);
    }, 2500);
  }

  // ============================================================
  // INICIALIZACIÓN
  // ============================================================

  function inicializar() {
    cargarCarritoDesdeStorage();
    renderizarObras();

    // Filtros - event delegation
    var filtrosContainer = document.querySelector(".obras-filtros__categorias");
    if (filtrosContainer) {
      filtrosContainer.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filtro]");
        if (!btn) return;
        var allBtns = filtrosContainer.querySelectorAll("[data-filtro]");
        for (var b = 0; b < allBtns.length; b++) {
          allBtns[b].classList.remove("activo");
        }
        btn.classList.add("activo");
        filtroActual = btn.dataset.filtro;
        paginaActual = 1;
        obrasCache = [];
        cacheKey = "";
        renderizarObras();
      });
    }

    // Búsqueda con debounce
    var busquedaInput = document.getElementById("busqueda-obras");
    if (busquedaInput) {
      var timeoutId = null;
      busquedaInput.addEventListener("input", function () {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(function () {
          busquedaActual = busquedaInput.value;
          paginaActual = 1;
          obrasCache = [];
          cacheKey = "";
          renderizarObras();
          timeoutId = null;
        }, 400);
      });
    }

    // Ordenamiento
    var ordenSelect = document.getElementById("ordenar-obras");
    if (ordenSelect) {
      ordenSelect.addEventListener("change", function (e) {
        ordenActual = e.target.value;
        paginaActual = 1;
        obrasCache = [];
        cacheKey = "";
        renderizarObras();
      });
    }

    // Cargar más
    var cargarBtn = document.getElementById("cargar-mas-btn");
    if (cargarBtn) {
      cargarBtn.addEventListener("click", cargarMasObras);
    }

    actualizarBadgeCarrito();
  }

  // ============================================================
  // EJECUTAR CUANDO EL DOM ESTÉ LISTO
  // ============================================================

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializar);
  } else {
    inicializar();
  }

  // Exponer funciones globales
  window.getObraById = getObraById;
  window.agregarObraAlCarrito = agregarObraAlCarrito;
  window.cargarMasObras = cargarMasObras;

  console.log("obras.js inicializado correctamente.");
  // Exponer OBRAS globalmente para que obra-detalle.js pueda acceder
  window.OBRAS = OBRAS;
  window.getObras = getObras;
}
