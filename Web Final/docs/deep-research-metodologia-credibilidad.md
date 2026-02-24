# Deep Research: Metodologia de Investigacion y Credibilidad para Legal-Data/Legal-Tech

Fecha: 2026-02-18  
Estado: Research completado (pre-implementacion)  
Contexto: Relanzamiento web de Venley

## 1) Objetivo

Definir un marco metodologico de investigacion que permita demostrar, en web de marketing (sin exceso tecnico), que Venley opera como empresa seria de investigacion y tecnologia juridica.

La salida debe servir para tres audiencias simultaneas:

1. Visitantes (confianza comercial y profesional).
2. Google (calidad, transparencia, trazabilidad).
3. LLMs (facilidad para citar y comprender la base metodologica real).

## 2) Metodo aplicado (protocolo + plan with files)

- Protocolo base: `_System/PROTOCOLO_DEEP_MARKETING_RESEARCH.md`
- Plan con archivos: `.plan/task_plan_methodology_credibilidad_relaunch.md`
- Alcance: marcos oficiales de calidad, autenticidad, metadata, gobernanza IA y señales de confianza.
- Criterio de fuentes: priorizar estandares/organismos primarios (W3C, ISO, NIST, Google Search, EUR-Lex, govinfo, etc.).

## 3) Hallazgos centrales (resumen ejecutivo)

1. La credibilidad en legal-data no se gana con "claims de volumen", sino con **metodologia visible + trazabilidad + limites explicitos**.
2. Para marketing web, conviene mostrar un **resumen metodologico de 5-7 principios** y delegar detalle tecnico a una pagina dedicada.
3. En entornos legales, la confianza sube cuando existe **separacion explicita entre dato fuente, capa editorial y salida de IA**.
4. Google favorece contenido transparente sobre **quien produce, como produce y por que**; esto debe reflejarse en copy y estructura.
5. LLMs consumen mejor cuando hay informacion **estructurada, consistente y citable** (metadata, fecha de corte, actualizacion, fuente).
6. "Actualizacion diaria" debe expresarse como politica por prioridad/fuente, no como promesa absoluta universal.
7. Para legal AI, el estandar esperado ya es: **verificabilidad documental, supervision humana y limites claros de uso**.

## 4) Framework recomendado (nivel web marketing)

### Pilar A — Cobertura y Alcance Delimitado

Que mostrar:
- Que cubres (tipos de fuentes: sentencias, gacetas, actos, tratados).
- Que no cubres aun.
- Fecha de corte y nota de variabilidad.

Por que funciona:
- Reduce sobrepromesa.
- Aumenta confianza en precision.

Evidencia interna que lo respalda:
- Inventario de fuentes por tipo documental.
- Ultima fecha de ingestion por fuente.

### Pilar B — Trazabilidad y Proveniencia

Que mostrar:
- Cada documento debe enlazar o referenciar su fuente verificable.
- Politica de "fuente primaria" + historial de cambios relevante.

Por que funciona:
- En legal research, sin proveniencia no hay confianza.

Evidencia interna:
- IDs de documento.
- Registro de fuente de origen.
- Historial de versionado/correccion.

### Pilar C — Estandarizacion y Metadata

Que mostrar:
- Campos minimos normalizados (tipo de acto, fecha, organo, jurisdiccion, etc.).
- Consistencia de nomenclaturas y clasificacion.

Por que funciona:
- Demuestra proceso tecnico, no solo agregacion de PDFs.

Evidencia interna:
- Diccionario de datos.
- Reglas de normalizacion.
- Tasa de completitud por campo critico.

### Pilar D — Control de Calidad y Revision

Que mostrar:
- Validaciones automaticas + revision editorial/muestral.
- Politica de correcciones (como reportar y como se corrige).

Por que funciona:
- Convierte "base grande" en "base confiable".

Evidencia interna:
- Checklist QA.
- Logs de incidencias.
- SLA interno de correccion.

### Pilar E — Politica de Actualizacion y Versionado

Que mostrar:
- Frecuencia por prioridad de fuente (no promesa rigida global).
- Fecha de ultima actualizacion visible.

Por que funciona:
- Evita claims fragiles y mejora credibilidad operativa.

Evidencia interna:
- Job logs de ingestion.
- Tabla de frescura por categoria.

