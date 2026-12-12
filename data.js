/**
 * CONFIGURACIÓN PRINCIPAL DEL SITIO
 * Edita este archivo para cambiar tu número de WhatsApp, marca, productos y charlas.
 */
const SITE_CONFIG = {
  brandName: "Robin",
  brandHighlight: "Studio",
  roleLabel: "Productos · Charlas & Workshops",
  // Número de WhatsApp con código de país, sin "+" ni espacios (ej: 51999888777, 525512345678, 34600111222)
  whatsappNumber: "51999999999",
  whatsappDefaultMessage: "Hola, vengo desde tu página web y me gustaría recibir más información.",
  email: "hola@robinstudio.com",
  location: "Latinoamérica · Presencial & Online",
  stats: [
    { value: "+50", label: "Charlas dictadas" },
    { value: "+1,200", label: "Clientes satisfechos" },
    { value: "4.9/5", label: "Valoración promedio" }
  ]
};

/**
 * CATÁLOGO DE PRODUCTOS
 * Se muestran primero 3 productos y el botón "Mostrar más" despliega el resto.
 */
const PRODUCTS = [
  {
    id: "kit-productividad",
    title: "Kit Esencial de Productividad",
    category: "Físico",
    badge: "Más vendido",
    featured: true,
    price: "$49 USD",
    shortDesc: "Pack físico diseñado para organizar tus metas semanales con enfoque minimalista y materiales premium.",
    fullDesc: "Un sistema tangible creado para quienes buscan reducir distracciones digitales. Incluye libreta de papel algodón de 120 g/m², bolígrafo metálico balanceado y tarjetas de planificación semanal.",
    features: [
      "Libreta cosida de apertura plana (192 páginas)",
      "Bolígrafo de aluminio anodizado mate",
      "Set de 30 tarjetas de enfoque diario",
      "Envíos a todo el país con empaque de regalo"
    ],
    image: "assets/product-kit.jpg"
  },
  {
    id: "sistema-digital-pro",
    title: "Sistema Digital All-in-One",
    category: "Digital",
    badge: "Nuevo",
    featured: true,
    price: "$35 USD",
    shortDesc: "Plantilla y guía práctica para gestionar proyectos, finanzas personales y hábitos desde cualquier dispositivo.",
    fullDesc: "Acceso inmediato de por vida a nuestro sistema modular compatible con tablets, computadoras y teléfonos. Incluye video-tutoriales paso a paso para implementarlo en menos de 20 minutos.",
    features: [
      "Panel central de proyectos y tareas",
      "Control financiero mensual automatizado",
      "Guía en video + soporte por WhatsApp",
      "Actualizaciones gratuitas incluidas"
    ],
    image: "assets/product-digital.jpg"
  },
  {
    id: "edicion-coleccionista",
    title: "Box Edición Especial Studio",
    category: "Físico",
    badge: "Edición limitada",
    featured: true,
    price: "$89 USD",
    shortDesc: "Nuestra selección insignia que combina herramientas de escritorio de autor con acceso a material exclusivo.",
    fullDesc: "Pensado para profesionales, creadores y regalos corporativos de alto impacto. Reúne nuestros mejores acabados en piedra, aluminio y papel premium junto con acceso a una masterclass grabada.",
    features: [
      "Incluye el Kit Esencial completo",
      "Organizador de escritorio minimalista",
      "Acceso a Masterclass privada de 90 min",
      "Tarjeta personalizada con dedicatoria"
    ],
    image: "assets/hero-reel-2.jpg"
  },
  {
    id: "guia-marca-personal",
    title: "Playbook: De Idea a Producto",
    category: "Digital",
    badge: "E-book + Plantillas",
    featured: false,
    price: "$24 USD",
    shortDesc: "Manual práctico paso a paso para validar, empaquetar y vender tus primeros productos digitales o físicos.",
    fullDesc: "Condensa más de 5 años de experiencia lanzando productos reales. Sin relleno teórico: incluye checklists, guiones de venta por WhatsApp y estructura de lanzamiento.",
    features: [
      "E-book interactivo de 110 páginas",
      "12 plantillas de mensajes y cotizaciones",
      "Calculadora de precios y márgenes",
      "Descarga instantánea en PDF y Notion"
    ],
    image: "assets/product-digital.jpg"
  },
  {
    id: "pack-equipos",
    title: "Pack Corporativo para Equipos",
    category: "Servicios",
    badge: "Empresas",
    featured: false,
    price: "A medida",
    shortDesc: "Kits personalizados con tu marca para eventos, onboarding de colaboradores y regalos ejecutivos.",
    fullDesc: "Diseñamos y preparamos lotes desde 15 hasta 500 unidades adaptados a la identidad visual de tu empresa, con entrega coordinada para conferencias o celebraciones internas.",
    features: [
      "Personalización con logotipo de tu empresa",
      "Cotización rápida según volumen",
      "Muestras previas antes de producción",
      "Ideal como complemento de charlas in-company"
    ],
    image: "assets/product-kit.jpg"
  },
  {
    id: "mentoria-1a1",
    title: "Sesión Estratégica 1 a 1",
    category: "Servicios",
    badge: "Cupos limitados",
    featured: false,
    price: "$120 USD",
    shortDesc: "Asesoría personalizada de 60 minutos para destrabar tu oferta de productos, precios o estrategia de comunicación.",
    fullDesc: "Analizamos tu proyecto en vivo y salimos con un plan de acción claro para los próximos 30 días, grabación de la llamada y seguimiento puntual.",
    features: [
      "Videollamada privada de 60 minutos",
      "Diagnóstico previo de tu marca o catálogo",
      "Hoja de ruta descargable post-sesión",
      "Seguimiento por WhatsApp durante 7 días"
    ],
    image: "assets/hero-showcase.jpg"
  }
];

