# Deep Research IA + CRO + Visual System (Web Relanzamiento)

Fecha: 2026-02-17  
Objetivo: elevar estructura, autoridad, engagement y conversión de landing + páginas satélite de Venley (SaaS legal B2B/B2C).  
Método: `_System/PROTOCOLO_DEEP_MARKETING_RESEARCH.md` + plan with files en `.plan/task_plan.md`.

## Fase 0 — Contexto y perfilamiento

- Tipo de negocio: SaaS legal, B2B/B2C.
- Mercado: LATAM con foco en Venezuela.
- Problema detectado: arquitectura de `Producto` dependía de `#hash` y no de subpáginas reales, reduciendo claridad de IA y profundidad comercial.
- Restricción: mantener consistencia visual con diseño actual y reforzar perfil enterprise.

## Fase 0.5 — Reconnaissance rápido (fuentes)

Hallazgos clave (síntesis):

1. Navegación accesible y robusta debe usar patrones de menu button/menubar con estados ARIA explícitos y comportamiento de teclado consistente.
2. IA clara requiere navegación que ayude a “saber dónde estoy y a dónde voy” con jerarquía visible.
3. Rendimiento (Core Web Vitals) sigue siendo factor clave en experiencia y conversión percibida.
4. CRO de formularios/checkout mejora al reducir fricción y simplificar flujo (evidencia Baymard).
5. Autoridad orgánica requiere contenido útil, confiable y estructurado (helpful content + structured data).

## Fase 1 — Síntesis aplicada al sitio de Venley

### Principios de arquitectura adoptados

1. `Producto` como hub + subpáginas reales por capability crítica.
2. Evitar “one-page overload” para módulos complejos (separar intención por página).
3. Mantener una sola taxonomía de navegación global (Producto, Soluciones, Recursos, Precio).
4. Diseñar cada satélite como “mini landing” con: propuesta de valor, evidencia visual, señales de confianza y CTA.
5. Instrumentar cada página para medir funnel por intención (no solo pageviews).

### Arquitectura objetivo (implementada)

- `/productos` (overview / mapa de módulos)
- `/productos/base-juridica`
- `/productos/tratados-convenios`
- `/productos/chat-ia`
- `/productos/colecciones`
- `/bases-de-datos`
- `/clientes`

Inferencia: esta estructura reduce ambigüedad de navegación y mejora profundidad comercial porque cada intención tiene una página con narrativa completa y CTA propio.

## Matriz de mejoras (páginas + secciones + tácticas)

| Página | Sección | Objetivo | Componente visual recomendado | Táctica CRO | Señal de authority | Medición |
|---|---|---|---|---|---|---|
| `/` | Hero | Captar atención y orientar | Mockup interactivo + tabs por feature | CTA dual (`Empieza gratis` + `Ver planes`) | Mensaje de cobertura jurídica concreta | CTR hero, scroll depth 25% |
| `/` | Feature pills | Demostrar capacidad real | Guided-through por módulo | Microcopy orientado a caso de uso | Mención de trazabilidad/fuentes | Click por pill, tiempo en mockup |
| `/` | Satellite section | Enviar tráfico calificado a páginas profundas | Cards con sublinks por sección | “Ver página” + chips de subsecciones | Arquitectura explícita por dominio | CTR hacia satélites, session path |
| `/productos` | Mapa de módulos | Claridad de suite | Grid de módulos + enlaces reales | Cada módulo con CTA “Explorar” | Framework operativo (Investigar→Interpretar→Operar) | Clicks a subpáginas, ruta de navegación |
| `/productos/base-juridica` | Cobertura núcleo | Validar capacidad documental | Cards por fuente + placeholders demo | CTA de prueba contextual | Métricas de cobertura y trazabilidad | Click CTA, tiempo en sección |
| `/productos/tratados-convenios` | Internacional | Mostrar ventaja diferencial | Mapa vectorial + sidebar + coverage bands | CTA orientado a módulo internacional | “1000+ tratados / 120+ países” | Interacción mockup, CTA click |
| `/productos/chat-ia` | IA verificable | Reducir objeción de confianza | Bloques “respuesta con fuente” + demo placeholder | Secuencia de adopción en 3 fases | Verificación de referencias documentales | Click a siguiente módulo, engagement |
| `/productos/colecciones` | Trabajo en equipo | Mostrar valor recurrente | Tablero conceptual + outcomes | CTA “Empezar con Colecciones” | Métricas de reducción de retrabajo | Conversion assisted paths |
| `/bases-de-datos` | Metodología | Sustentar credibilidad técnica | Pipeline visual + indicadores | CTA técnica para evaluador | Criterios editoriales y QA explícitos | Scroll 50%+, clicks internos |
| `/clientes` | Segmentos e impacto | Facilitar auto-identificación | Cards por perfil + KPI cards + placeholders casos | Copy por vertical + next-step | Resultados esperados por segmento | CTR por segmento, starts de signup |

