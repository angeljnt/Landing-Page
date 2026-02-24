/**
 * Standardized CTA copy across all pages for brand consistency.
 * Single source of truth for all call-to-action text.
 *
 * Usage:
 * - Import CTA_COPY in any component
 * - Use appropriate context (hero, product, pricing, etc.)
 * - Ensures consistent messaging and easier updates
 */

export const CTA_COPY = {
  /**
   * Homepage hero CTAs
   */
  hero: {
    primary: "Empieza gratis",
    secondary: "Ver precios",
  },

  /**
   * Product pages CTAs
   * Use primary as function to insert feature name
   */
  product: {
    primary: (feature: string) => `Probar ${feature}`,
    secondary: "Ver producto relacionado",
    // Alternative static primary if not using feature name:
    primaryStatic: "Probar ahora",
  },

  /**
   * Pricing page CTAs
   */
  pricing: {
    primary: "Crear cuenta gratis",
    secondary: "Ver producto",
    freePlan: "Empieza gratis",
    proPlan: "Ver acceso Pro",
  },

  /**
   * Corporate/Enterprise section CTAs
   */
  corporate: {
    primary: "Solicitar cotización",
    secondary: "Ver demos",
    alternative: "Contactar ventas",
  },

  /**
   * Bottom of pages / Final CTAs
   */
  bottom: {
    primary: "Crear cuenta gratis",
    secondary: "Ver preguntas frecuentes",
  },

  /**
   * Navigation/Links
   */
  navigation: {
    seeMore: "Ver más",
    goBack: "Volver",
    learnMore: "Conocer más",
    seeDetails: "Ver detalles",
  },

  /**
   * External links (app.venley.ai)
   */
  external: {
    createAccount: "Crear cuenta gratis",
    login: "Iniciar sesión",
    accessApp: "Ir a Venley",
  },
} as const;

/**
 * Helper function to get CTA copy with type safety
 */
export function getCTACopy(
  context: keyof typeof CTA_COPY,
  variant: string
): string {
  const contextCopy = CTA_COPY[context];
  if (!contextCopy) return "";

  const copy = (contextCopy as Record<string, unknown>)[variant];
  return typeof copy === "string" ? copy : "";
}

/**
 * Type-safe CTA contexts
 */
export type CTAContext = keyof typeof CTA_COPY;
export type CTAVariant<T extends CTAContext> = keyof (typeof CTA_COPY)[T];
