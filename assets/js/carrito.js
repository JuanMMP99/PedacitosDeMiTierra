/**
 * carrito.js
 * Lógica del carrito de compras
 * Utiliza el carrito de obras.js y lo extiende
 */

// ============================================================
// SEGURO DE EJECUCIÓN ÚNICA
// ============================================================

if (typeof window.__CARRITO_INICIALIZADO === "undefined") {
  window.__CARRITO_INICIALIZADO = false;
}

if (window.__CARRITO_INICIALIZADO) {
  console.log("carrito.js ya está inicializado, saltando...");
} else {
  window.__CARRITO_INICIALIZADO = true;
  console.log("carrito.js inicializando...");

  // ============================================================
  // FUNCIONES DEL CARRITO
  // ============================================================

  function obtenerCarrito() {
    try {
      var data = localStorage.getItem("carrito_obras");
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {}
    return [];
  }

  function guardarCarrito(items) {
    try {
      localStorage.setItem("carrito_obras", JSON.stringify(items));
    } catch (e) {}
  }

  function actualizarBadgeCarrito() {
    var items = obtenerCarrito();
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      total += items[i].cantidad || 0;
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
    return total;
  }

  function agregarAlCarrito(id) {
    var obra = window.getObraById(id);
    if (!obra || !obra.disponible) return;

    var items = obtenerCarrito();
    var existente = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) {
        existente = items[i];
        break;
      }
    }

    if (existente) {
      existente.cantidad = (existente.cantidad || 0) + 1;
    } else {
      items.push({
        id: obra.id,
        nombre: obra.nombre,
        precio: obra.precio,
        precioTexto: obra.precioTexto,
        imagen: obra.imagen,
        categoria: obra.categoria,
        cantidad: 1
      });
    }

    guardarCarrito(items);
    actualizarBadgeCarrito();
    mostrarMensaje(obra.nombre + " agregada al carrito");
  }

  function eliminarDelCarrito(id) {
    var items = obtenerCarrito();
    var nuevoItems = [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].id !== id) {
        nuevoItems.push(items[i]);
      }
    }
    guardarCarrito(nuevoItems);
    actualizarBadgeCarrito();
    renderizarCarrito();
    mostrarMensaje("Obra eliminada del carrito");
  }

  function actualizarCantidad(id, cambio) {
    var items = obtenerCarrito();
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) {
        var nuevaCantidad = (items[i].cantidad || 0) + cambio;
        if (nuevaCantidad <= 0) {
          eliminarDelCarrito(id);
          return;
        }
        items[i].cantidad = nuevaCantidad;
        break;
      }
    }
    guardarCarrito(items);
    actualizarBadgeCarrito();
    renderizarCarrito();
  }

  function vaciarCarritoCompleto() {
    if (confirm("¿Estás seguro de que deseas vaciar el carrito?")) {
      guardarCarrito([]);
      actualizarBadgeCarrito();
      renderizarCarrito();
      mostrarMensaje("Carrito vaciado");
    }
  }

  function obtenerTotalCarrito() {
    var items = obtenerCarrito();
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      total += (items[i].precio || 0) * (items[i].cantidad || 0);
    }
    return total;
  }

  function obtenerCantidadTotal() {
    var items = obtenerCarrito();
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      total += items[i].cantidad || 0;
    }
    return total;
  }

  // ============================================================
  // RENDERIZADO DEL CARRITO
  // ============================================================

  function renderizarCarrito() {
    var tbody = document.getElementById("carrito-items");
    if (!tbody) return;

    var items = obtenerCarrito();

    if (items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="carrito__vacio">
            <div class="carrito__vacio-contenido">
              <span class="carrito__vacio-icono">🛒</span>
              <h3>Tu carrito está vacío</h3>
              <p>Explora nuestras obras y llévate un pedacito de Oaxaca</p>
              <a href="/obras" class="boton boton--primario">Ver obras</a>
            </div>
          </td>
        </tr>
      `;
      actualizarResumen();
      return;
    }

    var html = "";
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var subtotal = (item.precio || 0) * (item.cantidad || 0);
      var imgSrc = item.imagen || "/assets/img/PULPO.png";

      html += `
        <tr data-id="${item.id}">
          <td>
            <div class="carrito__producto">
              <div class="carrito__producto-imagen">
                <img src="${imgSrc}" alt="${item.nombre}" onerror="this.src='/assets/img/PULPO.png'">
              </div>
              <div>
                <span class="carrito__producto-nombre">${item.nombre}</span>
                <span class="carrito__producto-categoria">${item.categoria || ""}</span>
              </div>
            </div>
          </td>
          <td class="carrito__precio">${item.precioTexto || "$" + (item.precio || 0) + " MXN"}</td>
          <td>
            <div class="carrito__cantidad-control">
              <button class="carrito__cantidad-btn" onclick="window.cambiarCantidadCarrito('${item.id}', -1)">−</button>
              <span class="carrito__cantidad-valor">${item.cantidad || 0}</span>
              <button class="carrito__cantidad-btn" onclick="window.cambiarCantidadCarrito('${item.id}', 1)">+</button>
            </div>
          </td>
          <td class="carrito__precio">$${subtotal.toFixed(2)} MXN</td>
          <td>
            <button class="carrito__eliminar" onclick="window.eliminarDelCarrito('${item.id}')" title="Eliminar">
              ✕
            </button>
          </td>
        </tr>
      `;
    }

    tbody.innerHTML = html;
    actualizarResumen();
  }

  function actualizarResumen() {
    var items = obtenerCarrito();
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      total += (items[i].precio || 0) * (items[i].cantidad || 0);
    }

    var subtotalEl = document.getElementById("carrito-subtotal");
    var totalEl = document.getElementById("carrito-total");

    if (subtotalEl) {
      subtotalEl.textContent = "$" + total.toFixed(2) + " MXN";
    }
    if (totalEl) {
      totalEl.innerHTML = "<strong>$" + total.toFixed(2) + " MXN</strong>";
    }
  }

  // ============================================================
  // CHECKOUT - WHATSAPP
  // ============================================================

  function generarMensajeWhatsApp() {
    var items = obtenerCarrito();
    if (items.length === 0) return "";

    var mensaje = "🛒 *NUEVO PEDIDO - Taller Pedacitos de Mi Tierra* 🛒\n\n";
    mensaje += "*DETALLE DEL PEDIDO:*\n";
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━\n\n";

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var subtotal = (item.precio || 0) * (item.cantidad || 0);
      mensaje += "*" + (i + 1) + ".* " + item.nombre + "\n";
      mensaje += "   Cantidad: " + (item.cantidad || 0) + "\n";
      mensaje += "   Precio unitario: " + (item.precioTexto || "$" + (item.precio || 0) + " MXN") + "\n";
      mensaje += "   Subtotal: $" + subtotal.toFixed(2) + " MXN\n\n";
    }

    var total = obtenerTotalCarrito();
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━\n";
    mensaje += "*TOTAL DE PRODUCTOS:* " + obtenerCantidadTotal() + "\n";
    mensaje += "*TOTAL A PAGAR:* $" + total.toFixed(2) + " MXN\n";
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━\n\n";
    mensaje += "*DATOS DEL CLIENTE:*\n";
    mensaje += "Por favor, proporcione sus datos para continuar:\n";
    mensaje += "  • Nombre completo:\n";
    mensaje += "  • Dirección de envío:\n";
    mensaje += "  • Teléfono de contacto:\n\n";
    mensaje += "*¡Gracias por tu compra!*";

    return mensaje;
  }

  function checkoutCarrito() {
    var items = obtenerCarrito();
    if (items.length === 0) {
      mostrarMensaje("No hay obras en el carrito", "warning");
      return;
    }

    var mensaje = generarMensajeWhatsApp();
    var numero = TALLER.contacto.whatsapp.numero;
    var url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
    window.open(url, "_blank");
  }

  // ============================================================
  // NOTIFICACIONES
  // ============================================================

  function mostrarMensaje(mensaje, tipo) {
    tipo = tipo || "success";
    var bgColor = tipo === "success" ? "var(--color-verde)" : "var(--color-oxido)";

    var notificacion = document.createElement("div");
    notificacion.textContent = mensaje;
    notificacion.style.cssText =
      "position:fixed;bottom:100px;left:50%;transform:translateX(-50%);" +
      "background:" + bgColor + ";color:white;padding:12px 24px;" +
      "border-radius:var(--radio-md);font-family:var(--font-cuerpo);font-weight:500;" +
      "z-index:999;box-shadow:var(--sombra-fuerte);";

    document.body.appendChild(notificacion);

    setTimeout(function() {
      notificacion.style.opacity = "0";
      notificacion.style.transition = "all 0.3s ease";
      setTimeout(function() {
        notificacion.remove();
      }, 300);
    }, 2500);
  }

  // ============================================================
  // INICIALIZACIÓN
  // ============================================================

  function inicializarCarrito() {
    console.log("🛒 Inicializando carrito...");

    // Esperar a que obras.js esté listo
    if (typeof window.getObraById !== "function") {
      console.warn("⚠️ getObraById no está lista. Reintentando en 100ms...");
      setTimeout(inicializarCarrito, 100);
      return;
    }

    // Exponer funciones globalmente
    window.agregarAlCarrito = agregarAlCarrito;
    window.eliminarDelCarrito = eliminarDelCarrito;
    window.cambiarCantidadCarrito = actualizarCantidad;
    window.vaciarCarritoCompleto = vaciarCarritoCompleto;
    window.checkoutCarrito = checkoutCarrito;
    window.obtenerCarrito = obtenerCarrito;
    window.obtenerTotalCarrito = obtenerTotalCarrito;

    // Actualizar badge
    actualizarBadgeCarrito();

    // Renderizar carrito si estamos en la página del carrito
    if (document.getElementById("carrito-items")) {
      renderizarCarrito();
    }

    console.log("✅ Carrito inicializado correctamente");
  }

  // ============================================================
  // EJECUTAR CUANDO EL DOM ESTÉ LISTO
  // ============================================================

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarCarrito);
  } else {
    inicializarCarrito();
  }
}