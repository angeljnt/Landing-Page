# Reorganizacion de IA Web: Landing Conversion-Focused + Paginas de Profundizacion

Fecha: 2026-02-19  
Estado: Propuesta estrategica lista para implementar

## 1) Metodo aplicado (protocolo + plan with files)

- Protocolo base: `_System/PROTOCOLO_DEEP_MARKETING_RESEARCH.md`
- Plan with files: `.plan/task_plan_reorganizacion_conversion_focused_2026-02-19.md`
- Auditoria real sobre codigo:
  - `Web_Relanzamiento/src/App.tsx`
  - `Web_Relanzamiento/src/pages/Index.tsx`
  - `Web_Relanzamiento/src/components/layout/Header.tsx`
  - `Web_Relanzamiento/src/components/layout/Footer.tsx`
  - `Web_Relanzamiento/src/pages/Productos.tsx`
  - `Web_Relanzamiento/src/pages/BasesDeDatos.tsx`
  - `Web_Relanzamiento/src/pages/Clientes.tsx`
  - `Web_Relanzamiento/src/pages/productos/*.tsx`

## 2) Estado actual (inventario)

## 2.1 Rutas actuales

- `/` (landing)
- `/productos`
- `/productos/base-de-datos`
- `/productos/tratados-convenios`
- `/productos/chat-ia`
- `/productos/colecciones`
- `/bases-de-datos`
- `/clientes`
- `/blog`, `/blog/:slug`
- Legales: `/aviso-legal`, `/politicas-de-cookies`, `/terminos-de-uso`, `/politicas-de-privacidad`

## 2.2 Secciones actuales de la landing (`Index.tsx`)

1. HeroSection  
2. MetricsBar  
3. CredibilityPackSection  
4. ProblemSolution  
5. HowItWorks  
6. AIChatSection  
7. SolutionsByPersona  
8. ComparisonTable  
9. TestimonialsSection  
10. PlansSection  
11. SatellitePagesSection  
12. FAQSection  
13. FinalCTASection

## 3) Diagnostico: por que hoy la landing puede cansar

1. Exceso de bloques para decision inicial.  
   La home mezcla descubrimiento, evaluacion profunda y cierre en un solo flujo largo.

2. Redundancia de confianza en varios puntos.  
   `MetricsBar`, `CredibilityPackSection`, `ComparisonTable`, `TestimonialsSection` y `FAQSection` repiten “prueba/autoridad” con alta friccion de lectura.

3. Profundizacion duplicada entre navbar y home.  
   `SatellitePagesSection` repite navegacion que ya existe en `Header.tsx`.

4. Pricing sin URL propia.  
   Hoy “Precio” depende de `/#planes`, lo que limita campañas, SEO y enlaces directos de evaluacion comercial.

5. FAQ excesivo en home.  
   El FAQ es robusto (bien hecho), pero su peso completo en la landing alarga el scroll y retrasa el CTA final.

## 4) Objetivo de reorganizacion

Convertir la home en una pagina de conversion corta y contundente, y usar las demas paginas para absorber dudas especificas de evaluacion.

Regla guia:
- Home = decidir “si me interesa probar”.
- Paginas internas = decidir “si me conviene contratar”.

## 5) IA objetivo (site map propuesto)

- `/` -> Landing conversion-focused (corta)
- `/productos` -> Hub de producto (vision general)
- `/productos/base-de-datos` -> Modulo 1
- `/productos/tratados-convenios` -> Modulo 2
- `/productos/chat-ia` -> Modulo 3
- `/productos/colecciones` -> Modulo 4
- `/bases-de-datos` -> Cobertura, metodologia, calidad, gobernanza y correcciones
- `/clientes` -> Segmentos, casos y adopcion
- `/precio` -> Planes y condiciones comerciales
- `/preguntas-frecuentes` -> FAQ completo
- `/blog` y `/blog/:slug` -> Educacion y autoridad editorial
- Legales en footer

## 6) Nueva landing (propuesta exacta de secciones)

## 6.1 Orden recomendado

1. **Hero + mockup interactivo** (mantener)  
   Objetivo: comunicar promesa principal en 5-8 segundos.

2. **Proof strip compacto** (fusion de parte de `MetricsBar`)  
   Objetivo: validar que el producto existe y tiene escala.

3. **Problema -> Resultado** (versión corta de `ProblemSolution`)  
   Objetivo: activar necesidad y claridad de beneficio.

4. **Como funciona (3 pasos)** (`HowItWorks`)  
   Objetivo: reducir complejidad percibida.

5. **Prueba social breve** (1-2 testimonios destacados + enlace a `/clientes`)  
   Objetivo: credibilidad sin sobrecargar.

6. **Preview de precio** (resumen + CTA a `/precio`)  
   Objetivo: acelerar decision comercial.

7. **FAQ express (4 preguntas max.) + enlace a FAQ completo**  
   Objetivo: remover objeciones principales sin alargar home.

8. **Final CTA**  
   Objetivo: cierre limpio.

## 6.2 Bloques que salen de home y van a profundidad

- `CredibilityPackSection` completo -> `/bases-de-datos`
- `AIChatSection` largo -> `/productos/chat-ia`
- `ComparisonTable` completo -> `/productos` o `/precio` (segun enfoque)
- `TestimonialsSection` largo -> `/clientes`
- `SatellitePagesSection` -> eliminar de home (la navegacion ya vive en header + enlaces contextuales)
- `FAQSection` completo -> `/preguntas-frecuentes`

