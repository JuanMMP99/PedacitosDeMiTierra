/**
 * i18n.js
 * ─────────────────────────────────────────────
 * Sistema de traducción ligero, sin dependencias.
 * Uso en HTML:
 *   <h1 data-i18n="home.hero.titulo">Texto por defecto en ES</h1>
 *   <input data-i18n-placeholder="form.email">
 *   <img data-i18n-alt="home.hero.imgAlt">
 *
 * El diccionario vive en /assets/js/i18n/es.js y /assets/js/i18n/en.js
 * y se carga ANTES de este archivo, exponiendo window.I18N_ES / window.I18N_EN
 *
 * El idioma se persiste en localStorage bajo la llave "taller_idioma".
 */

const I18N = (() => {
  const STORAGE_KEY = "taller_idioma";

  function detectarIdiomaInicial() {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado && TALLER.idiomas.disponibles.includes(guardado)) return guardado;

    const navegador = (navigator.language || "es").slice(0, 2);
    return TALLER.idiomas.disponibles.includes(navegador)
      ? navegador
      : TALLER.idiomas.predeterminado;
  }

  function obtenerValorAnidado(obj, ruta) {
    return ruta.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  function diccionarioActual(idioma) {
    return idioma === "en" ? window.I18N_EN : window.I18N_ES;
  }

  function aplicarTraducciones(idioma) {
    const dict = diccionarioActual(idioma);
    if (!dict) {
      console.warn("[i18n] Diccionario no cargado para idioma:", idioma);
      return;
    }

    document.documentElement.setAttribute("lang", idioma);

    // Texto interno
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const valor = obtenerValorAnidado(dict, el.getAttribute("data-i18n"));
      if (valor !== null) el.innerHTML = valor;
    });

    // Placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const valor = obtenerValorAnidado(dict, el.getAttribute("data-i18n-placeholder"));
      if (valor !== null) el.setAttribute("placeholder", valor);
    });

    // Alt de imágenes
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const valor = obtenerValorAnidado(dict, el.getAttribute("data-i18n-alt"));
      if (valor !== null) el.setAttribute("alt", valor);
    });

    // aria-label
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const valor = obtenerValorAnidado(dict, el.getAttribute("data-i18n-aria"));
      if (valor !== null) el.setAttribute("aria-label", valor);
    });

    actualizarMetaSEO(idioma);
    actualizarSelectorVisual(idioma);
  }

  function actualizarMetaSEO(idioma) {
    const seo = TALLER.seo[idioma];
    if (!seo) return;

    document.title = seo.tituloBase;

    const setMeta = (selector, contenido) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", contenido);
    };

    setMeta('meta[name="description"]', seo.descripcion);
    setMeta('meta[name="keywords"]', seo.palabrasClave);
    setMeta('meta[property="og:title"]', seo.tituloBase);
    setMeta('meta[property="og:description"]', seo.descripcion);
    setMeta('meta[property="og:locale"]', idioma === "es" ? "es_MX" : "en_US");
  }

  function actualizarSelectorVisual(idioma) {
    document.querySelectorAll("[data-idioma-switch]").forEach((btn) => {
      const esEsteIdioma = btn.getAttribute("data-idioma-switch") === idioma;
      btn.classList.toggle("idioma-activo", esEsteIdioma);
    });
  }

  function cambiarIdioma(idioma) {
    if (!TALLER.idiomas.disponibles.includes(idioma)) return;
    localStorage.setItem(STORAGE_KEY, idioma);
    aplicarTraducciones(idioma);
  }

  function init() {
    const idiomaInicial = detectarIdiomaInicial();
    aplicarTraducciones(idiomaInicial);

    document.querySelectorAll("[data-idioma-switch]").forEach((btn) => {
      btn.addEventListener("click", () => cambiarIdioma(btn.getAttribute("data-idioma-switch")));
    });
  }

  return { init, cambiarIdioma, idiomaActual: () => localStorage.getItem(STORAGE_KEY) || TALLER.idiomas.predeterminado };
})();

document.addEventListener("DOMContentLoaded", I18N.init);