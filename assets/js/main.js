/**
 * main.js
 * ─────────────────────────────────────────────
 * Interacciones generales del sitio:
 *  - Header que se compacta al hacer scroll
 *  - Menú móvil
 *  - Animaciones de entrada por scroll (IntersectionObserver)
 *  - Construcción dinámica del link de WhatsApp (usa TALLER + idioma activo)
 *  - Newsletter (placeholder de envío, listo para conectar a backend/API)
 *  - Marcado del link de navegación activo
 */

document.addEventListener("DOMContentLoaded", () => {
  inicializarHeaderScroll();
  inicializarMenuMovil();
  inicializarAnimacionesScroll();
  inicializarWhatsApp();
  inicializarNewsletter();
  marcarNavActivo();
  inicializarCarruselHero();
});

/* ===== HEADER COMPACTO AL HACER SCROLL ===== */
function inicializarHeaderScroll() {
  var header = document.querySelector(".header");
  if (!header) return;

  var UMBRAL = 40;

  // Si el header tiene la clase "header--hero-claro", solo aplicamos el efecto flotante
  // pero mantenemos el fondo claro hasta que haga scroll
  var alScrollear = function () {
    if (header.classList.contains("header--hero-claro")) {
      // Cuando hace scroll, se vuelve flotante (transparente con blur)
      header.classList.toggle("header--flotante", window.scrollY > UMBRAL);
    } else {
      // Comportamiento normal
      header.classList.toggle("header--flotante", window.scrollY > UMBRAL);
    }
  };

  alScrollear();
  window.addEventListener("scroll", alScrollear, { passive: true });
}

/* ===== MENÚ MÓVIL ===== */
function inicializarMenuMovil() {
  const boton = document.querySelector(".boton-menu-movil");
  const menu = document.querySelector(".menu-movil");
  if (!boton || !menu) return;

  const alternar = () => {
    const abierto = menu.classList.toggle("abierto");
    boton.classList.toggle("abierto", abierto);
    boton.setAttribute("aria-expanded", String(abierto));
    document.body.style.overflow = abierto ? "hidden" : "";
  };

  boton.addEventListener("click", alternar);

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("abierto");
      boton.classList.remove("abierto");
      document.body.style.overflow = "";
    });
  });
}

/* ===== ANIMACIONES DE ENTRADA POR SCROLL ===== */
function inicializarAnimacionesScroll() {
  const elementos = document.querySelectorAll("[data-animar]");
  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("en-vista"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("en-vista");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
  );

  elementos.forEach((el) => observador.observe(el));
}

/* ===== WHATSAPP DINÁMICO ===== */
function inicializarWhatsApp() {
  const link = document.querySelector("[data-whatsapp-link]");
  if (!link || typeof TALLER === "undefined") return;

  const idioma = (typeof I18N !== "undefined" && I18N.idiomaActual()) || "es";
  const mensaje =
    TALLER.contacto.whatsapp.mensajePredeterminado[idioma] ||
    TALLER.contacto.whatsapp.mensajePredeterminado.es;

  const url = `https://api.whatsapp.com/send/?phone=${TALLER.contacto.whatsapp.numero}&text=${encodeURIComponent(mensaje)}&type=phone_number&app_absent=0`;
  link.setAttribute("href", url);
}

/* ===== NEWSLETTER ===== */
function inicializarNewsletter() {
  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    // TODO: conectar a un servicio real (Mailchimp, Brevo, endpoint propio, etc.)
    // Por ahora solo confirma visualmente el registro.
    const confirmacion = form.parentElement.querySelector(
      ".newsletter__confirmacion",
    );
    if (confirmacion) {
      confirmacion.classList.add("visible");
      form.reset();
      setTimeout(() => confirmacion.classList.remove("visible"), 5000);
    }
  });
}

/* ===== LINK DE NAVEGACIÓN ACTIVO SEGÚN RUTA ===== */
function marcarNavActivo() {
  const rutaActual = window.location.pathname.replace(/\/$/, "") || "/";

  document
    .querySelectorAll(".header__nav-link, .menu-movil__link")
    .forEach((link) => {
      const rutaLink = link.getAttribute("href")?.replace(/\/$/, "") || "/";
      if (rutaLink === rutaActual) {
        link.classList.add("activo");
        link.setAttribute("aria-current", "page");
      }
    });
}

/* ===== CARRUSEL DEL HERO ===== */
function inicializarCarruselHero() {
  const carrusel = document.querySelector("[data-carrusel]");
  if (!carrusel) return;

  const slides = Array.from(carrusel.querySelectorAll("[data-slide]"));
  const puntos = Array.from(carrusel.querySelectorAll("[data-carrusel-punto]"));
  const botonPrev = carrusel.querySelector("[data-carrusel-prev]");
  const botonNext = carrusel.querySelector("[data-carrusel-next]");

  const DURACION_MS = 6000;
  let indiceActual = 0;
  let temporizador = null;

  const prefiereMenosMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  function irASlide(nuevoIndice) {
    if (nuevoIndice === indiceActual) {
      reiniciarAutoAvance(); // igual reinicia el contador si el usuario repite el mismo punto
      return;
    }

    slides[indiceActual].classList.remove("activo");
    slides[indiceActual].setAttribute("aria-hidden", "true");
    puntos[indiceActual]?.classList.remove("activo");
    puntos[indiceActual]?.setAttribute("aria-selected", "false");

    indiceActual = (nuevoIndice + slides.length) % slides.length;

    slides[indiceActual].classList.add("activo");
    slides[indiceActual].setAttribute("aria-hidden", "false");
    puntos[indiceActual]?.classList.add("activo");
    puntos[indiceActual]?.setAttribute("aria-selected", "true");

    reiniciarAutoAvance();
  }

  function siguiente() {
    irASlide(indiceActual + 1);
  }

  function anterior() {
    irASlide(indiceActual - 1);
  }

  function reiniciarAutoAvance() {
    if (temporizador) clearTimeout(temporizador);
    if (prefiereMenosMovimiento) return; // respetamos la preferencia: sin auto-avance

    // Reinicia la animación de progreso del punto activo quitando y reponiendo la clase
    const puntoActivo = puntos[indiceActual];
    if (puntoActivo) {
      puntoActivo.classList.remove("activo");
      // Forzar reflow para que la animación CSS vuelva a arrancar desde 0
      void puntoActivo.offsetWidth;
      puntoActivo.classList.add("activo");
    }

    temporizador = setTimeout(siguiente, DURACION_MS);
  }

  function pausar() {
    carrusel.classList.add("pausado");
    if (temporizador) clearTimeout(temporizador);
  }

  function reanudar() {
    carrusel.classList.remove("pausado");
    reiniciarAutoAvance();
  }

  botonPrev?.addEventListener("click", anterior);
  botonNext?.addEventListener("click", siguiente);

  puntos.forEach((punto, i) => {
    punto.addEventListener("click", () => irASlide(i));
  });

  // Pausa en hover (escritorio) y en foco de teclado (accesibilidad)
  carrusel.addEventListener("mouseenter", pausar);
  carrusel.addEventListener("mouseleave", reanudar);
  carrusel.addEventListener("focusin", pausar);
  carrusel.addEventListener("focusout", reanudar);

  // Navegación con flechas de teclado cuando el carrusel tiene foco
  carrusel.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowRight") siguiente();
    if (evento.key === "ArrowLeft") anterior();
  });

  // Pausa si la pestaña no está visible, para no acumular timers de fondo
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (temporizador) clearTimeout(temporizador);
    } else {
      reiniciarAutoAvance();
    }
  });

  reiniciarAutoAvance();
}