## 7) Rol de cada pagina de profundizacion

## 7.1 `/productos`

Responde: “Que incluye exactamente el producto y como se conecta”.

Subsecciones:
1. Mapa de modulos
2. Flujo operativo integrado
3. Evidencia visual de producto
4. Enlaces a cada modulo

## 7.2 `/bases-de-datos`

Responde: “De donde salen los datos y que tan confiables son”.

Subsecciones:
1. Cobertura
2. Metodologia
3. Politica de actualizacion
4. Indicadores de calidad
5. Governance de claims
6. Gobernanza de IA
7. Politica de correcciones

## 7.3 `/clientes`

Responde: “Me sirve a mi tipo de operacion”.

Subsecciones:
1. Segmentos
2. Resultados esperados por segmento
3. Casos de uso con evidencia
4. Ruta de implementacion

## 7.4 `/precio` (nueva)

Responde: “Cuanto cuesta, que incluye y como elegir”.

Subsecciones:
1. Planes (free/pro)
2. Diferencias por plan
3. Condiciones comerciales clave
4. Nota fiscal (IVA)
5. FAQ de pricing

## 7.5 `/preguntas-frecuentes` (nueva)

Responde: “Dudas operativas y de alcance sin friccion”.

Subsecciones:
1. General
2. Cobertura y datos
3. Busqueda
4. IA
5. Uso academico
6. Planes y cuenta

## 8) Arquitectura recomendada del header

## 8.1 Top-level (desktop y mobile)

- Producto
- Cobertura y calidad
- Clientes
- Precio
- Recursos
- CTA primario: Empieza gratis

## 8.2 Dropdown por top-level

### Producto
- Vision general
- Base de Datos
- Tratados y Convenios
- Chat IA
- Colecciones

### Cobertura y calidad
- Bases de Datos (overview)
- Cobertura
- Metodologia
- Gobernanza de IA
- Correcciones

### Clientes
- Segmentos
- Casos de uso
- Implementacion

### Recursos
- Blog
- Preguntas frecuentes

Notas:
- No duplicar “Precio” dentro de otros menus.
- Enlaces legales en footer, no en navegacion principal.
- Evitar que la navegacion funcione como sitemap total.

## 9) Mapa de objeciones -> pagina destino

- “No se que incluye” -> `/productos`
- “No confio en la fuente” -> `/bases-de-datos`
- “No se si aplica para mi” -> `/clientes`
- “No entiendo precio/planes” -> `/precio`
- “Tengo dudas especificas” -> `/preguntas-frecuentes`

## 10) Plan with files para implementacion

## 10.1 Archivos a tocar

- `Web_Relanzamiento/src/pages/Index.tsx`
- `Web_Relanzamiento/src/components/layout/Header.tsx`
- `Web_Relanzamiento/src/components/layout/Footer.tsx`
- `Web_Relanzamiento/src/App.tsx`
- `Web_Relanzamiento/src/components/sections/MetricsBar.tsx`
- `Web_Relanzamiento/src/components/sections/ProblemSolution.tsx`
- `Web_Relanzamiento/src/components/sections/HowItWorks.tsx`
- `Web_Relanzamiento/src/components/sections/PlansSection.tsx` (o mover resumen a bloque home nuevo)
- `Web_Relanzamiento/src/components/sections/TestimonialsSection.tsx` (home breve o mover)
- `Web_Relanzamiento/src/components/sections/FAQSection.tsx` (versión express)
- `Web_Relanzamiento/src/pages/Precio.tsx` (nuevo)
- `Web_Relanzamiento/src/pages/PreguntasFrecuentes.tsx` (nuevo)

## 10.2 Secuencia sugerida

1. Crear `/precio` y `/preguntas-frecuentes` + rutas en `App.tsx`.
2. Reducir landing a 8 secciones (quitar bloques largos).
3. Ajustar header para IA final y enlaces nuevos.
4. Ajustar footer para nueva arquitectura.
5. Añadir enlaces contextuales entre paginas (cross-linking por objecion).

## 11) Criterios de exito (medibles)

1. Menor scroll medio en home antes del primer CTA.
2. Mayor CTR desde home hacia CTA primario y `/precio`.
3. Mayor % de sesiones que pasan de home a paginas de evaluacion (`/productos`, `/bases-de-datos`, `/clientes`, `/precio`).
4. Mayor conversion a registro desde rutas de evaluacion profunda.

## 12) Fuentes de referencia usadas para esta reorganizacion

- Google Search Central — Helpful content (Who/How/Why):  
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search Central — URL structure best practices:  
  https://developers.google.com/search/docs/crawling-indexing/url-structure
- Google Search Central — Link best practices:  
  https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- W3C WAI — Menus tutorial:  
  https://www.w3.org/WAI/tutorials/menus/
- GOV.UK Design System — Navigate a service:  
  https://design-system.service.gov.uk/patterns/navigate-a-service/
- CXL — Landing page infrastructure / conversion principles:  
  https://cxl.com/es/blog/landing-page-infrastructure/
- Baymard — Main navigation friction findings:  
  https://baymard.com/blog/main-navigation-product-categories
