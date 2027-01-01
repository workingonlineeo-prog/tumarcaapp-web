/**
 * ============================================================================
 *  CATÁLOGO DE TU MARCA APP  —  src/data/catalog.ts
 * ============================================================================
 *  Todo el contenido editable de la vidriera vive en este archivo:
 *  datos de contacto, apps propias y herramientas/cursos recomendados.
 *
 *  CÓMO PEGAR LOS HOTLINKS DE HOTMART (cuando los tengas):
 *  Cada producto tiene un campo "hotmartUrl" (comentado en cada ítem).
 *  - Mientras "hotmartUrl" esté vacío (""), la tarjeta NO manda a ningún sitio
 *    externo: muestra un botón seguro "Consultar por WhatsApp" / "Solicitar acceso"
 *    que abre WhatsApp con Esteban (59892727113) con un mensaje ya escrito.
 *  - Cuando pegues el Hotlink (ej: "https://hotmart.com/es/marketplace/..." o tu
 *    enlace de afiliado "https://go.hotmart.com/XXXX"), el botón cambia solo a
 *    "Ver en Hotmart" y abre ese enlace en una pestaña nueva.
 *  No hace falta tocar ningún componente.
 * ============================================================================
 */

/** Número de WhatsApp de Esteban en formato internacional (Uruguay +598, sin el 0). */
export const WHATSAPP_NUMBER = "59892727113";

export const site = {
  name: "Tu Marca App",
  domain: "tumarcaapp.com",
  url: "https://tumarcaapp.com",
  owner: "Esteban Ojeda",
  instagramHandle: "@tumarcaapp",
  instagramUrl: "https://instagram.com/tumarcaapp",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDefaultMessage:
    "Hola Esteban, quiero consultar por una solución digital de Tu Marca App.",
};

export const navLinks = [
  { href: "#apps", label: "Apps propias" },
  { href: "#recomendados", label: "Recomendados" },
  { href: "#a-medida", label: "A medida" },
];

export type AppFilterId =
  | "todas"
  | "belleza"
  | "servicios"
  | "finanzas"
  | "comercios"
  | "proximamente";

export const appFilters: { id: AppFilterId; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "belleza", label: "Estética y Salones" },
  { id: "servicios", label: "Oficios y Servicios" },
  { id: "finanzas", label: "Finanzas" },
  { id: "comercios", label: "Comercios y Stock" },
  { id: "proximamente", label: "Próximamente" },
];

export interface SalonDetails {
  url: string;
  icon: string;
  screenshot: string;
  screenshotAlt: string;
  plans: {
    name: string;
    price: string;
    description: string;
    features: string[];
  }[];
}

export interface OwnApp {
  id: string;
  name: string;
  summary: string;
  categoryLabel: string;
  filters: AppFilterId[];
  status: string;
  featured?: boolean;
  highlights: string[];
  /** Texto del botón mientras no haya Hotlink de Hotmart. */
  ctaLabel: string;
  /** Mensaje que se abre en WhatsApp al tocar el botón (si no hay Hotlink). */
  whatsappMessage: string;
  /**
   * HOTLINK DE HOTMART (producto propio). Dejar "" hasta tenerlo.
   * Con valor, el botón pasa a "Ver en Hotmart" y enlaza aquí.
   */
  hotmartUrl?: string;
  salon?: SalonDetails;
  /**
   * Demo propia opcional (solo dominios de Tu Marca App, ej. salon.tumarcaapp.com).
   * Dejar "" si todavía no está publicada.
   */
  demoUrl?: string;
}

