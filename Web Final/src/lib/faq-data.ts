import { CLAIMS_METRICS } from "./claims";

export type FAQCategory = "general" | "cobertura" | "busqueda" | "academico";

export interface FAQItem {
  question: string;
  answer: string;
  category: FAQCategory;
}

export const FAQ_CATEGORY_LABELS: { key: "todo" | FAQCategory; label: string }[] = [
  { key: "todo", label: "Todo" },
  { key: "general", label: "General" },
  { key: "cobertura", label: "Cobertura y datos" },
  { key: "busqueda", label: "Búsqueda" },
  { key: "academico", label: "Académico" },
];

/**
 * Single source of truth for all FAQ content across the site.
 * This data is used by:
 * - FAQExpressSection (homepage - first 4 items)
 * - MobileFAQSection (full FAQ page - mobile)
 * - DesktopFAQSection (full FAQ page - desktop)
 * - FAQSection (wrapper component)
 */
export const FAQ_DATA: FAQItem[] = [
  {
    question: "¿Qué es Venley y para quién es?",
    answer:
      "Venley es una plataforma de investigación jurídica centrada en Venezuela. Está diseñada para abogados, firmas, equipos legales, profesores, estudiantes e investigadores que necesitan fuentes verificables.",
    category: "general",
  },
  {
    question: "¿Qué tipo de información proveen y qué criterios siguen para incluirla?",
    answer:
      "Incluimos fuentes formales y verificables para la práctica jurídica: Gaceta Oficial, sentencias del TSJ, actos jurídicos y tratados vinculados con Venezuela. El foco es trazabilidad documental y utilidad práctica.",
    category: "cobertura",
  },
  {
    question: "¿La cobertura es completa? ¿Qué incluye exactamente?",
    answer: `Venley reúne ${CLAIMS_METRICS.sentencias.value} sentencias del TSJ, ${CLAIMS_METRICS.gacetas.value} Gacetas Oficiales, ${CLAIMS_METRICS.actos.value} actos jurídicos y ${CLAIMS_METRICS.tratados.value} tratados vinculados con Venezuela en ${CLAIMS_METRICS.paisesTratados.value} países contraparte. Si detectas un vacío, puedes reportarlo y se incorpora al proceso de revisión.`,
    category: "cobertura",
  },
  {
    question: "¿Qué información NO incluyen (por ahora) y por qué?",
    answer:
      "Hoy no cubrimos tribunales inferiores, doctrina ni documentos sin publicación oficial verificable. Esto ayuda a mantener calidad, trazabilidad y consistencia en la base.",
    category: "cobertura",
  },
  {
    question: "¿Cómo se actualiza la información?",
    answer:
      "La información se incorpora apenas se captura, normaliza, audita y prepara. También mantenemos monitoreo y correcciones para cubrir vacíos detectados.",
    category: "cobertura",
  },
  {
    question: "¿Cómo verifico que la información es auténtica?",
    answer:
      "Cada resultado muestra referencia verificable a su fuente pública o institucional. Puedes confirmar autenticidad sin salir del flujo de investigación.",
    category: "general",
  },
  {
    question: "¿Qué pasa si el portal oficial está caído o carga lento?",
    answer:
      "Puedes seguir investigando dentro de Venley aunque un portal oficial esté lento o caído. Luego validas en la fuente cuando vuelva a estar disponible.",
    category: "general",
  },
  {
    question: "¿Qué diferencia hay entre búsqueda simple y búsqueda avanzada?",
    answer:
      "Búsqueda simple: consulta rápida por término o número. Búsqueda avanzada: filtros por campos, rangos y condiciones para encontrar resultados más precisos.",
    category: "busqueda",
  },
  {
    question:
      "¿Necesito saber el número exacto de una sentencia o gaceta, o la fecha exacta para encontrar algo?",
    answer:
      "No siempre. Puedes empezar por palabra clave (especialmente en sentencias) y luego afinar con filtros cuando los tengas (fecha/sala/número, según el módulo).",
    category: "busqueda",
  },
  {
    question: "¿Qué hago si no encuentro lo que busco?",
    answer:
      "Ajusta términos y filtros por fecha, sala, número o materia. Si no aparece, repórtalo y lo incorporamos al flujo de revisión y mejora.",
    category: "busqueda",
  },
  {
    question:
      "¿Cómo es la forma correcta de citar la información de Venley en un trabajo académico o escrito legal?",
    answer:
      "En trabajos académicos y escritos legales se cita la fuente primaria (sentencia, gaceta o acto), no a Venley. Venley facilita encontrarla y verificarla.",
    category: "academico",
  },
  {
    question: "¿Puedo usar Venley para tesis, artículos, informes y trabajos de ascenso?",
    answer: "Sí. Está diseñado para investigación académica y profesional con fuentes verificables.",
    category: "academico",
  },
  {
    question: "¿Hay descuentos para universidades o estudiantes de Derecho?",
    answer:
      "Sí. Tenemos alianzas universitarias con condiciones preferenciales según convenio vigente. Escríbenos a contacto@venley.ai.",
    category: "academico",
  },
];

/**
 * Express FAQ subset for homepage (first 4 most important questions).
 * These map to the original FAQExpressSection questions.
 */
export const FAQ_EXPRESS: Array<Pick<FAQItem, "question" | "answer">> = [
  {
    question: "¿Qué cubre Venley hoy?",
    answer: `Incluye ${CLAIMS_METRICS.sentencias.value} sentencias del TSJ, ${CLAIMS_METRICS.gacetas.value} gacetas, ${CLAIMS_METRICS.actos.value} actos jurídicos y ${CLAIMS_METRICS.tratados.value} tratados de Venezuela en ${CLAIMS_METRICS.paisesTratados.value} países contraparte.`,
  },
  {
    question: "¿La IA reemplaza el criterio profesional?",
    answer:
      "No. El Sistema de Inteligencia Artificial Legal especializado acelera investigación inicial y facilita verificación documental cuando aplica.",
  },
  {
    question: "¿Cómo se actualiza la información?",
    answer:
      "La información se incorpora apenas se captura, normaliza, audita y prepara; además existe un proceso de correcciones para reportes de usuarios.",
  },
  {
    question: "¿Dónde veo todas las preguntas?",
    answer:
      "En la página completa de preguntas frecuentes encontrarás respuestas por categoría: cobertura, búsqueda, IA, académico y planes.",
  },
];
