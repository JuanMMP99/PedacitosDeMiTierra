/**
 * en.js — English text dictionary.
 * Mirrors the structure of es.js exactly. Keep keys in sync between
 * both files: same nesting, same order, same array lengths.
 */
window.I18N_EN = {
  nav: {
    inicio: "Home",
    nosotros: "About",
    galeria: "Gallery",
    obras: "Works",
    visitanos: "Visit Us",
    contacto: "Contact",
  },

  home: {
    hero: {
      slides: [
        {
          eyebrow: "San Martín Tilcajete · Oaxaca, Mexico",
          titulo: "Tonas and Nahuales,<br>carved in wood",
          subtitulo:
            "Since 1994 we've been giving life to copal wood figures with our hands, our time, and the memory of our grandparents.",
          ctaPrimario: "Discover our story",
          ctaSecundario: "View the collection",
          imgAlt: "Hand-carved alebrije figure made of copal wood",
        },
        {
          eyebrow: "The craft",
          titulo: "Every piece is carved<br>with a knife in hand",
          subtitulo:
            "No molds, no stencils. Every figure is born unique from our artisans' hands.",
          ctaPrimario: "Discover the process",
          ctaSecundario: "Live the experience",
          imgAlt: "Artisan carving a wooden figure with a knife",
        },
        {
          eyebrow: "The workshop",
          titulo: "Three decades of<br>Zapotec communality",
          subtitulo:
            "A space where we teach, share, and contribute, generation after generation.",
          ctaPrimario: "Get to know us",
          ctaSecundario: "Visit us",
          imgAlt: "General view of the artisan workshop in Oaxaca",
        },
      ],
    },

    franjaFilosofia: {
      texto:
        "We work from <strong>communality</strong>: to teach, to share, to contribute.",
    },

    nosotros: {
      eyebrow: "Our story",
      titulo: "Thirty years shaping wood",
      texto:
        "Three decades ago, our town wasn't like it is today. Work was centered on the fields, and very few families carved wood. Even so, we set out to rescue an ancestral practice: giving life to tonas and nahuales with our own hands.",
      cta: "Read the full story",
      imgAlt: "Artisan carving a wooden figure in the workshop",
    },

    proceso: {
      eyebrow: "How we do it",
      titulo: "A craft that takes its time",
      pasos: [
        {
          numero: "01",
          titulo: "Selecting the wood",
          texto:
            "We choose copal wood following responsible reforestation practices.",
        },
        {
          numero: "02",
          titulo: "Hand carving",
          texto:
            "Every piece is sculpted without molds, one at a time, with knife and machete.",
        },
        {
          numero: "03",
          titulo: "Natural drying",
          texto:
            "The wood rests for weeks before receiving color, to prevent cracking.",
        },
        {
          numero: "04",
          titulo: "Hand-painted detail",
          texto:
            "Zapotec patterns painted by hand, line by line, with no stencils.",
        },
      ],
      cta: "See the full process",
    },

    galeria: {
      eyebrow: "Our work",
      titulo: "A look into the collection",
      cta: "View full gallery",
      piezas: [
        {
          titulo: "Guardians",
          imgAlt: "Alebrije from the Guardians collection",
        },
        {
          titulo: "Brothers of the Earth",
          imgAlt: "Alebrije from the Brothers of the Earth collection",
        },
        { titulo: "Nomads", imgAlt: "Alebrije from the Nomads collection" },
        { titulo: "Jaguars", imgAlt: "Alebrije from the Jaguars collection" },
      ],
    },

    experiencias: {
      eyebrow: "Experience it in person",
      titulo: "We open the workshop's doors to you",
      tarjetas: [
        {
          titulo: "Guided tour",
          texto:
            "See the full process up close, from raw wood to finished piece.",
        },
        {
          titulo: "Workshops",
          texto: "Carve and paint your own figure guided by our artisans.",
        },
        {
          titulo: "Stays & residencies",
          texto: "Live the craft in depth, several days within the community.",
        },
      ],
      cta: "See all experiences",
    },

    ubicacion: {
      eyebrow: "Visit us",
      titulo: "We're open 365 days a year",
      direccionLabel: "Address",
      horarioLabel: "Hours",
      telefonoLabel: "Phone",
      ctaMapa: "Get directions",
    },

    newsletter: {
      titulo: "Get news from the workshop",
      texto: "New collections, exhibitions and events, straight to your inbox.",
      placeholderNombre: "Your name",
      placeholderEmail: "Your email",
      boton: "Subscribe",
      confirmacion: "Thank you for subscribing!",
    },
  },

  contacto: {
    hero: {
      eyebrow: "— Contact Us",
      titulo: "We want to<br /><span>hear from you</span>",
      subtitulo:
        "Whether you have questions about our pieces, want to schedule a visit, or just want to get to know us better, we're here to listen.",
    },
    info: {
      telefono: {
        titulo: "Phone",
        detalle: "Monday – Sunday · 9:00 am – 6:00 pm",
      },
      email: {
        titulo: "Email",
        detalle: "We respond in less than 24 hours",
      },
      ubicacion: {
        titulo: "Location",
        direccion: "Calle Allende #4<br />San Martín Tilcajete, Oaxaca",
        detalle: "40 min from Oaxaca City",
      },
      whatsapp: {
        titulo: "WhatsApp",
        detalle: "Immediate response",
      },
    },
    form: {
      eyebrow: "Write to us",
      titulo: "Tell us<br />what you need",
      texto:
        "Do you have a question about our pieces? Want to know if we have a specific figure available? Or just want to say hello? Fill out the form and we'll get back to you as soon as possible.",
      datoTelefono: "Phone",
      datoEmail: "Email",
      datoVisita: "Visit",
      datoVisitaTexto: "Mon–Sun · 9:00 am – 6:00 pm",
      cardTitulo: "Send us a message",
      labelNombre: "Full name",
      labelEmail: "Email address",
      labelTelefono: "Phone",
      labelAsunto: "Subject",
      asuntoPlaceholder: "Select a subject",
      asunto1: "Information about pieces",
      asunto2: "Schedule a visit",
      asunto3: "Collaboration",
      asunto4: "Purchase of crafts",
      asunto5: "Other",
      labelMensaje: "Message",
      aviso:
        "Your data will be used solely to respond to your message and will not be shared with third parties. By submitting this form you accept our privacy policy.",
      boton: "Send message",
      exitoTitulo: "Message sent!",
      exitoTexto:
        "Thank you for writing to us. We will get back to you shortly.",
    },
    mapa: {
      eyebrow: "How to get here",
      titulo: "Visit us in<br />San Martín Tilcajete",
      direccionLabel: "Address",
      horarioLabel: "Hours",
      telefonoLabel: "Phone",
      boton: "Open in Google Maps",
    },
  },

  obras: {
    hero: {
      eyebrow: "— Our catalog",
      titulo: "Works that<br />tell stories",
      subtitulo:
        "Each piece is unique, carved and hand-painted in our workshop in San Martín Tilcajete. Discover our collection and take a piece of Oaxaca home.",
    },
    filtros: {
      todos: "All",
      alebrijes: "Alebrijes",
      figuras: "Figures",
      decoracion: "Decoration",
      especiales: "Special Pieces",
      buscar: "Search work...",
      mostrando: "Showing 0 works",
    },
    ordenar: {
      default: "Featured",
      priceAsc: "Price: low to high",
      priceDesc: "Price: high to low",
      name: "Name",
    },
    vacia: "No works found with these filters.",
    cargarMas: "Load more works",
    cta: {
      eyebrow: "Do you like what you see?",
      titulo: "Come see them<br />in person.",
      texto:
        "Open 365 days a year in San Martín Tilcajete, 40 minutes from Oaxaca City.",
      botonVisita: "Schedule a visit",
      botonGaleria: "View gallery",
    },
  },
  obra: {
    relacionadas: "Related works",
  },

  whatsapp: {
    ariaLabel: "Message us on WhatsApp",
    tooltip: "Questions? Message us",
  },

  footer: {
    descripcion:
      "Hand-carved wood and Zapotec folk art, made by hand in Oaxaca, Mexico.",
    columnaExplorar: "Explore",
    columnaContacto: "Contact",
    columnaSiguenos: "Follow us",
    derechos: "All rights reserved.",
    avisoPrivacidad: "Privacy notice",
    preguntasFrecuentes: "FAQ",
  },

  comun: {
    cerrar: "Close",
    menu: "Menu",
    cargando: "Loading...",
  },
};
