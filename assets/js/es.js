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
    proceso: "El Proceso",
    galeria: "Galería",
    experiencias: "Experiencias",
    tienda: "Tienda",
    contacto: "Contacto",
    visitanos: "Visítanos",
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
          subtitulo: "Sin moldes ni plantillas. Cada figura nace única de las manos de nuestros artesanos.",
          ctaPrimario: "Descubre el proceso",
          ctaSecundario: "Vive la experiencia",
          imgAlt: "Artesano tallando una figura de madera con cuchillo",
        },
        {
          eyebrow: "El taller",
          titulo: "Tres décadas de<br>comunalidad zapoteca",
          subtitulo: "Un espacio donde enseñamos, compartimos y contribuimos, generación tras generación.",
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
          texto: "Elegimos copal siguiendo prácticas de reforestación responsable.",
        },
        {
          numero: "02",
          titulo: "Talla a mano",
          texto: "Cada pieza se esculpe sin moldes, una por una, con cuchillo y machete.",
        },
        {
          numero: "03",
          titulo: "Secado natural",
          texto: "La madera reposa semanas antes de recibir color, para evitar grietas.",
        },
        {
          numero: "04",
          titulo: "Pintura a punta de pincel",
          texto: "Patrones zapotecos pintados a mano, línea por línea, sin plantillas.",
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
        { titulo: "Hermanos de la Tierra", imgAlt: "Alebrije de la colección Hermanos de la Tierra" },
        { titulo: "Nómadas", imgAlt: "Alebrije de la colección Nómadas" },
        { titulo: "Jaguares", imgAlt: "Alebrije de la colección Jaguares" },
      ],
    },

    experiencias: {
      eyebrow: "Vívelo en persona",
      titulo: "Te abrimos las puertas del taller",
      tarjetas: [
        { titulo: "Visita guiada", texto: "Conoce el proceso completo de cerca, de la madera a la pieza terminada." },
        { titulo: "Talleres", texto: "Talla y pinta tu propia figura bajo la guía de nuestros artesanos." },
        { titulo: "Estadías y residencias", texto: "Vive el oficio a profundidad, varios días dentro de la comunidad." },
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

  whatsapp: {
    ariaLabel: "Escríbenos por WhatsApp",
    tooltip: "¿Tienes dudas? Escríbenos",
  },

  footer: {
    descripcion: "Talla en madera y arte popular zapoteco, hecho a mano en Oaxaca, México.",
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