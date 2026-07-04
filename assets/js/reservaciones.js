/**
 * reservaciones.js
 * ─────────────────────────────────────────────
 * Lógica completa del formulario de reservación:
 *  - Fecha mínima dinámica (+2 días desde hoy, desde TALLER.visitas.diasAnticipacion)
 *  - Validación campo por campo
 *  - Selector visual de tipo de visita (sync con las tarjetas de experiencia)
 *  - Envío por WhatsApp con mensaje pre-llenado desde TALLER.visitas.mensajeWhatsapp
 *  - Estado de éxito tras el envío
 */

document.addEventListener("DOMContentLoaded", () => {
  inicializarFechaMinima();
  inicializarSelectorTipoVisita();
  inicializarFormulario();
  inicializarTarjetasExperiencia();
});

/* ===== FECHA MÍNIMA ===== */
function inicializarFechaMinima() {
  const inputFecha = document.querySelector("[data-fecha-reservacion]");
  if (!inputFecha || typeof TALLER === "undefined") return;

  const dias = TALLER.visitas.diasAnticipacion ?? 2;
  const hoy = new Date();
  hoy.setDate(hoy.getDate() + dias);

  // Formato YYYY-MM-DD requerido por input[type=date]
  const anio  = hoy.getFullYear();
  const mes   = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia   = String(hoy.getDate()).padStart(2, "0");
  inputFecha.setAttribute("min", `${anio}-${mes}-${dia}`);
}

/* ===== SELECTOR VISUAL DE TIPO DE VISITA ===== */
function inicializarSelectorTipoVisita() {
  // Sincroniza el click en las TARJETAS grandes (sección de experiencias)
  // con los radio buttons del formulario — si el usuario elige desde arriba,
  // el formulario ya viene pre-seleccionado.
  const tarjetas = document.querySelectorAll("[data-experiencia-id]");
  tarjetas.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
      const id = tarjeta.getAttribute("data-experiencia-id");

      // Marcar tarjeta visualmente
      tarjetas.forEach((t) => t.classList.remove("seleccionada"));
      tarjeta.classList.add("seleccionada");

      // Marcar radio correspondiente en el formulario
      const radio = document.querySelector(`input[name="tipo_visita"][value="${id}"]`);
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event("change", { bubbles: true }));
      }

      // Scroll suave hasta el formulario si el usuario hizo click en la tarjeta
      const formulario = document.querySelector("#formulario-reservacion");
      if (formulario) {
        setTimeout(() => formulario.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
      }
    });
  });

  // Sincroniza en sentido inverso: radio → tarjeta
  const radios = document.querySelectorAll('input[name="tipo_visita"]');
  radios.forEach((radio) => {
    radio.addEventListener("change", () => {
      tarjetas.forEach((t) => {
        const esEsta = t.getAttribute("data-experiencia-id") === radio.value;
        t.classList.toggle("seleccionada", esEsta);
      });
    });
  });
}

/* ===== VALIDACIÓN Y ENVÍO ===== */
function inicializarFormulario() {
  const form = document.querySelector("[data-reservacion-form]");
  if (!form) return;

  // Validación en tiempo real al salir de cada campo
  form.querySelectorAll(".form-input, .form-select, .form-textarea").forEach((campo) => {
    campo.addEventListener("blur", () => validarCampo(campo));
    campo.addEventListener("input",  () => {
      if (campo.classList.contains("error")) validarCampo(campo);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validarFormularioCompleto(form)) return;
    enviarPorWhatsApp(form);
  });
}

function validarCampo(campo) {
  const errorEl = campo.parentElement.querySelector(".form-error");
  let mensajeError = "";

  if (campo.hasAttribute("required") && !campo.value.trim()) {
    mensajeError = "Este campo es obligatorio.";
  } else if (campo.type === "email" && campo.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value)) {
    mensajeError = "Ingresa un correo electrónico válido.";
  } else if (campo.type === "tel" && campo.value && !/^\+?[\d\s\-()]{7,}$/.test(campo.value)) {
    mensajeError = "Ingresa un número de teléfono válido.";
  } else if (campo.type === "date" && campo.value) {
    const seleccionada = new Date(campo.value + "T00:00:00");
    const minima       = new Date(campo.getAttribute("min") + "T00:00:00");
    if (seleccionada < minima) {
      const dias = TALLER.visitas.diasAnticipacion ?? 2;
      mensajeError = `La fecha debe ser al menos ${dias} días a partir de hoy.`;
    }
  }

  const esValido = !mensajeError;
  campo.classList.toggle("error", !esValido);
  if (errorEl) {
    errorEl.textContent = mensajeError;
    errorEl.classList.toggle("visible", !esValido);
  }
  return esValido;
}

