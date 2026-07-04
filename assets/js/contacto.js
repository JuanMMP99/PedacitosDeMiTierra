/**
 * contacto.js
 * Lógica del formulario de contacto:
 *  - Validación campo por campo
 *  - Simulación de envío (con éxito visual)
 *  - Listo para conectar a backend/API
 */

document.addEventListener("DOMContentLoaded", () => {
  inicializarFormularioContacto();
});

function inicializarFormularioContacto() {
  const form = document.querySelector("[data-contacto-form]");
  if (!form) return;

  // Validación en tiempo real al salir de cada campo
  form.querySelectorAll(".form-input, .form-select, .form-textarea").forEach((campo) => {
    campo.addEventListener("blur", () => validarCampoContacto(campo));
    campo.addEventListener("input", () => {
      if (campo.classList.contains("error")) validarCampoContacto(campo);
    });
    campo.addEventListener("change", () => {
      if (campo.classList.contains("error")) validarCampoContacto(campo);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validarFormularioContacto(form)) return;
    enviarFormularioContacto(form);
  });
}

function validarCampoContacto(campo) {
  const errorEl = campo.parentElement.querySelector(".form-error");
  let mensajeError = "";

  // Si es un select, verificar que no esté en el valor por defecto
  if (campo.tagName === "SELECT" && campo.hasAttribute("required")) {
    if (!campo.value || campo.value === "") {
      mensajeError = "Selecciona una opción.";
    }
  } else if (campo.hasAttribute("required") && !campo.value.trim()) {
    mensajeError = "Este campo es obligatorio.";
  } else if (campo.type === "email" && campo.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value)) {
    mensajeError = "Ingresa un correo electrónico válido.";
  } else if (campo.type === "tel" && campo.value && !/^\+?[\d\s\-()]{7,}$/.test(campo.value)) {
    mensajeError = "Ingresa un número de teléfono válido.";
  }

  const esValido = !mensajeError;
  campo.classList.toggle("error", !esValido);
  if (errorEl) {
    errorEl.textContent = mensajeError;
    errorEl.classList.toggle("visible", !esValido);
  }
  return esValido;
}

function validarFormularioContacto(form) {
  let todosValidos = true;

  form.querySelectorAll(".form-input, .form-select, .form-textarea").forEach((campo) => {
    if (!validarCampoContacto(campo)) todosValidos = false;
  });

  return todosValidos;
}

function enviarFormularioContacto(form) {
  // Obtener datos del formulario
  const datos = {
    nombre: form.querySelector("[name='nombre']")?.value.trim() || "",
    email: form.querySelector("[name='email']")?.value.trim() || "",
    telefono: form.querySelector("[name='telefono']")?.value.trim() || "",
    asunto: form.querySelector("[name='asunto']")?.value || "",
    mensaje: form.querySelector("[name='mensaje']")?.value.trim() || "",
  };

  // TODO: Conectar a un backend real (API, correo, etc.)
  // Por ahora solo mostramos éxito visual
  console.log("Datos del formulario:", datos);

  mostrarExitoContacto(form);
}

function mostrarExitoContacto(form) {
  const exito = document.querySelector("[data-contacto-exito]");
  if (!exito) return;

  form.style.display = "none";
  exito.classList.add("visible");
  exito.scrollIntoView({ behavior: "smooth", block: "center" });
}