/**
 * CHARLAS Y CONFERENCIAS QUE DICTO
 * Se muestran primero 3 charlas y el botón "Mostrar más" despliega el resto.
 */
const TALKS = [
  {
    id: "charla-productos-con-proposito",
    title: "Diseñar Productos que la Gente Recuerde",
    format: "Keynote",
    duration: "60 min",
    audience: "Emprendedores, marcas y equipos de producto",
    dateLabel: "Disponible presencial y online",
    summary: "Cómo pasar de vender un artículo más a construir una propuesta con identidad, valor percibido y experiencia memorable.",
    topics: [
      "Los 3 pilares del valor percibido sin competir por precio",
      "Cómo presentar tu catálogo para generar confianza inmediata",
      "Casos reales de conversión directa mediante atención cercana"
    ]
  },
  {
    id: "workshop-comunicacion-escenario",
    title: "Comunicar con Claridad en Público y Ventas",
    format: "Workshop",
    duration: "2 a 3 horas",
    audience: "Equipos comerciales, líderes y creadores",
    dateLabel: "Formato práctico grupal",
    summary: "Taller dinámico con ejercicios en vivo para estructurar ideas complejas en mensajes claros que conectan e inspiran acción.",
    topics: [
      "Estructura narrativa de 5 minutos para pitches y presentaciones",
      "Lenguaje corporal, ritmo y manejo de preguntas difíciles",
      "Práctica guiada con retroalimentación inmediata"
    ]
  },
  {
    id: "charla-innovacion-practica",
    title: "Innovación Práctica para Equipos Ágiles",
    format: "Empresas",
    duration: "75 min",
    audience: "Empresas, universidades y congresos",
    dateLabel: "Adaptable a evento corporativo",
    summary: "Metodologías simples para prototipar rápido, validar con clientes reales y mantener la energía creativa dentro de organizaciones.",
    topics: [
      "Del perfeccionismo paralizante al prototipo en 48 horas",
      "Cómo escuchar al cliente sin sesgos",
      "Rituales simples de mejora continua para equipos"
    ]
  },
  {
    id: "charla-marca-personal-digital",
    title: "Presencia Digital que Convierte Conversaciones",
    format: "Online",
    duration: "50 min + Q&A",
    audience: "Profesionales independientes y pymes",
    dateLabel: "Webinar en vivo",
    summary: "Estrategia directa para alinear tu web, tu historia y tus canales de mensajería como WhatsApp en un flujo natural de ventas.",
    topics: [
      "Qué debe mostrar tu página en los primeros 5 segundos",
      "Cómo transformar visitas en conversaciones de WhatsApp reales",
      "Errores comunes que frenan las consultas"
    ]
  },
  {
    id: "charla-mentalidad-creadora",
    title: "Crear y Sostener Proyectos en Tiempos de Cambio",
    format: "Keynote",
    duration: "45 min",
    audience: "Eventos inspiracionales y comunidades",
    dateLabel: "Charla inaugural / cierre",
    summary: "Una charla cercana e inspiradora sobre consistencia, foco creativo y cómo convertir la experiencia en oportunidades concretas.",
    topics: [
      "Cómo construir impulso incluso empezando con recursos limitados",
      "Gestión de energía frente a la sobrecarga de información",
      "Historias detrás de aciertos y aprendizajes reales"
    ]
  }
];