// ---------------------------------------------------------------------------
//  APPS Y PWAs PROPIAS DE TU MARCA APP
// ---------------------------------------------------------------------------
export const ownApps: OwnApp[] = [
  {
    id: "salon-estetica-pro",
    name: "Salón Estética Pro",
    summary:
      "Organizá tus turnos, clientas y caja desde el celular. Compartí tu link de reservas personalizado en WhatsApp o Instagram para que tus clientas reserven a cualquier hora, sin crear una cuenta.",
    categoryLabel: "Estética y Salones",
    filters: ["belleza"],
    status: "Disponible",
    highlights: [
      "Recordatorios por WhatsApp: la app prepara el mensaje y vos lo enviás",
      "Se instala en iPhone y Android",
      "En español, portugués e inglés",
    ],
    ctaLabel: "Probar 30 días gratis",
    whatsappMessage:
      "Hola Esteban, quiero consultar por Salón Estética Pro de Tu Marca App.",
    salon: {
      url: "https://salon.tumarcaapp.com/",
      icon: "apps/salon-estetica-pro-icon.webp",
      screenshot: "apps/salon-estetica-pro-agenda.webp",
      screenshotAlt:
        "Agenda diaria de Salón Estética Pro con datos de ejemplo de Studio Aurora",
      plans: [
        {
          name: "Individual",
          price: "$129",
          description: "Para trabajar sola en tu estudio o a domicilio.",
          features: [
            "Agenda diaria y semanal, servicios y link de reservas online",
            "Recordatorios por WhatsApp",
            "Caja, gastos y reportes en PDF, JPG y CSV",
            "Respaldo en la nube",
          ],
        },
        {
          name: "Salón Pro",
          price: "$299",
          description: "Para organizar un equipo de especialistas.",
          features: [
            "Todo lo incluido en el plan Individual",
            "Múltiples especialistas y calendario compartido",
            "Aportes al salón por especialista",
            "Gráficos de ganancias concretadas y por ingresar",
          ],
        },
      ],
    },
  },
  {
    id: "jardineria-presupuestos",
    name: "Presupuestos y Clientes para Jardineros (PWA)",
    summary:
      "Armá presupuestos claros, organizá los recorridos y los clientes recurrentes, y mandá el cobro por WhatsApp. Pensada para jardineros y mantenimiento de espacios verdes.",
    categoryLabel: "Jardinería y Espacios Verdes",
    filters: ["servicios", "proximamente"],
    status: "Próximamente · también a medida",
    highlights: [
      "Presupuesto listo para enviar por WhatsApp",
      "Clientes recurrentes y recorridos de la semana",
      "Registro de trabajos hechos y cobros pendientes",
      "Se instala en el celular y funciona en el terreno",
    ],
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, me interesa la app Presupuestos y Clientes para Jardineros (PWA) de Tu Marca App. ¿Me contás más?",
    // ↓ Pegá aquí el Hotlink de Hotmart cuando esté publicado.
    hotmartUrl: "",
    demoUrl: "",
  },
  {
    id: "tecnicos-ordenes",
    name: "Órdenes de Trabajo para Técnicos (PWA)",
    summary:
      "Anotá cada orden de trabajo, agendá las visitas a domicilio y hacé seguimiento de presupuestos y reparaciones. Para técnicos de mantenimiento, electricistas, sanitarios, refrigeración y servicios a domicilio.",
    categoryLabel: "Técnicos y Mantenimiento",
    filters: ["servicios", "proximamente"],
    status: "Próximamente · también a medida",
    highlights: [
      "Órdenes de trabajo con estado: pendiente, en curso o terminada",
      "Agenda de visitas y datos de cada cliente",
      "Presupuestos y seguimiento por WhatsApp",
      "Historial de trabajos por cliente",
    ],
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, me interesa la app Órdenes de Trabajo para Técnicos (PWA) de Tu Marca App. ¿Me contás más?",
    // ↓ Pegá aquí el Hotlink de Hotmart cuando esté publicado.
    hotmartUrl: "",
    demoUrl: "",
  },
  {
    id: "economia-finanzas",
    name: "Economía Personal y del Negocio (PWA)",
    summary:
      "Controlá gastos e ingresos, separá lo personal de lo del negocio y seguí tus metas mensuales. Para ordenar tus números sin planillas complicadas.",
    categoryLabel: "Finanzas",
    filters: ["finanzas", "proximamente"],
    status: "Próximamente · también a medida",
    highlights: [
      "Gastos e ingresos por categoría",
      "Cuentas personales y del negocio por separado",
      "Metas mensuales y resumen del mes",
      "Reportes simples para compartir por WhatsApp",
    ],
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, me interesa la app Economía Personal y del Negocio (PWA) de Tu Marca App. ¿Me contás más?",
    // ↓ Pegá aquí el Hotlink de Hotmart cuando esté publicado.
    hotmartUrl: "",
    demoUrl: "",
  },
  {
    id: "stock-comercio",
    name: "Stock y Ventas para Pequeños Comercios (PWA)",
    summary:
      "Llevá el control de lo que entra y sale del local, con alertas de poco stock y el total vendido del día, sin planillas complicadas. Para comercios, ferias y emprendedores.",
    categoryLabel: "Comercios y Stock",
    filters: ["comercios", "proximamente"],
    status: "Próximamente · también a medida",
    highlights: [
      "Productos, precios y stock en un solo lugar",
      "Aviso cuando un producto está por terminarse",
      "Resumen de ventas del día",
      "Funciona en celular, tablet o computadora",
    ],
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, me interesa la app Stock y Ventas para Pequeños Comercios (PWA) de Tu Marca App. ¿Me contás más?",
    // ↓ Pegá aquí el Hotlink de Hotmart cuando esté publicado.
    hotmartUrl: "",
    demoUrl: "",
  },
  {
    id: "catalogo-whatsapp",
    name: "Catálogo + Pedidos por WhatsApp",
    summary:
      "Mostrá tus productos o servicios con fotos y precios, y recibí el pedido armado directo en WhatsApp. Ideal para comercios, emprendedores y oficios que venden por Instagram.",
    categoryLabel: "Comercios y Stock",
    filters: ["comercios", "proximamente"],
    status: "Próximamente · también a medida",
    highlights: [
      "Catálogo simple, pensado para el celular",
      "Pedido listo para enviar por WhatsApp",
      "Se puede adaptar a tu marca y tus productos",
    ],
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, me interesa el Catálogo + Pedidos por WhatsApp de Tu Marca App. ¿Me contás más?",
    // ↓ Pegá aquí el Hotlink de Hotmart cuando esté publicado.
    hotmartUrl: "",
    demoUrl: "",
  },
];