### Pilar F — Gobernanza de IA para Uso Legal

Que mostrar:
- IA asistiva, no sustituto de criterio profesional.
- Respuestas con respaldo documental verificable.
- Limites de cobertura y riesgo de error.

Por que funciona:
- Alinea expectativas con estandares eticos/profesionales.

Evidencia interna:
- Politica de uso de IA.
- Regla de citabilidad y verificacion humana.

### Pilar G — Transparencia Publica para SEO y LLM

Que mostrar:
- Pagina de metodologia resumida.
- Pagina de cobertura y fuentes.
- Fecha de corte, autoria/owner, ultima revision.

Por que funciona:
- Mejora entendibilidad para buscadores y modelos generativos.

Evidencia interna:
- Registry de claims.
- Changelog editorial.

## 5) Como justificar la metodologia sin sobrecargar la web

## Nivel 1 (Landing: micro-confianza, 2-4 lineas)

Copy tipo:
- "Nuestra base se construye con fuentes verificables, normalizacion de metadatos y control de calidad editorial."
- "Cada cifra publica indica fecha de corte y puede actualizarse."

Objetivo:
- Reducir friccion de confianza arriba del fold.

## Nivel 2 (Satelites: seccion concreta de metodologia)

En `/bases-de-datos` y modulos clave:
- "Como investigamos" en 3 pasos:
  1) Captura de fuentes.
  2) Estandarizacion y QA.
  3) Publicacion y actualizacion.
- 3 indicadores operativos (trazabilidad, frescura, consistencia).
- Nota de limites y correcciones.

Objetivo:
- Mostrar proceso real sin abrumar.

## Nivel 3 (Pagina dedicada de credibilidad metodologica)

Pagina recomendada: `/metodologia` (o `/metodologia-de-investigacion`)

Contenido:
- Alcance.
- Proceso.
- Fuentes y criterios.
- QA.
- Politica de actualizacion.
- Gobernanza IA.
- Politica de correcciones.

Objetivo:
- Ancla de autoridad para ventas, compliance, Google y LLMs.

## 6) Blueprint de arquitectura (pre-implementacion)

Secciones sugeridas para relanzamiento:

1. `Trust Strip metodologico` (landing)
- "Fuentes verificables"
- "Control de calidad"
- "Actualizacion por prioridad"

2. `How We Research` (landing o bases de datos)
- 3 cards: Captura / Normalizacion / QA+Publicacion

3. `Metodologia resumida` (bases de datos)
- 5 principios en formato escaneable.

4. `Politica de actualizacion`
- Tabla simple por tipo de fuente + ultima revision.

5. `Governance de IA`
- Limites + verificabilidad + responsabilidad de uso.

6. `Correcciones y feedback`
- Canal de reporte y compromisos de correccion.

7. `Fuente de claims`
- Pie de seccion estandar: origen interno + corte + variabilidad.

## 7) Requisitos para Google y LLM (operativos)

Minimo recomendado:

1. Metadata visible en paginas clave:
- `ultima actualizacion`
- `owner/editor responsable`
- `fecha de corte de cifras`

2. JSON-LD coherente:
- `Organization`
- `WebSite`
- `WebPage`
- `Dataset`/`DataCatalog` donde aplique a cobertura documental

3. Coherencia semantica:
- Mismo claim numerico en landing, satelites y activos LLM.
- Sin contradicciones entre precios, cobertura y alcance IA.

4. Politicas accesibles:
- Metodologia.
- Uso de IA.
- Correcciones.

## 8) Riesgos de credibilidad que se deben evitar

1. Claim sin fuente o sin fecha de corte.
2. Promesa absoluta de actualizacion universal.
3. Ambiguedad de alcance IA (que cubre y que no cubre).
4. Metricas comerciales sin metodologia minima visible.
5. Inconsistencia entre copy web y metadata estructurada.

## 9) Matriz de estandares y aplicacion practica

