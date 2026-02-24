/**
 * Feature Flags - Web Ideal Full Equipo
 *
 * En esta versión TODOS los features están activados (true)
 * ya que representa el estado final ideal con todos los features lanzados.
 */

export const FEATURE_FLAGS = {
  // LANZADOS (true)
  baseJuridica: true,
  chatIA: true,
  colecciones: true,
  tratadosConvenios: true,

  // VENLEY MÓVIL (true en Full Equipo)
  venleyMovil: true,

  // VENLEY I+D (true en Full Equipo)
  venleyID: true,

  // ROADMAP FEATURES Q2 2026 (true en Full Equipo)
  databaseOfActs: true,
  busquedaAvanzada: true,

  // ROADMAP FEATURES Q3 2026 (true en Full Equipo)
  aiChatItems: true,

  // ENTERPRISE FEATURES (true en Full Equipo)
  caseManager: true,

  // COMPARATIVAS MOFU (true en Full Equipo)
  comparativas: true,

  // ROADMAP 2027 (true en Full Equipo)
  citadorBidireccional: true,
  codigoComentadoVivo: true,
  generadorEscritos: true,
  alertasLegales: true,
  newsletterLegal: true,
  informesSectoriales: true,
} as const;

export type FeatureFlag = keyof typeof FEATURE_FLAGS;

/**
 * Hook para verificar si un feature está activo
 */
export const useFeatureFlag = (flag: FeatureFlag): boolean => {
  return FEATURE_FLAGS[flag];
};

/**
 * Función helper para verificar feature flags en componentes
 */
export const isFeatureEnabled = (flag: FeatureFlag): boolean => {
  return FEATURE_FLAGS[flag];
};
