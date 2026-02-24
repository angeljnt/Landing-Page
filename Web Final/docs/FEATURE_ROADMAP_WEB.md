# Feature Roadmap - Web Relanzamiento

Roadmap visual completo de features del sitio web de marketing de Venley.

---

## 📊 Estado Actual (Feb 2026)

### ✅ LANZADO (Live en producción)

| Feature | Ruta | Componentes | Estado |
|---------|------|-------------|---------|
| **Homepage** | `/` | HeroSection, ProblemSolution, etc. | ✅ Live |
| **Productos Overview** | `/productos` | - | ✅ Live |
| **Base de Datos** | `/productos/base-de-datos` | BaseJuridica.tsx | ✅ Live |
| **Tratados y Convenios** | `/productos/tratados-convenios` | TratadosConvenios.tsx | ✅ Live |
| **Asistente IA** | `/productos/chat-ia` | ChatIA.tsx | ✅ Live |
| **Colecciones** | `/productos/colecciones` | Colecciones.tsx | ✅ Live |
| **Cobertura** | `/bases-de-datos` | BasesDeDatos.tsx | ✅ Live |
| **Clientes (4 segmentos)** | `/clientes/:segmento` | ClientesSegmento.tsx | ✅ Live |
| **Precio** | `/precio` | PlansSection | ✅ Live |
| **Blog** | `/blog` | Blog.tsx | ✅ Live |
| **FAQ** | `/preguntas-frecuentes` | PreguntasFrecuentes.tsx | ✅ Live |

---

## 🔄 FASE 4: Venley Móvil (Q1 2026)

### Objetivo
Lanzar página de marketing para Venley Móvil con badges de App Store/Google Play.

### Features

| Feature | Ruta | Componentes | Feature Flag |
|---------|------|-------------|--------------|
| **Venley Móvil Landing** | `/venley-movil` | VenleyMovil.tsx | `venleyMovil` |
| **App Badges Section** | - | AppBadgesSection.tsx | - |
| **Screenshots Carousel** | - | (TBD) | - |

### Assets Necesarios
- [ ] Badge oficial App Store (SVG)
- [ ] Badge oficial Google Play (SVG)
- [ ] 3 screenshots de app iOS (9:16 ratio)

### Métricas
- N/A (app gratuita)

### Cambios Requeridos
1. Crear `VenleyMovil.tsx`
2. Crear `AppBadgesSection.tsx`
3. Agregar link en Header → Recursos
4. Agregar ruta en App.tsx
5. Activar feature flag `venleyMovil`

---

## 🔬 FASE 5: Venley I+D (Q1-Q2 2026)

### Objetivo
Lanzar sección completa de Venley I+D con 6 productos derivados de data propietaria.

### Features

| Feature | Ruta | Componentes | Feature Flag |
|---------|------|-------------|--------------|
| **Venley I+D Landing** | `/venley-id` | VenleyID.tsx | `venleyID` |
| **Citador Bidireccional** | `/venley-id/citador-bidireccional` | CitadorBidireccional.tsx | `citadorBidireccional` |
| **Código Comentado Vivo** | `/venley-id/codigo-comentado-vivo` | CodigoComentadoVivo.tsx | `codigoComentadoVivo` |
| **Generador de Escritos** | `/venley-id/generador-escritos` | GeneradorEscritos.tsx | `generadorEscritos` |
| **Alertas Legales** | `/venley-id/alertas-legales` | AlertasLegales.tsx | `alertasLegales` |
| **Newsletter Legal** | `/venley-id/newsletter-legal` | NewsletterLegal.tsx | `newsletterLegal` |
| **Informes Sectoriales** | `/venley-id/informes-sectoriales` | InformesSectoriales.tsx | `informesSectoriales` |

### Componentes Nuevos
- [x] ProductosDerivadosGrid.tsx
- [x] DiferenciacionIDSection.tsx

