# Navbar IA Research (SaaS B2B/B2C)

Fecha: 2026-02-16

## Objetivo
Definir una arquitectura de navegación profesional para `Web_Relanzamiento` evitando duplicidad de menús y agregando subsecciones desplegables por click.

## Método (adaptado de PROTOCOLO_DEEP_MARKETING_RESEARCH.md)
- Fase 0: revisión de estructura actual y problemas detectados.
- Fase 0.5: reconnaissance rápido de fuentes UX/UI sobre navegación, accesibilidad y jerarquía.
- Fase 1: síntesis aplicada al contexto SaaS (B2B/B2C).
- Fase 2: implementación en código y validación de build.

## Problemas detectados en el header anterior
- Duplicidad de categorías en home (`Productos/Bases de Datos/Clientes/Blog` + `Producto/Soluciones/Planes/FAQ`).
- Sin estructura jerárquica explícita por subsecciones.
- Menor claridad de IA para usuarios nuevos y recurrentes.

## Principios aplicados
1. Máximo de categorías globales escaneables y consistentes.
2. Submenús con agrupación semántica + microdescripción.
3. Un solo sistema de navegación global, no dos compitiendo en el mismo nivel visual.
4. Enlaces de subsección con anclajes reales (`#id`) en páginas satélite.
5. Patrones accesibles para menús desplegables (teclado, escape, estado expandido).

## Arquitectura resultante
- Top-level global:
  - Producto
  - Soluciones
  - Recursos
  - Precios
- Cada top-level (excepto Precios) despliega subsecciones por click.
- CTA persistentes:
  - Ingresar a Venley
  - Empieza gratis

## Evidencia/fuentes usadas
- W3C WAI Menus Tutorial:
  - https://www.w3.org/WAI/tutorials/menus/
  - https://www.w3.org/WAI/tutorials/menus/structure/
  - https://w3c.github.io/wai-website/tutorials/menus/flyout/
- WAI-ARIA Authoring Practices (menu button / menubar):
  - https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
  - https://www.w3.org/WAI/ARIA/apg/patterns/menubar/
- GOV.UK Navigate a service pattern:
  - https://design-system.service.gov.uk/patterns/navigate-a-service/
- IA guidance (etiquetas claras y estructura):
  - https://www.digital.govt.nz/standards-and-guidance/design-and-ux/content-design-guidance/research-plan-maintain/information-architecture-ia

## Cambios implementados en código
- Header con submenús desktop + acordeón móvil:
  - `src/components/layout/Header.tsx`
- IDs reales para deep-links de subsecciones:
  - `src/pages/Productos.tsx` (`#modulos`, `#tratados-convenios`, `#chat-ia`)
  - `src/pages/BasesDeDatos.tsx` (`#cobertura`, `#metodologia`)
  - `src/pages/Clientes.tsx` (`#despachos`, `#empresas`, `#academia`, `#independiente`)

## Validación
- Build: `npm run build:dev` exitoso.