export interface RecommendedItem {
  id: string;
  isPlaceholder?: boolean;
  title: string;
  category: string;
  audience: string;
  benefits: string[];
  priceLabel: string;
  /** Texto del botón mientras no haya Hotlink de Hotmart. */
  ctaLabel: string;
  /** Mensaje que se abre en WhatsApp al tocar el botón (si no hay Hotlink). */
  whatsappMessage: string;
  /**
   * HOTLINK DE HOTMART (propio o de afiliado). Dejar "" hasta tenerlo.
   * Con valor, el botón pasa a "Ver en Hotmart" y enlaza aquí.
   */
  hotmartUrl: string;
}

// ---------------------------------------------------------------------------
//  HERRAMIENTAS, PLANTILLAS Y CURSOS RECOMENDADOS
//  (espacios para productos propios y de afiliado en Hotmart)
// ---------------------------------------------------------------------------
export const recommended: RecommendedItem[] = [
  {
    id: "ejemplo-finanzas",
    isPlaceholder: true,
    title: "Finanzas personales y del pequeño negocio",
    category: "Finanzas",
    audience:
      "Para quien quiere ordenar gastos, ingresos y metas, en casa o en su emprendimiento.",
    benefits: [
      "Cómo armar un presupuesto mensual simple",
      "Separar la plata personal de la del negocio",
      "Lenguaje directo, sin jerga de contador",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por \"Finanzas personales y del pequeño negocio\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "gestion-stock-emprendedores",
    isPlaceholder: true,
    title: "Gestión de stock e inventario para emprendedores",
    category: "Stock y Ventas",
    audience:
      "Para comercios y emprendedores que quieren saber qué tienen, qué se vende y qué reponer.",
    benefits: [
      "Control de entradas, salidas e inventario",
      "Cómo calcular precios y márgenes",
      "Plantillas prácticas para empezar hoy",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por \"Gestión de stock e inventario para emprendedores\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "ejemplo-whatsapp",
    isPlaceholder: true,
    title: "Presupuestos y atención por WhatsApp para oficios",
    category: "Ventas",
    audience:
      "Para jardineros, técnicos y prestadores de servicios que pasan el día atendiendo consultas por el celular.",
    benefits: [
      "Presupuestos claros que ayudan a cerrar el trabajo",
      "Respuestas más rápidas y ordenadas",
      "Seguimiento de clientes y cobros pendientes",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por \"Presupuestos y atención por WhatsApp para oficios\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "plantillas-belleza",
    isPlaceholder: true,
    title: "Plantillas de contenido para belleza, oficios y servicios",
    category: "Plantillas",
    audience:
      "Para salones, manicuristas, jardineros, técnicos y profesionales que quieren publicar lindo sin perder tiempo.",
    benefits: [
      "Posts e historias editables con tu marca",
      "Ideas de promociones, trabajos realizados y turnos disponibles",
      "Listas para usar desde el celular",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Solicitar acceso",
    whatsappMessage:
      "Hola Esteban, quiero solicitar acceso a las \"Plantillas de contenido para belleza, oficios y servicios\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "ejemplo-instagram",
    isPlaceholder: true,
    title: "Ventas por Instagram para negocios locales",
    category: "Marketing",
    audience: "Para quien vende productos o servicios por redes y quiere mensajes que cierren.",
    benefits: [
      "Ideas claras para publicar y responder",
      "Pensado para emprendedores, sin vueltas técnicas",
      "Acceso digital después de la compra en Hotmart",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por el curso/herramienta \"Ventas por Instagram para negocios locales\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
];

export const customNeeds = [
  {
    id: "app",
    label: "App / PWA para mi negocio",
    whatsappLabel: "una app o PWA para mi negocio",
  },
  { id: "web", label: "Web profesional", whatsappLabel: "una web profesional" },
  {
    id: "catalogo",
    label: "Catálogo con WhatsApp",
    whatsappLabel: "un catálogo con pedidos por WhatsApp",
  },
];

export const customSteps = [
  {
    n: "1",
    title: "Contanos tu necesidad",
    text: "Escribinos por WhatsApp qué hace tu negocio y qué te gustaría resolver.",
  },
  {
    n: "2",
    title: "Prototipo real en tu celular",
    text: "Te mostramos una versión usable para que la pruebes antes de avanzar.",
  },
  {
    n: "3",
    title: "Lanzamiento con tu marca",
    text: "Publicamos la solución con tus colores, tu nombre y lista para tus clientes.",
  },
];

export const faqs = [
  {
    q: "¿Funciona en iPhone y Android?",
    a: "Sí. Las apps propias se instalan desde el navegador en iPhone y Android, con una guía simple. No hace falta pasar por una tienda de aplicaciones para empezar.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Depende de lo que elijas. Las apps propias, como Salón Estética Pro, se pagan con Mercado Pago, con tarjeta de crédito o saldo de Mercado Pago. Los productos digitales seleccionados se compran en Hotmart, que te cobra de forma segura y te manda el acceso al correo de la compra. Los trabajos a medida se coordinan por WhatsApp.",
  },
  {
    q: "¿Cómo pido un presupuesto a medida?",
    a: "Elegí qué necesitás en la sección A medida, contanos el tipo de negocio y se abre WhatsApp con el mensaje listo. Esteban te responde de forma directa.",
  },
  {
    q: "¿Hay cuotas mensuales ocultas?",
    a: "No. Salón Estética Pro ya está disponible: en Uruguay la probás 30 días gratis sin tarjeta y, si decidís continuar, pagás una suscripción mensual automática con Mercado Pago ($129/mes Individual o $299/mes Salón Pro). Las demás apps propias van a mostrar su precio claro antes de la venta. Un trabajo a medida se cotiza antes de empezar, sin sorpresas después.",
  },
];

export const heroBadges = [
  "iPhone y Android",
  "Instalación guiada",
  "Pagás con Mercado Pago",
  "Atención directa por WhatsApp",
];

// ---------------------------------------------------------------------------
//  Helpers de WhatsApp
// ---------------------------------------------------------------------------
export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function isPlaceholderWhatsapp(number: string = site.whatsappNumber) {
  const digits = digitsOnly(number);
  return digits.length < 10 || digits.endsWith("00000000");
}

/** Arma un enlace wa.me con mensaje prellenado. */
export function whatsappLink(
  message: string,
  number: string = site.whatsappNumber,
) {
  return `https://wa.me/${digitsOnly(number)}?text=${encodeURIComponent(message)}`;
}

/** ¿Hay un Hotlink de Hotmart cargado? */
export function hasHotmartLink(url?: string) {
  return !!url && url.trim() !== "" && url.trim() !== "#";
}