## Componentes visuales que más elevan “enterprise feel”

1. Bloques de evidencia (coverage bands, KPIs, quality indicators).
2. Placeholders estructurados para media real (video demo, capturas, casos).
3. Secciones de “principios de confianza” para IA y datos.
4. Flujos operativos por etapas (3 pasos) para reducir complejidad percibida.
5. Mapa de producto como sistema (no lista plana de features).

## Tácticas CRO por capa

1. Hero por página con CTA específico al contexto (no CTA genérico).
2. Micro-copy anti-fricción cerca de CTA (ej: sin tarjeta, prueba rápida).
3. Señales de riesgo reducido (fuentes verificables, metodología, métricas).
4. Deep links internos para navegación de alta intención.
5. Cadena de continuidad entre páginas: Producto -> Datos -> Clientes -> Registro.

## Stack de herramientas recomendado (medición + optimización)

1. `GA4` para eventos por CTA, profundidad de scroll y rutas de navegación.
2. `Microsoft Clarity` para heatmaps, rage clicks y recordings.
3. `PostHog` o `LaunchDarkly` para experimentación/feature flags de variaciones de copy y layout.
4. Dashboard de KPIs por página satélite (CTR, engaged sessions, assisted conversions).

## Fase 2/Fase 3 — Implementación en código (resumen)

1. Se corrigió arquitectura de `Producto` con subpáginas reales (sin dependencia de hash para módulos críticos).
2. Se actualizó navbar para apuntar a rutas de producto especializadas.
3. Se enriquecieron páginas satélite con:
   - secciones visuales diferenciadas,
   - placeholders de media listos para reemplazo,
   - señales de autoridad y credibilidad,
   - mejores enlaces de continuidad.

## Fase 4 — Brechas y assets pendientes

Assets recomendados para reemplazar placeholders:

1. Video overview de plataforma (60-90s, 1920x1080).
2. Video módulo Tratados (zoom mapa + selección país + sidebar scroll).
3. Video módulo Chat IA (pregunta -> respuesta -> validación de fuentes).
4. Video módulo Colecciones (creación -> compartición -> reutilización).
5. Capturas reales por módulo (mínimo 1600x900).
6. 3-5 logos de clientes autorizados + 2 casos con métrica verificable.

## Fuentes (primarias y oficiales)

- W3C APG Menu Button Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/  
- W3C WAI Menus Tutorial: https://www.w3.org/WAI/tutorials/menus/  
- GOV.UK Design System (service navigation): https://design-system.service.gov.uk/patterns/navigate-a-service/  
- web.dev Core Web Vitals: https://web.dev/articles/vitals  
- Google Search Central (helpful content): https://developers.google.com/search/docs/fundamentals/creating-helpful-content  
- Google Search Central (structured data intro): https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data  
- Unbounce Conversion Benchmark Report (referencia de benchmarks): https://unbounce.com/conversion-benchmark-report/  
- Baymard Institute (checkout form usability): https://baymard.com/research/checkout-usability  
- Google Analytics 4 docs: https://developers.google.com/analytics/devguides/collection/ga4/events  
- Microsoft Clarity docs: https://learn.microsoft.com/en-us/clarity/  
- PostHog experiments docs: https://posthog.com/docs/experiments  
- LaunchDarkly experimentation docs: https://launchdarkly.com/docs/guides/experimentation  
- NN/g Information Scent: https://www.nngroup.com/articles/information-scent/  
- WCAG 2.2 Target Size: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html  
