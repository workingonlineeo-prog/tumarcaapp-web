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

export type AppFilterId = "todas" | "belleza" | "comercios" | "proximamente";

export const appFilters: { id: AppFilterId; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "belleza", label: "Belleza y Salones" },
  { id: "comercios", label: "Comercios" },
  { id: "proximamente", label: "Próximamente" },
];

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
  hotmartUrl: string;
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
    id: "salon-gestion",
    name: "Gestión & Contabilidad para Salones (PWA)",
    summary:
      "Anotá ingresos y gastos del día, calculá sola la comisión del salón y mandá el reporte por WhatsApp. Se instala en iPhone y Android, con guía paso a paso. Pensada para vivir en salon.tumarcaapp.com.",
    categoryLabel: "Belleza y Salones",
    filters: ["belleza", "proximamente"],
    status: "Próximamente en Hotmart",
    featured: true,
    highlights: [
      "Ingresos y gastos del día, claros y al toque",
      "Cálculo automático de la comisión del salón",
      "Reportes PNG y PDF, día por día, listos para WhatsApp",
      "Sigue andando aunque no haya internet",
      "Instalación guiada en iPhone y Android",
    ],
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por la app Gestión & Contabilidad para Salones (PWA) de Tu Marca App.",
    // ↓ Pegá aquí el Hotlink de Hotmart de este producto cuando esté publicado.
    hotmartUrl: "",
    // Demo propia: salon.tumarcaapp.com (activar cuando la PWA esté publicada ahí).
    demoUrl: "",
  },
  {
    id: "catalogo-whatsapp",
    name: "Catálogo + Pedidos por WhatsApp",
    summary:
      "Mostrá tus productos con fotos y precios, y recibí el pedido armado directo en WhatsApp. Ideal para comercios que venden por Instagram.",
    categoryLabel: "Comercios",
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
  {
    id: "barberia-caja",
    name: "Caja y Turnos para Barberías",
    summary:
      "Controlá la caja del día y los turnos sin planillas. Pensada para barberías que quieren orden sin complicarse.",
    categoryLabel: "Belleza y Salones",
    filters: ["belleza", "proximamente"],
    status: "Próximamente · también a medida",
    highlights: [
      "Caja diaria con totales claros",
      "Turnos del día en una sola pantalla",
      "Se puede personalizar con tu marca",
    ],
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, me interesa la app Caja y Turnos para Barberías de Tu Marca App. ¿Me contás más?",
    // ↓ Pegá aquí el Hotlink de Hotmart cuando esté publicado.
    hotmartUrl: "",
    demoUrl: "",
  },
  {
    id: "agenda-turnos",
    name: "Agenda de Turnos para Estética y Manicuría (PWA)",
    summary:
      "Organizá los turnos de la semana, evitá superposiciones y mandá recordatorios por WhatsApp. Pensada para manicuristas, lashistas y centros de estética.",
    categoryLabel: "Belleza y Salones",
    filters: ["belleza", "proximamente"],
    status: "Próximamente",
    highlights: [
      "Vista diaria y semanal de tus turnos",
      "Ficha simple de cada clienta y su servicio",
      "Recordatorio listo para enviar por WhatsApp",
      "Se instala en el celular como una app",
    ],
    ctaLabel: "Solicitar acceso",
    whatsappMessage:
      "Hola Esteban, quiero solicitar acceso a la Agenda de Turnos para Estética y Manicuría (PWA) de Tu Marca App.",
    // ↓ Pegá aquí el Hotlink de Hotmart cuando esté publicado.
    hotmartUrl: "",
    demoUrl: "",
  },
  {
    id: "stock-comercio",
    name: "Stock y Ventas para Pequeños Comercios (PWA)",
    summary:
      "Llevá el control de lo que entra y sale del local, con alertas de poco stock y el total vendido del día, sin planillas complicadas.",
    categoryLabel: "Comercios",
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
    id: "ejemplo-instagram",
    isPlaceholder: true,
    title: "Ventas por Instagram para negocios locales",
    category: "Marketing",
    audience: "Para quien vende por redes y quiere mensajes que cierren.",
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
  {
    id: "ejemplo-finanzas",
    isPlaceholder: true,
    title: "Ordená los números de tu comercio",
    category: "Negocios",
    audience: "Para dueños de local que quieren ver qué entra y qué sale.",
    benefits: [
      "Hábitos simples de caja y control",
      "Lenguaje directo, sin jerga de contador",
      "Compra y entrega a cargo de Hotmart",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por \"Ordená los números de tu comercio\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "ejemplo-whatsapp",
    isPlaceholder: true,
    title: "Atención al cliente por WhatsApp",
    category: "Ventas",
    audience:
      "Para quien atiende pedidos y consultas todo el día por el celular.",
    benefits: [
      "Respuestas más rápidas y ordenadas",
      "Útil para salones, tiendas y servicios",
      "Herramienta o curso con entrega digital",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por \"Atención al cliente por WhatsApp\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "plantillas-belleza",
    isPlaceholder: true,
    title: "Plantillas de contenido para belleza y servicios",
    category: "Plantillas",
    audience:
      "Para salones, manicuristas y profesionales que quieren publicar lindo sin perder tiempo.",
    benefits: [
      "Posts e historias editables con tu marca",
      "Ideas de promociones y turnos disponibles",
      "Listas para usar desde el celular",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Solicitar acceso",
    whatsappMessage:
      "Hola Esteban, quiero solicitar acceso a las \"Plantillas de contenido para belleza y servicios\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "tienda-online-emprendedores",
    isPlaceholder: true,
    title: "Primeros pasos para vender online",
    category: "E-commerce",
    audience:
      "Para emprendedores que quieren pasar de vender por mensajes a tener una tienda ordenada.",
    benefits: [
      "Cómo armar tu catálogo y tus precios",
      "Cobros, envíos y atención al cliente",
      "Guía práctica paso a paso",
    ],
    priceLabel: "Consultá disponibilidad",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por \"Primeros pasos para vender online\".",
    // ↓ Pegá aquí el Hotlink de Hotmart (propio o de afiliado).
    hotmartUrl: "",
  },
  {
    id: "productividad-emprendedores",
    isPlaceholder: true,
    title: "Organización y productividad para emprendedores",
    category: "Productividad",
    audience:
      "Para quien lleva su negocio solo y necesita ordenar tareas, clientes y tiempos.",
    benefits: [
      "Planificación semanal simple",
      "Plantillas para seguir clientes y pedidos",
      "Rutinas para trabajar con menos estrés",
    ],
    priceLabel: "Próximamente",
    ctaLabel: "Consultar por WhatsApp",
    whatsappMessage:
      "Hola Esteban, quiero consultar por \"Organización y productividad para emprendedores\".",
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
    q: "Si compro en Hotmart, ¿cómo recibo el producto?",
    a: "Hotmart te cobra de forma segura y te entrega el acceso digital. Revisá el correo que usaste en la compra: ahí llega el enlace para entrar.",
  },
  {
    q: "¿Cómo pido un presupuesto a medida?",
    a: "Elegí qué necesitás en la sección A medida, contanos el tipo de negocio y se abre WhatsApp con el mensaje listo. Esteban te responde de forma directa.",
  },
  {
    q: "¿Hay cuotas mensuales ocultas?",
    a: "No. Las apps propias se presentan con precio claro en Hotmart cuando estén a la venta. Un trabajo a medida se cotiza antes de empezar, sin sorpresas después.",
  },
];

export const heroBadges = [
  "iPhone y Android",
  "Instalación guiada",
  "Cobro seguro vía Hotmart",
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
