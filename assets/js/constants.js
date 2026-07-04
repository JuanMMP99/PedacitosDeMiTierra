/**
 * constants.js — Taller Pedacitos de Mi Tierra
 * Fuente única de verdad. Nunca hardcodear datos en HTML/JS.
 */

const TALLER = {
  nombre: "Taller Pedacitos de Mi Tierra",
  nombreCorto: "Pedacitos de Mi Tierra",
  nombreAnio: 2017,
  fundacion: {
    anio: 1974,
    texto: {
      es: "Tres generaciones preservando la tradición desde 1974",
      en: "Three generations preserving tradition since 1974",
    },
  },
  eslogan: {
    es: "Cada pieza lleva un pedacito de nuestra tierra",
    en: "Every piece carries a little piece of our land",
  },

  contacto: {
    telefono: "+52 951 000 0000",
    telefonoDisplay: "951 000 00 00",
    whatsapp: {
      numero: "529510000000",
      mensajePredeterminado: {
        es: "Hola, me gustaría conocer más sobre el Taller Pedacitos de Mi Tierra y sus piezas.",
        en: "Hi, I'd like to know more about Taller Pedacitos de Mi Tierra and its pieces.",
      },
    },
    email: "contacto@pedacitosdemitierr.com",
    direccion: {
      calle: "Calle Allende #4",
      cp: "71506",
      poblacion: "San Martín Tilcajete, Oaxaca",
      pais: "México",
      mapsUrl:
        "https://maps.google.com/?q=San+Martín+Tilcajete+Calle+Allende+4+Oaxaca",
      mapsEmbed:
        "https://www.google.com/maps?q=San+Martín+Tilcajete,+Oaxaca&output=embed",
    },
    horario: {
      dias: { es: "Lunes – Domingo", en: "Monday – Sunday" },
      horas: "9:00 am – 6:00 pm",
      notaAbierto365: {
        es: "Abierto los 365 días del año",
        en: "Open 365 days a year",
      },
    },
    representantes: {
      es: "Jorge de Jesús Ortega Ojeda y Maricel Hernández Jiménez",
      en: "Jorge de Jesús Ortega Ojeda and Maricel Hernández Jiménez",
    },
  },

  generaciones: [
    {
      numero: "I",
      titulo: { es: "Primera generación", en: "First generation" },
      integrantes: ["Hipólito Hernández Gómez", "Candelaria Cruz Ojeda"],
      descripcion: {
        es: "Ellos dieron inicio al taller alrededor de 1974, enseñándonos que cada pieza debe realizarse con dedicación, respeto por la naturaleza y orgullo por nuestras raíces.",
        en: "They started the workshop around 1974, teaching us that every piece must be made with dedication, respect for nature, and pride in our roots.",
      },
    },
    {
      numero: "II",
      titulo: { es: "Segunda generación", en: "Second generation" },
      integrantes: ["Andrés Hernández Cruz", "Estefana Jiménez Olivera"],
      descripcion: {
        es: "Continuaron fortaleciendo el legado familiar, perfeccionando las técnicas de talla y decoración, y compartiendo este conocimiento con las nuevas generaciones.",
        en: "They strengthened the family legacy, perfecting carving and decoration techniques, and passing this knowledge on to new generations.",
      },
    },
    {
      numero: "III",
      titulo: { es: "Tercera generación", en: "Third generation" },
      integrantes: [
        "Gabriela Hernández Jiménez",
        "Ana Hernández Jiménez y Fermín Martínez Luis",
        "Maricel Hernández Jiménez y Jorge de Jesús Ortega Ojeda",
        "Daniel Hernández Jiménez y Lesly Gutiérrez Pabela",
      ],
      descripcion: {
        es: "Hoy somos la tercera generación continuando esta tradición. Quienes nos representan públicamente son el maestro Jorge de Jesús con su esposa Maricel Hernández.",
        en: "Today we are the third generation continuing this tradition. The public faces of our workshop are master artisan Jorge de Jesús and his wife Maricel Hernández.",
      },
    },
  ],

  proceso: {
    pasos: [
      {
        numero: "01",
        imagen: "/assets/img/proceso-talla-1.jpg",
        titulo: {
          es: "Selección de la madera de copal",
          en: "Selecting the copal wood",
        },
        descripcion: {
          es: "Todo comienza con la madera de copal, especie tradicional de los Valles Centrales de Oaxaca. Seleccionamos cuidadosamente cada tronco para aprovechar su forma natural, dejando que sea la propia madera quien inspire el diseño.",
          en: "Everything begins with copal wood, a traditional species from the Central Valleys of Oaxaca. We carefully select each log to make use of its natural shape, letting the wood itself inspire the design.",
        },
      },
      {
        numero: "02",
        imagen: "/assets/img/proceso-talla-2.jpg",
        titulo: {
          es: "Dibujo y primeros trazos",
          en: "Drawing and first lines",
        },
        descripcion: {
          es: "Antes de dar el primer corte, el artesano estudia la madera y traza la silueta de la figura que habitará en ella. Esta etapa define el alma de la pieza.",
          en: "Before the first cut, the artisan studies the wood and sketches the silhouette of the figure that will live within it. This stage defines the soul of the piece.",
        },
      },
      {
        numero: "03",
        imagen: "/assets/img/proceso-talla-familia.jpg",
        titulo: {
          es: "Talla con machete y cuchillo",
          en: "Carving with machete and knife",
        },
        descripcion: {
          es: "Con machetes, cuchillos y gubias tallamos cada figura a mano, sin moldes ni maquinaria. Cada corte refleja años de experiencia transmitida de generación en generación.",
          en: "Using machetes, knives, and gouges, we carve each figure entirely by hand with no molds or machines. Every cut reflects years of experience passed down through generations.",
        },
      },
      {
        numero: "04",
        imagen: "/assets/img/proceso-talla-1.jpg",
        titulo: {
          es: "Curado: eliminar insectos y polilla",
          en: "Curing: eliminating insects and moths",
        },
        descripcion: {
          es: "La pieza tallada se cura con técnicas naturales para eliminar insectos, polilla y cualquier agente que pueda dañarla con el tiempo. Un paso esencial para garantizar su durabilidad.",
          en: "The carved piece is treated with natural techniques to eliminate insects, moths, and any agent that could damage it over time — an essential step to ensure its durability.",
        },
      },
      {
        numero: "05",
        imagen: "/assets/img/proceso-talla-2.jpg",
        titulo: { es: "Secado y lijado", en: "Drying and sanding" },
        descripcion: {
          es: "Tras el curado, la pieza reposa semanas o meses hasta secar por completo. Luego se lija con cuidado para obtener una superficie suave y uniforme, lista para recibir color.",
          en: "After curing, the piece rests for weeks or months until fully dry. It is then carefully sanded to achieve a smooth, even surface, ready to receive color.",
        },
      },
      {
        numero: "06",
        imagen: "/assets/img/proceso-decorado-1.jpg",
        titulo: {
          es: "Base de color y decorado",
          en: "Base coat and decoration",
        },
        descripcion: {
          es: "Se aplica una base de pintura para preparar el lienzo. Luego, punto por punto y línea por línea, nuestros maestros crean patrones zapotecos únicos con pinceles de distintos tamaños.",
          en: "A base coat is applied to prepare the canvas. Then, dot by dot and line by line, our master artisans create unique Zapotec patterns using brushes of all sizes.",
        },
      },
      {
        numero: "07",
        imagen: "/assets/img/nosotros-artesana-pieza.jpg",
        titulo: {
          es: "La pieza terminada: un homenaje",
          en: "The finished piece: a tribute",
        },
        descripcion: {
          es: "Una capa protectora sella el trabajo. El resultado es una pieza irrepetible que conserva horas de dedicación y el orgullo de una familia que mantiene vivo este legado.",
          en: "A protective coat seals the work. The result is an unrepeatable piece holding hours of dedication and the pride of a family keeping this legacy alive.",
        },
      },
    ],
  },

  visitas: {
    diasAnticipacion: 2,
    experiencias: [
      {
        id: "explicacion",
        icono: "🪵",
        es: {
          titulo: "Recorrido con explicación",
          descripcion: "Un artesano te guiará por todo el proceso.",
          duracion: "Aprox. 1.5 horas",
          incluye: [
            "Recorrido guiado",
            "Explicación de talla y pintura",
            "Espacio para preguntas",
            "Foto grupal",
          ],
        },
        en: {
          titulo: "Guided tour",
          descripcion: "An artisan walks you through the entire process.",
          duracion: "Approx. 1.5 hours",
          incluye: [
            "Guided tour",
            "Carving and painting explanation",
            "Q&A time",
            "Group photo",
          ],
        },
      },
      {
        id: "solo_ver",
        icono: "👁️",
        es: {
          titulo: "Solo ver las piezas",
          descripcion: "Recorre la galería a tu ritmo.",
          duracion: "A tu ritmo",
          incluye: [
            "Acceso libre a la galería",
            "Atención personalizada",
            "Compra directa",
          ],
        },
        en: {
          titulo: "Browse the pieces",
          descripcion: "Walk through the gallery at your own pace.",
          duracion: "At your own pace",
          incluye: [
            "Free gallery access",
            "Personalized assistance",
            "Direct purchase",
          ],
        },
      },
      {
        id: "pinta_alebrije",
        icono: "🎨",
        es: {
          titulo: "Pinta tu alebrije",
          descripcion: "Pinta una pieza ya tallada y llévatela a casa.",
          duracion: "Aprox. 2 horas",
          incluye: [
            "Pieza de copal incluida",
            "Pinturas y pinceles",
            "Guía personalizada",
            "Tu pieza para llevar",
          ],
        },
        en: {
          titulo: "Paint your alebrije",
          descripcion: "Paint an already-carved piece and take it home.",
          duracion: "Approx. 2 hours",
          incluye: [
            "Carved copal piece included",
            "Paints and brushes",
            "Personalized guidance",
            "Your piece to take home",
          ],
        },
      },
    ],
    mensajeWhatsapp: {
      es: (d) =>
        `¡Hola! Me gustaría agendar una visita al Taller Pedacitos de Mi Tierra.\n\n📋 *Reservación:*\n• Nombre: ${d.nombre}\n• Correo: ${d.correo}\n• Teléfono: ${d.telefono}\n• Fecha: ${d.fecha}\n• Hora: ${d.hora}\n• Personas: ${d.personas}\n• Tipo de visita: ${d.tipoVisita}\n• Mensaje: ${d.mensaje || "—"}\n\n¡Gracias!`,
      en: (d) =>
        `Hello! I'd like to book a visit to Taller Pedacitos de Mi Tierra.\n\n📋 *Reservation:*\n• Name: ${d.nombre}\n• Email: ${d.correo}\n• Phone: ${d.telefono}\n• Date: ${d.fecha}\n• Time: ${d.hora}\n• People: ${d.personas}\n• Visit type: ${d.tipoVisita}\n• Message: ${d.mensaje || "—"}\n\nThank you!`,
    },
    horariosDisponibles: [
      "9:00 am",
      "9:30 am",
      "10:00 am",
      "10:30 am",
      "11:00 am",
      "11:30 am",
      "12:00 pm",
      "12:30 pm",
      "1:00 pm",
      "1:30 pm",
      "2:00 pm",
      "2:30 pm",
      "3:00 pm",
      "3:30 pm",
      "4:00 pm",
      "4:30 pm",
    ],
    avisoPrivacidad: {
      es: "Tus datos serán utilizados únicamente para confirmar tu reservación y no serán compartidos con terceros.",
      en: "Your data will be used solely to confirm your reservation and will not be shared with third parties.",
    },
  },

  redes: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/@",
    youtube: "https://youtube.com/@",
  },

  seo: {
    es: {
      tituloBase:
        "Taller Pedacitos de Mi Tierra | Alebrijes — San Martín Tilcajete, Oaxaca",
      descripcion:
        "Familia artesana con más de 50 años preservando la talla en madera de copal y la tradición zapoteca de tonas y nahuales en San Martín Tilcajete.",
      palabrasClave:
        "alebrijes oaxaca, talla madera copal, artesanía zapoteca, tonas nahuales, san martín tilcajete, pedacitos de mi tierra",
    },
    en: {
      tituloBase:
        "Taller Pedacitos de Mi Tierra | Alebrijes — San Martín Tilcajete, Oaxaca",
      descripcion:
        "Artisan family with over 50 years preserving copal wood carving and the Zapotec tradition of tonas and nahuales in San Martín Tilcajete.",
      palabrasClave:
        "oaxaca alebrijes, copal wood carving, zapotec art, tonas nahuales, san martin tilcajete, pedacitos de mi tierra",
    },
    imagenOg: "/assets/img/og-cover.jpg",
    sitioUrl: "https://www.pedacitosdemitierr.com",
  },

  idiomas: { predeterminado: "es", disponibles: ["es", "en"] },

  navegacion: [
    { id: "inicio", ruta: "/", es: "Inicio", en: "Home" },
    { id: "nosotros", ruta: "/nosotros", es: "Nosotros", en: "About" },
    { id: "galeria", ruta: "/galeria", es: "Galería", en: "Gallery" },
    { id: "obras", ruta: "/obras", es: "Obras", en: "Works" },
    { id: "visitanos", ruta: "/visitanos", es: "Visítanos", en: "Visit Us" },
    { id: "contacto", ruta: "/contacto", es: "Contacto", en: "Contact" },
  ],
};

Object.freeze(TALLER);