| Estandar / marco | Aporte | Aplicacion en web |
|---|---|---|
| Google: helpful content + transparencia Who/How/Why | Confianza editorial | Bloque de metodologia + owner + fecha de revision |
| Google: structured data para Dataset | Entendibilidad de datos | JSON-LD para catalogo/cobertura |
| W3C PROV-O | Proveniencia y trazabilidad | Modelo interno de fuente->proceso->publicacion (resumen visible) |
| W3C DCAT 3 | Catalogacion de datasets | Estructurar cobertura documental por catalogo |
| ELI (EU) | Identificadores legales consistentes | Normalizacion de metadata legal por documento |
| Akoma Ntoso | Estructura interoperable de docs legales | Referencia para modelado semantico de textos normativos |
| ISO/IEC 25012 | Calidad de datos | Completeness/accuracy/consistency en QA |
| ISO/IEC 27001 | Gestion de seguridad | Mensaje de control operativo y trazabilidad |
| ISO/IEC 27701 | Gobierno de privacidad | Politica de tratamiento y minimizacion |
| ISO 9001 | Sistema de calidad | Ciclo de mejora continua en metodologia |
| NIST AI RMF + GenAI Profile | Gestion de riesgos IA | Politica IA con limites, monitoreo y supervision |
| ABA Formal Opinion 512 + UK Judiciary guidance | Estandar profesional/legal para IA | Disclaimer de IA + verificacion humana obligatoria |
| FAIR Principles | Datos reutilizables y bien descritos | Metadata y accesibilidad semantica |
| DataCite metadata/versioning | Versionado y citabilidad | Changelog y versionado de datasets/fuentes |

## 10) Recomendacion final para Venley (antes de implementar UI)

Adoptar un "Minimum Credibility Pack" para relanzamiento:

1. Marco metodologico de 6 pilares (publico, resumido).
2. Claim registry interno (claim, fuente, corte, owner, ultima validacion).
3. Nota estandar de cifras en secciones cuantitativas.
4. Politica de IA visible y consistente con alcance real.
5. Metadata estructurada alineada a cobertura documental real.

Este paquete permite parecer y operar como empresa seria de investigacion-tecnologia sin convertir la landing en un whitepaper.

## 11) Fuentes utilizadas

- Google Search Central — Creating helpful, reliable, people-first content:  
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search Central — Dataset structured data:  
  https://developers.google.com/search/docs/appearance/structured-data/dataset
- W3C — PROV-O: The PROV Ontology:  
  https://www.w3.org/TR/prov-o/
- W3C — Data Catalog Vocabulary (DCAT) Version 3:  
  https://www.w3.org/TR/vocab-dcat-3/
- European Legislation Identifier (ELI):  
  https://op.europa.eu/en/web/eu-vocabularies/eli
- EUR-Lex Legal Notice (authenticity/OJ):  
  https://eur-lex.europa.eu/content/legal-notice/legal-notice.html
- US govinfo — About/Authenticity:  
  https://www.govinfo.gov/about
- OASIS standards catalog (incluye Akoma Ntoso en estandares OASIS):  
  https://www.oasis-open.org/standards/
- ISO/IEC 25012 Data quality model:  
  https://www.iso.org/standard/35736.html
- ISO/IEC 27001 Information security management:  
  https://www.iso.org/standard/27001
- ISO/IEC 27701 Privacy information management:  
  https://www.iso.org/standard/71670.html
- ISO 9001 Quality management systems:  
  https://www.iso.org/standard/62085.html
- NIST AI Risk Management Framework (AI RMF 1.0):  
  https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI RMF Generative AI Profile:  
  https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- ABA Formal Opinion 512 (GenAI legal ethics):  
  https://www.americanbar.org/content/dam/aba/administrative/professional_responsibility/ethics-opinions/aba-formal-opinion-512.pdf
- UK Judiciary — AI guidance (updated):  
  https://www.judiciary.uk/guidance-and-resources/artificial-intelligence-ai-in-the-courts-and-tribunals/
- AALL Principles and Standards for Legal Research Competency:  
  https://www.aallnet.org/pd/competencies/
- FAIR Principles (GO FAIR):  
  https://www.go-fair.org/fair-principles/
- DataCite Metadata Schema 4.6:  
  https://schema.datacite.org/meta/kernel-4.6/
- DataCite — Versioning support:  
  https://support.datacite.org/docs/versioning
- Anthropic prompt engineering (citations grounding):  
  https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview
- C2PA specification:  
  https://c2pa.org/specifications/specifications/1.3/index.html