### Assets Necesarios
- [ ] 6 mockups de productos I+D (1920x1080 cada uno)
- [ ] Iconografía específica por producto

### Métricas
```typescript
citacionesBidireccionales: { value: "2M+", ... },
articulosComentados: { value: "50k+", ... },
hipervinculos: { value: "500k+", ... },
```

### Cambios Requeridos
1. Crear 7 páginas nuevas (landing + 6 satelitales)
2. Crear 2 componentes nuevos
3. Agregar menú "Venley I+D" en Header
4. Agregar 7 rutas en App.tsx
5. Activar 7 feature flags
6. Actualizar claims.ts con métricas I+D

---

## 📚 FASE 6: Database of Acts + Búsqueda Avanzada (Q2 2026)

### Objetivo
Lanzar páginas de marketing para Database of Acts y Búsqueda Avanzada v2.

### Features

| Feature | Ruta | Componentes | Feature Flag |
|---------|------|-------------|--------------|
| **Database of Acts** | `/productos/database-of-acts` | DatabaseOfActs.tsx | `databaseOfActs` |
| **Búsqueda Avanzada** | `/productos/busqueda-avanzada` | BusquedaAvanzada.tsx | `busquedaAvanzada` |

### Assets Necesarios
- [ ] Mockup Database of Acts (navegación por artículos)
- [ ] Mockup Búsqueda Avanzada (filtros magistrado, fecha, sala)

### Métricas
```typescript
actosEstructurados: { value: "200+", ... },
articulosNavegables: { value: "100k+", ... },
```

### Cambios Requeridos
1. Crear 2 páginas nuevas
2. Agregar en menú "Producto" del Header
3. Agregar 2 rutas en App.tsx
4. Activar 2 feature flags
5. **CRÍTICO**: Solo ejecutar DESPUÉS del lanzamiento real en producto

---

## 💬 FASE 7: AI Chat con Items (Q3 2026)

### Objetivo
Lanzar página de marketing para AI Chat con documentos específicos.

### Features

| Feature | Ruta | Componentes | Feature Flag |
|---------|------|-------------|--------------|
| **AI Chat con Items** | `/productos/ai-chat-items` | AIChatItems.tsx | `aiChatItems` |

### Assets Necesarios
- [ ] Mockup AI Chat con documento seleccionado
- [ ] Screenshots de conversación con referencias

### Cambios Requeridos
1. Crear página nueva
2. Agregar en menú "Producto" del Header
3. Agregar ruta en App.tsx
4. Activar feature flag

---

## 🏢 FASE 8: Case Manager (Q3-Q4 2026)

### Objetivo
Lanzar página de marketing para Case Manager (Enterprise).

### Features

| Feature | Ruta | Componentes | Feature Flag |
|---------|------|-------------|--------------|
| **Case Manager** | `/productos/case-manager` | CaseManager.tsx | `caseManager` |

### Assets Necesarios
- [ ] Mockup Case Manager dashboard
- [ ] Screenshots organización de casos

### Cambios Requeridos
1. Crear página nueva
2. Agregar en menú "Producto" del Header
3. Agregar ruta en App.tsx
4. Activar feature flag
5. Agregar badge "Enterprise" en UI

---

## 🆚 FASE 9: Comparativas MOFU (Q4 2026)

### Objetivo
Crear páginas de comparación SEO para competidores.

### Features

| Feature | Ruta | Componentes | Feature Flag |
|---------|------|-------------|--------------|
| **Venley vs Lexius** | `/comparativas/venley-vs-lexius` | VenleyVsLexius.tsx | `comparativas` |
| **Venley vs Microjuris** | `/comparativas/venley-vs-microjuris` | VenleyVsMicrojuris.tsx | `comparativas` |
| **Venley vs Pandectas** | `/comparativas/venley-vs-pandectas` | VenleyVsPandectas.tsx | `comparativas` |

