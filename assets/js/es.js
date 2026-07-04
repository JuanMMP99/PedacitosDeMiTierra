/**
 * es.js — Diccionario de textos en español.
 * Estructura por sección de página: home.*, nav.*, footer.*, comun.*
 * Al crear nuevas páginas (nosotros, proceso, galería...) se agregan
 * nuevas claves de nivel superior aquí, sin tocar las existentes.
 */
window.I18N_ES = {
  nav: {
    inicio: "Inicio",
    nosotros: "Nosotros",
    galeria: "Galería",
    obras: "Obras",
    visitanos: "Visítanos",
    contacto: "Contacto",
  },

  home: {
    hero: {
      slides: [
        {
          eyebrow: "San Martín Tilcajete · Oaxaca, México",
          titulo: "Tonas y Nahuales,<br>talladas en madera",
          subtitulo:
            "Desde 1994 damos vida a figuras de copal con las manos, el tiempo y la memoria de nuestros abuelos.",
          ctaPrimario: "Conoce nuestra historia",
          ctaSecundario: "Ver la colección",
          imgAlt: "Figura de alebrije tallada a mano en madera de copal",
        },
        {
          eyebrow: "El oficio",
          titulo: "Cada pieza se talla<br>a punta de cuchillo",
          subtitulo:
            "Sin moldes ni plantillas. Cada figura nace única de las manos de nuestros artesanos.",
          ctaPrimario: "Descubre el proceso",
          ctaSecundario: "Vive la experiencia",
          imgAlt: "Artesano tallando una figura de madera con cuchillo",
        },
        {
          eyebrow: "El taller",
          titulo: "Tres décadas de<br>comunalidad zapoteca",
          subtitulo:
            "Un espacio donde enseñamos, compartimos y contribuimos, generación tras generación.",
          ctaPrimario: "Conócenos",
          ctaSecundario: "Visítanos",
          imgAlt: "Vista general del taller artesanal en Oaxaca",
        },
      ],
    },

    franjaFilosofia: {
      texto:
        "Trabajamos desde la <strong>comunalidad</strong>: enseñar, compartir y contribuir.",
    },

    nosotros: {
      eyebrow: "Nuestra historia",
      titulo: "Treinta años dándole forma a la madera",
      texto:
        "Hace tres décadas, el pueblo no era como hoy. El trabajo se concentraba en el campo y muy pocas familias se dedicaban a la talla en madera. Aun así, decidimos rescatar una práctica ancestral: dar vida a las tonas y los nahuales con nuestras propias manos.",
      cta: "Leer toda la historia",
      imgAlt: "Artesano tallando una figura de madera en el taller",
    },

    proceso: {
      eyebrow: "Cómo lo hacemos",
      titulo: "Un oficio que no se apresura",
      pasos: [
        {
          numero: "01",
          titulo: "Selección de la madera",
          texto:
            "Elegimos copal siguiendo prácticas de reforestación responsable.",
        },
        {
          numero: "02",
          titulo: "Talla a mano",
          texto:
            "Cada pieza se esculpe sin moldes, una por una, con cuchillo y machete.",
        },
        {
          numero: "03",
          titulo: "Secado natural",
          texto:
            "La madera reposa semanas antes de recibir color, para evitar grietas.",
        },
        {
          numero: "04",
          titulo: "Pintura a punta de pincel",
          texto:
            "Patrones zapotecos pintados a mano, línea por línea, sin plantillas.",
        },
      ],
      cta: "Conoce el proceso completo",
    },

    galeria: {
      eyebrow: "Nuestro trabajo",
      titulo: "Una mirada a la colección",
      cta: "Ver galería completa",
      piezas: [
        { titulo: "Guardianes", imgAlt: "Alebrije de la colección Guardianes" },
        {
          titulo: "Hermanos de la Tierra",
          imgAlt: "Alebrije de la colección Hermanos de la Tierra",
        },
        { titulo: "Nómadas", imgAlt: "Alebrije de la colección Nómadas" },
        { titulo: "Jaguares", imgAlt: "Alebrije de la colección Jaguares" },
      ],
    },

    experiencias: {
      eyebrow: "Vívelo en persona",
      titulo: "Te abrimos las puertas del taller",
      tarjetas: [
        {
          titulo: "Visita guiada",
          texto:
            "Conoce el proceso completo de cerca, de la madera a la pieza terminada.",
        },
        {
          titulo: "Talleres",
          texto:
            "Talla y pinta tu propia figura bajo la guía de nuestros artesanos.",
        },
        {
          titulo: "Estadías y residencias",
          texto:
            "Vive el oficio a profundidad, varios días dentro de la comunidad.",
        },
      ],
      cta: "Conoce todas las experiencias",
    },

    ubicacion: {
      eyebrow: "Visítanos",
      titulo: "Te esperamos los 365 días del año",
      direccionLabel: "Dirección",
      horarioLabel: "Horario",
      telefonoLabel: "Teléfono",
      ctaMapa: "Cómo llegar",
    },

    newsletter: {
      titulo: "Recibe noticias del taller",
      texto: "Nuevas colecciones, exposiciones y eventos, directo a tu correo.",
      placeholderNombre: "Tu nombre",
      placeholderEmail: "Tu correo electrónico",
      boton: "Suscribirme",
      confirmacion: "¡Gracias por suscribirte!",
    },
  },

  contacto: {
    hero: {
      eyebrow: "— Contáctanos",
      titulo: "Queremos saber<br />de ti",
      subtitulo:
        "Ya sea para preguntar sobre nuestras piezas, agendar una visita o simplemente conocernos más, estamos aquí para escucharte.",
    },
    info: {
      telefono: {
        titulo: "Teléfono",
        detalle: "Lunes a Domingo · 9:00 am – 6:00 pm",
      },
      email: {
        titulo: "Correo electrónico",
        detalle: "Respondemos en menos de 24 horas",
      },
      ubicacion: {
        titulo: "Ubicación",
        direccion: "Calle Allende #4<br />San Martín Tilcajete, Oaxaca",
        detalle: "A 40 min de la ciudad de Oaxaca",
      },
      whatsapp: {
        titulo: "WhatsApp",
        detalle: "Respuesta inmediata",
      },
    },
    form: {
      eyebrow: "Escríbenos",
      titulo: "Cuéntanos<br />lo que necesites",
      texto:
        "¿Tienes una pregunta sobre nuestras piezas? ¿Quieres saber si tenemos disponible una figura en específico? ¿O simplemente quieres saludarnos? Llena el formulario y te responderemos lo más pronto posible.",
      datoTelefono: "Teléfono",
      datoEmail: "Correo",
      datoVisita: "Visita",
      datoVisitaTexto: "Lun–Dom · 9:00 am – 6:00 pm",
      cardTitulo: "Envíanos un mensaje",
      labelNombre: "Nombre completo",
      labelEmail: "Correo electrónico",
      labelTelefono: "Teléfono",
      labelAsunto: "Asunto",
      asuntoPlaceholder: "Selecciona un asunto",
      asunto1: "Información sobre piezas",
      asunto2: "Agendar una visita",
      asunto3: "Colaboración",
      asunto4: "Compra de artesanías",
      asunto5: "Otro",
      labelMensaje: "Mensaje",
      aviso:
        "Tus datos serán utilizados únicamente para responder tu mensaje y no serán compartidos con terceros. Al enviar este formulario aceptas nuestro aviso de privacidad.",
      boton: "Enviar mensaje",
      exitoTitulo: "¡Mensaje enviado!",
      exitoTexto:
        "Gracias por escribirnos. En breve nos pondremos en contacto contigo.",
    },
    mapa: {
      eyebrow: "Cómo llegar",
      titulo: "Visítanos en<br />San Martín Tilcajete",
      direccionLabel: "Dirección",
      horarioLabel: "Horario",
      telefonoLabel: "Teléfono",
      boton: "Abrir en Google Maps",
    },
  },

  obras: {
    hero: {
      eyebrow: "— Nuestro catálogo",
      titulo: "Obras que<br />cuentan historias",
      subtitulo:
        "Cada pieza es única, tallada y pintada a mano en nuestro taller de San Martín Tilcajete. Descubre nuestra colección y llévate un pedacito de Oaxaca.",
    },
    filtros: {
      todos: "Todas",
      alebrijes: "Alebrijes",
      figuras: "Figuras",
      decoracion: "Decoración",
      especiales: "Piezas Especiales",
      buscar: "Buscar obra...",
      mostrando: "Mostrando 0 obras",
    },
    ordenar: {
      default: "Destacados",
      priceAsc: "Precio: menor a mayor",
      priceDesc: "Precio: mayor a menor",
      name: "Nombre",
    },
    vacia: "No se encontraron obras con estos filtros.",
    cargarMas: "Cargar más obras",
    cta: {
      eyebrow: "¿Te gusta lo que ves?",
      titulo: "Ven a conocerlas<br />en persona.",
      texto:
        "Abierto los 365 días del año en San Martín Tilcajete, a 40 minutos de la ciudad de Oaxaca.",
      botonVisita: "Agendar visita",
      botonGaleria: "Ver galería",
    },
  },
  obra: {
    relacionadas: "Obras relacionadas",
  },

  whatsapp: {
    ariaLabel: "Escríbenos por WhatsApp",
    tooltip: "¿Tienes dudas? Escríbenos",
  },

  footer: {
    descripcion:
      "Talla en madera y arte popular zapoteco, hecho a mano en Oaxaca, México.",
    columnaExplorar: "Explorar",
    columnaContacto: "Contacto",
    columnaSiguenos: "Síguenos",
    derechos: "Todos los derechos reservados.",
    avisoPrivacidad: "Aviso de privacidad",
    preguntasFrecuentes: "Preguntas frecuentes",
  },

  comun: {
    cerrar: "Cerrar",
    menu: "Menú",
    cargando: "Cargando...",
  },
};