/**
 * GALERÍA DE MOMENTOS Y CHARLAS EN VIVO
 */
const TALK_MOMENTS = [
  {
    id: "momento-conferencia",
    image: "assets/charla-conferencia.jpg",
    alt: "Robin dictando una charla presencial con micrófono frente a banner SEYTÚ",
    tag: "Ponencia presencial",
    title: "Charlas y presentaciones en vivo",
    description: "Espacios presenciales donde comparto herramientas prácticas sobre productos, bienestar y comunicación efectiva con cada asistente."
  },
  {
    id: "momento-equipo-viaje",
    image: "assets/charla-equipo-viaje.jpg",
    alt: "Robin junto a su equipo en el aeropuerto rumbo a un encuentro internacional",
    tag: "Liderazgo y equipo",
    title: "Viajes, comunidad y liderazgo",
    description: "Acompañamiento cercano a equipos que crecen juntos, compartiendo experiencias en ruta hacia convenciones y encuentros internacionales."
  },
  {
    id: "momento-diploma",
    image: "assets/charla-diploma.jpg",
    alt: "Robin sosteniendo su diploma de la Academia de Empresarios",
    tag: "Formación continua",
    title: "Certificación y crecimiento empresarial",
    description: "Aprendizaje constante en academia de empresarios para trasladar estrategias claras y resultados reales a cada charla."
  },
  {
    id: "momento-escenario",
    image: "assets/charla-escenario.jpg",
    alt: "Robin en el escenario principal durante un evento de reconocimiento",
    tag: "Eventos especiales",
    title: "Escenarios, metas y reconocimiento",
    description: "Celebración de logros y sesiones especiales que impulsan la motivación, la constancia y la visión de equipo."
  }
];

/**
 * TESTIMONIOS / RESPALDO
 */
const TESTIMONIALS = [
  {
    quote: "La charla mantuvo a todo el equipo comercial enganchado de principio a fin. Aplicamos la estructura de pitch esa misma semana.",
    author: "Lucía Mendoza",
    role: "Directora de Talento · TechLatam"
  },
  {
    quote: "Compré el Box Edición Especial para regalos corporativos y la presentación y atención por WhatsApp superaron cualquier expectativa.",
    author: "Andrés Salgado",
    role: "Fundador · Estudio Norte"
  },
  {
    quote: "Logra explicar ideas complejas de producto y marca con ejemplos cotidianos que realmente mueven a la acción.",
    author: "Valeria Ríos",
    role: "Coordinadora Académica · Foro Innova"
  }
];