### Assets Necesarios
- [ ] Tablas comparativas de features
- [ ] Screenshots comparativos
- [ ] Logos de competidores

### Cambios Requeridos
1. Crear 3 páginas nuevas
2. Crear componente ComparisonTable reutilizable
3. Agregar en menú "Recursos" del Header (opcional)
4. Agregar 3 rutas en App.tsx
5. Activar feature flag `comparativas`

---

## 🗺️ Roadmap Visual

```
Q1 2026                 Q2 2026                 Q3 2026                 Q4 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ LANZADO            🔄 FASE 4-5            🔄 FASE 6-7            🔄 FASE 8-9

Homepage                Venley Móvil           Database of Acts       Case Manager
Productos               Venley I+D (6)         Búsqueda Avanzada      Comparativas (3)
Base Datos                                     AI Chat Items
Tratados
Chat IA
Colecciones
Cobertura
Clientes (4)
Precio
Blog
FAQ
```

---

## 📈 Métricas por Fase

### Lanzado (Actual)
- **Sentencias**: 258k+
- **Actos**: 18k+
- **Gacetas**: 6k+
- **Tratados**: 1000+
- **Países**: 120+

### FASE 5 (Venley I+D)
- **Citaciones bidireccionales**: 2M+
- **Artículos comentados**: 50k+
- **Hipervínculos**: 500k+

### FASE 6 (Database of Acts)
- **Actos estructurados**: 200+
- **Artículos navegables**: 100k+

---

## 🎚️ Feature Flags por Fase

### Web_Relanzamiento (Producción)
```typescript
{
  // LANZADO
  baseJuridica: true,
  chatIA: true,
  colecciones: true,
  tratadosConvenios: true,

  // ROADMAP (todos false hasta lanzar)
  venleyMovil: false,
  venleyID: false,
  databaseOfActs: false,
  busquedaAvanzada: false,
  aiChatItems: false,
  caseManager: false,
  comparativas: false,
  // ...
}
```

### Web_Relanzamiento_Full_Equipo (Este repo)
```typescript
{
  // TODOS true para mostrar visión completa
  baseJuridica: true,
  chatIA: true,
  // ... todos los demás true
}
```

---

## 📋 Checklist de Implementación

Para cada fase, seguir este checklist:

- [ ] **Diseño**: Mockups aprobados por usuario
- [ ] **Componentes**: Crear componentes nuevos necesarios
- [ ] **Páginas**: Crear páginas satelitales
- [ ] **Routes**: Agregar rutas en App.tsx
- [ ] **Header**: Actualizar menús si aplica
- [ ] **Feature Flags**: Activar en Web_Relanzamiento cuando lancen
- [ ] **Claims**: Actualizar métricas con data real
- [ ] **Assets**: Screenshots y mockups finales
- [ ] **Testing**: Desktop, tablet, móvil
- [ ] **Accessibility**: Audit completo
- [ ] **Performance**: Lighthouse > 90
- [ ] **SEO**: Meta tags, Open Graph
- [ ] **Deploy**: Staging → Producción

---

## 🚀 Proceso de Lanzamiento

### 1. Preparación (Web_Relanzamiento_Full_Equipo)
- Crear componentes y páginas
- Testear localmente
- Obtener aprobación de diseño

### 2. Migración (Web_Relanzamiento)
- Copiar componentes de Full Equipo
- Copiar páginas
- Actualizar Header, App.tsx
- Activar feature flag en `false` inicialmente

### 3. Staging
- Deploy a staging
- Testing QA completo
- Aprobación stakeholders

### 4. Producción
- Activar feature flag en `true`
- Deploy a producción
- Monitorear analytics
- Validar métricas

---

## 📞 Contacto

**Propietario del Roadmap**: Marketing Team
**Última actualización**: 23 de febrero de 2026

---

**Venezolana de Tecnología Legal, S.A., RIF J505515551**
Maracaibo, Venezuela