function validarFormularioCompleto(form) {
  let todosValidos = true;

  form.querySelectorAll(".form-input, .form-select, .form-textarea").forEach((campo) => {
    if (!validarCampo(campo)) todosValidos = false;
  });

  // Validar que haya un tipo de visita seleccionado
  const tipoSeleccionado = form.querySelector('input[name="tipo_visita"]:checked');
  const tipoError = form.querySelector("[data-error-tipo-visita]");
  if (!tipoSeleccionado) {
    if (tipoError) {
      tipoError.textContent = "Selecciona un tipo de visita.";
      tipoError.classList.add("visible");
    }
    todosValidos = false;
  } else {
    if (tipoError) tipoError.classList.remove("visible");
  }

  return todosValidos;
}

function enviarPorWhatsApp(form) {
  const idioma = (typeof I18N !== "undefined" && I18N.idiomaActual()) || "es";

  // Etiquetas de tipo de visita para el mensaje
  const tipoSeleccionado = form.querySelector('input[name="tipo_visita"]:checked');
  const experiencia = TALLER.visitas.experiencias.find(
    (e) => e.id === (tipoSeleccionado?.value || "")
  );
  const tipoLabel = experiencia ? experiencia[idioma]?.titulo : tipoSeleccionado?.value || "—";

  // Formatear fecha para lectura humana
  const fechaRaw  = form.querySelector("[data-fecha-reservacion]")?.value || "";
  const fechaObj  = fechaRaw ? new Date(fechaRaw + "T00:00:00") : null;
  const opcionFecha = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  const fechaDisplay = fechaObj
    ? fechaObj.toLocaleDateString(idioma === "es" ? "es-MX" : "en-US", opcionFecha)
    : fechaRaw;

  const datos = {
    nombre:     form.querySelector("[name='nombre']")?.value.trim()    || "—",
    correo:     form.querySelector("[name='correo']")?.value.trim()    || "—",
    telefono:   form.querySelector("[name='telefono']")?.value.trim()  || "—",
    fecha:      fechaDisplay,
    hora:       form.querySelector("[name='hora']")?.value             || "—",
    personas:   form.querySelector("[name='personas']")?.value.trim()  || "—",
    tipoVisita: tipoLabel,
    mensaje:    form.querySelector("[name='mensaje']")?.value.trim()   || "",
  };

  const mensaje = TALLER.visitas.mensajeWhatsapp[idioma](datos);
  const url = `https://api.whatsapp.com/send/?phone=${TALLER.contacto.whatsapp.numero}&text=${encodeURIComponent(mensaje)}&type=phone_number&app_absent=0`;

  // Mostrar estado de éxito antes de abrir WhatsApp
  mostrarExito(form);

  // Pequeño delay para que el usuario vea el éxito antes de salir de la página
  setTimeout(() => window.open(url, "_blank", "noopener"), 600);
}

function mostrarExito(form) {
  const exito = document.querySelector("[data-reservacion-exito]");
  if (!exito) return;
  form.style.display = "none";
  exito.classList.add("visible");
  exito.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ===== TARJETAS DE EXPERIENCIA (hover accesible por teclado) ===== */
function inicializarTarjetasExperiencia() {
  document.querySelectorAll("[data-experiencia-id]").forEach((tarjeta) => {
    tarjeta.setAttribute("tabindex", "0");
    tarjeta.setAttribute("role", "button");
    tarjeta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tarjeta.click();
      }
    });
  });
}