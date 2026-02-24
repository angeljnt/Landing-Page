export type ClaimMetric = {
  label: string;
  value: string;
  detail: string;
};

export const CLAIMS_SOURCE = {
  owner: "Tablero interno de cobertura Venley",
  cutOff: "Feb 2026",
  note: "Cifras sujetas a actualización continua.",
};

export const CLAIMS_METRICS = {
  sentencias: {
    label: "Sentencias del TSJ",
    value: "258k+",
    detail: "Indexadas y verificadas",
  } satisfies ClaimMetric,
  gacetas: {
    label: "Gacetas Oficiales",
    value: "6k+",
    detail: "Con trazabilidad documental",
  } satisfies ClaimMetric,
  actos: {
    label: "Actos Jurídicos",
    value: "18k+",
    detail: "Leyes, decretos y resoluciones",
  } satisfies ClaimMetric,
  tratados: {
    label: "Tratados y convenios",
    value: "1000+",
    detail: "Bilaterales y multilaterales vinculados con Venezuela",
  } satisfies ClaimMetric,
  paisesTratados: {
    label: "Países contraparte",
    value: "120+",
    detail: "Navegables por mapa y panel lateral",
  } satisfies ClaimMetric,
  frecuencia: {
    label: "Ingreso de nueva información",
    value: "Continuo",
    detail: "Publicación al completar captura, normalización y auditoría",
  } satisfies ClaimMetric,
  actosEstructurados: {
    label: "Actos estructurados",
    value: "200+",
    detail: "Códigos y leyes con artículos navegables",
  } satisfies ClaimMetric,
  articulosNavegables: {
    label: "Artículos navegables",
    value: "100k+",
    detail: "Con hipervínculos y referencias cruzadas",
  } satisfies ClaimMetric,
  hipervinculos: {
    label: "Hipervínculos automáticos",
    value: "500k+",
    detail: "Entre artículos, sentencias y documentos",
  } satisfies ClaimMetric,
  citacionesBidireccionales: {
    label: "Relaciones bidireccionales",
    value: "2M+",
    detail: "Entre sentencias y artículos citados",
  } satisfies ClaimMetric,
  articulosComentados: {
    label: "Artículos enriquecidos",
    value: "50k+",
    detail: "Con contexto jurisprudencial y reformas",
  } satisfies ClaimMetric,
};

export function getClaimsFootnote(customOwner?: string) {
  const owner = customOwner ?? CLAIMS_SOURCE.owner;
  return `Corte ${CLAIMS_SOURCE.cutOff}. Fuente: ${owner}. ${CLAIMS_SOURCE.note}`;
}
