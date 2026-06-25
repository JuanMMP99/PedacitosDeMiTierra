/**
 * constants.js
 * ─────────────────────────────────────────────
 * Fuente única de verdad para todos los datos del taller.
 * Cualquier dato que se repita en más de una sección (nombre, teléfono,
 * dirección, redes, textos de SEO, etc.) debe vivir AQUÍ y ser consumido
 * desde acá, nunca escrito a mano de nuevo en otro archivo.
 *
 * Cómo usarlo en una página:
 *   <script src="/assets/js/constants.js"></script>
 *   <script src="/assets/js/main.js"></script>
 *   // dentro de main.js: TALLER.contacto.whatsapp, TALLER.nombre, etc.
 */

const TALLER = {
  // ───────────────────────────────────────────
  // IDENTIDAD
  // ───────────────────────────────────────────
  nombre: "Taller [Nombre del Taller]",
  nombreCorto: "[Taller]",
  fundacion: {
    anio: 1994, // TODO: ajustar al año real del taller
    texto: {
      es: "fundado en [año] en [pueblo], Oaxaca",
      en: "founded in [year] in [town], Oaxaca",
    },
  },
  eslogan: {
    es: "Figuras talladas en madera, con alma zapoteca",
    en: "Woodcarved figures, with Zapotec soul",
  },

  // ───────────────────────────────────────────
  // CONTACTO
  // ───────────────────────────────────────────
  contacto: {
    telefono: "+52 951 000 0000", // TODO: número real
    telefonoDisplay: "951 000 00 00",
    whatsapp: {
      numero: "529510000000", // TODO: sin "+", formato internacional
      mensajePredeterminado: {
        es: "Hola, me gustaría conocer más sobre el taller y sus piezas.",
        en: "Hi, I'd like to know more about the workshop and its pieces.",
      },
    },
    email: "contacto@nombredeltaller.com", // TODO
    direccion: {
      calle: "Calle [Nombre] #0",
      cp: "71000",
      poblacion: "[Pueblo], Oaxaca",
      pais: "México",
      mapsUrl: "https://maps.google.com/?q=", // TODO: link directo a Google Maps
    },
    horario: {
      dias: { es: "Lunes - Domingo", en: "Monday - Sunday" },
      horas: "9:00 am - 6:00 pm",
      notaAbierto365: { es: "Abierto los 365 días del año", en: "Open 365 days a year" },
    },
  },

  // ───────────────────────────────────────────
  // REDES SOCIALES
  // ───────────────────────────────────────────
  redes: {
    facebook: "https://facebook.com/", // TODO
    instagram: "https://instagram.com/", // TODO
    tiktok: "https://tiktok.com/@", // TODO
    youtube: "https://youtube.com/@", // TODO
  },

  // ───────────────────────────────────────────
  // SEO BASE (valores por defecto; cada página puede sobreescribir)
  // ───────────────────────────────────────────
  seo: {
    es: {
      tituloBase: "Taller [Nombre] | Alebrijes y Figuras Talladas en Madera de Oaxaca",
      descripcion:
        "Taller artesanal en [Pueblo], Oaxaca, dedicado a la talla en madera de alebrijes, tonas y nahuales desde [año]. Tradición zapoteca hecha a mano.",
      palabrasClave:
        "alebrijes oaxaca, talla en madera, artesanía zapoteca, tonas y nahuales, taller artesanal oaxaca, copal tallado, arte popular mexicano",
    },
    en: {
      tituloBase: "[Name] Workshop | Hand-Carved Alebrijes from Oaxaca, Mexico",
      descripcion:
        "Artisan workshop in [Town], Oaxaca, dedicated to hand-carving alebrijes, tonas and nahuales since [year]. Zapotec tradition, made by hand.",
      palabrasClave:
        "oaxaca alebrijes, wood carving mexico, zapotec craftsmanship, tonas and nahuales, mexican folk art, copal wood carving",
    },
    imagenOg: "/assets/img/og-cover.jpg", // TODO: imagen 1200x630 representativa
    sitioUrl: "https://www.nombredeltaller.com",
  },

  // ───────────────────────────────────────────
  // IDIOMAS DISPONIBLES
  // ───────────────────────────────────────────
  idiomas: {
    predeterminado: "es",
    disponibles: ["es", "en"],
  },

  // ───────────────────────────────────────────
  // SECCIONES / NAVEGACIÓN (rutas limpias, sin .html)
  // ───────────────────────────────────────────
  navegacion: [
    { id: "inicio", ruta: "/", es: "Inicio", en: "Home" },
    { id: "nosotros", ruta: "/nosotros", es: "Nosotros", en: "About" },
    { id: "proceso", ruta: "/proceso", es: "El Proceso", en: "The Process" },
    { id: "galeria", ruta: "/galeria", es: "Galería", en: "Gallery" },
    { id: "experiencias", ruta: "/experiencias", es: "Experiencias", en: "Experiences" },
    { id: "tienda", ruta: "/tienda", es: "Tienda", en: "Shop" },
    { id: "contacto", ruta: "/contacto", es: "Contacto", en: "Contact" },
  ],
};

// Congelar el objeto para evitar mutaciones accidentales desde otros scripts
Object.freeze(TALLER);