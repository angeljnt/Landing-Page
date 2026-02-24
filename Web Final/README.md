# Web Relanzamiento Full Equipo

**Versión completa ideal** - Sitio web de marketing de Venley como si TODOS los features del roadmap ya existieran.

---

## 🎯 Propósito

Este directorio contiene la **versión objetivo completa** del sitio web de marketing de Venley, con TODOS los features y productos planificados implementados como si ya estuvieran lanzados.

**Diferencia con Web_Relanzamiento:**
- **Web_Relanzamiento_Full_Equipo (este repo)**: Versión completa para planificación, diseño, mockups y onboarding de equipo. Feature flags TODOS en `true`.
- **Web_Relanzamiento (repo de producción)**: Versión actual con solo features lanzados. Feature flags controlados progresivamente.

---

## 📂 Estructura del Proyecto

```
Web_Relanzamiento_Full_Equipo/
├── src/
│   ├── pages/
│   │   ├── Index.tsx                    # Homepage
│   │   ├── Productos.tsx                # Overview de productos
│   │   ├── VenleyMovil.tsx              # Venley Móvil landing
│   │   ├── VenleyID.tsx                 # Venley I+D landing
│   │   ├── productos/
│   │   │   ├── BaseJuridica.tsx
│   │   │   ├── TratadosConvenios.tsx
│   │   │   ├── ChatIA.tsx
│   │   │   ├── Colecciones.tsx
│   │   │   └── [Más productos...]
│   │   └── venley-id/
│   │       ├── CitadorBidireccional.tsx
│   │       ├── CodigoComentadoVivo.tsx
│   │       ├── GeneradorEscritos.tsx
│   │       ├── AlertasLegales.tsx
│   │       ├── NewsletterLegal.tsx
│   │       └── InformesSectoriales.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Header con TODOS los menús
│   │   │   ├── Footer.tsx
│   │   │   └── HashScrollHandler.tsx
│   │   ├── sections/
│   │   │   ├── ProductosDerivadosGrid.tsx    # Grid Venley I+D
│   │   │   ├── AppBadgesSection.tsx          # Badges App Store/Google Play
│   │   │   ├── DiferenciacionIDSection.tsx   # Por qué I+D es único
│   │   │   └── [Más secciones...]
│   │   └── shared/
│   │       ├── TrustCtaBlock.tsx
│   │       ├── AssetPlaceholder.tsx
│   │       └── [Más compartidos...]
│   │
│   └── lib/
│       ├── featureFlags.ts              # TODOS los flags en true
│       ├── claims.ts                    # Métricas completas roadmap
│       └── [Más utils...]
│
├── docs/
│   ├── FEATURE_ROADMAP_WEB.md          # Roadmap visual completo
│   └── COMPONENTES_REUTILIZABLES.md    # Guía de componentes
│
└── README.md (este archivo)
```

---

## 🚀 Features Implementados

### ✅ Lanzados (Live en producción)
- Base de Datos (sentencias, gacetas, actos)
- Tratados y Convenios
- Asistente IA con fuentes
- Colecciones

### 🔄 Roadmap (En este repo como si ya existieran)
- **Venley Móvil**: App iOS gratuita con badges App Store/Google Play
- **Venley I+D**: 6 productos derivados de data propietaria
  - Citador Bidireccional
  - Código Comentado Vivo
  - Generador de Escritos con IA
  - Alertas Legales por Materia
  - Newsletter Legal Semanal
  - Informes Sectoriales (Enterprise)
- **Database of Acts**: Actos estructurados con artículos navegables
- **Búsqueda Avanzada v2**: Filtros magistrado, fecha, sala
- **AI Chat con Items**: Chat con documentos específicos
- **Case Manager**: Organización de casos (Enterprise)

---

## 🎨 Arquitectura de Navegación

### Header con 5 grupos de menú:

1. **Producto** (Layers3 icon)
   - Producto completo
   - Base de Datos
   - Tratados y Convenios
   - Asistente IA con fuentes
   - Colecciones
   - [Más productos según roadmap]

2. **Venley I+D** (FlaskConical icon) 🆕
   - Qué es Venley I+D
   - Citador Bidireccional
   - Código Comentado Vivo
   - Generador de Escritos
   - Alertas Legales
   - Newsletter Legal
   - Informes Sectoriales

3. **Cobertura y calidad** (Database icon)
   - Cobertura
   - Metodología
   - Gobernanza de IA
   - Correcciones

4. **Clientes** (Users icon)
   - Firmas de Abogados
   - Empresas (Departamentos Legales)
   - Academia (Profesores y Estudiantes)
   - Abogados en Libre Ejercicio

5. **Recursos** (LibraryBig icon)
   - Blog
   - Preguntas frecuentes
   - Venley Móvil 🆕

---

## 🧩 Componentes Reutilizables Clave

### ProductosDerivadosGrid
Grid 2x3 con los 6 productos de Venley I+D. Usado en `/venley-id`.

```tsx
import { ProductosDerivadosGrid } from "@/components/sections/ProductosDerivadosGrid";

<ProductosDerivadosGrid />
```

### AppBadgesSection
Badges de App Store (activo) y Google Play (próximamente). Usado en `/venley-movil`.

```tsx
import { AppBadgesSection } from "@/components/sections/AppBadgesSection";

<AppBadgesSection />
```

### DiferenciacionIDSection
Explica por qué Venley I+D es único (moat, data propietaria, acumulativo). Usado en `/venley-id`.

```tsx
import { DiferenciacionIDSection } from "@/components/sections/DiferenciacionIDSection";

<DiferenciacionIDSection />
```

### AssetPlaceholder
Placeholders para mockups visuales. Acepta `badge`, `title`, `description`, `hint`, `ratio`.

```tsx
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

<AssetPlaceholder
  badge="Mockup interactivo"
  title="Vista del Citador Bidireccional"
  description="Interfaz mostrando sentencia con artículos citados"
  hint="Screenshot 1920x1080 de la interfaz real"
  ratio="wide"
/>
```

Ver [COMPONENTES_REUTILIZABLES.md](./docs/COMPONENTES_REUTILIZABLES.md) para guía completa.

---

## 🎚️ Feature Flags

**TODOS los feature flags están en `true`** en este repo para mostrar la versión completa.

```typescript
// src/lib/featureFlags.ts
export const FEATURE_FLAGS = {
  // Lanzados
  baseJuridica: true,
  chatIA: true,
  colecciones: true,
  tratadosConvenios: true,

  // Roadmap (todos true aquí)
  venleyMovil: true,
  venleyID: true,
  databaseOfActs: true,
  busquedaAvanzada: true,
  aiChatItems: true,
  caseManager: true,
  comparativas: true,
  citadorBidireccional: true,
  codigoComentadoVivo: true,
  generadorEscritos: true,
  alertasLegales: true,
  newsletterLegal: true,
  informesSectoriales: true,
};
```

---

## 📊 Métricas (claims.ts)

Métricas completas incluyendo roadmap:

```typescript
export const CLAIMS_METRICS = {
  // Lanzados
  sentencias: { value: "258k+", ... },
  actos: { value: "18k+", ... },
  gacetas: { value: "6k+", ... },
  tratados: { value: "1000+", ... },

  // Roadmap
  actosEstructurados: { value: "200+", ... },
  articulosNavegables: { value: "100k+", ... },
  hipervinculos: { value: "500k+", ... },
  citacionesBidireccionales: { value: "2M+", ... },
  articulosComentados: { value: "50k+", ... },
};
```

---

## 🛠️ Desarrollo Local

### Instalación
```bash
cd Web_Relanzamiento_Full_Equipo
npm install
```

### Desarrollo
```bash
npm run dev
```

### Build
```bash
npm run build
```

---

## 🎨 Patrones de Diseño

### Páginas Satelitales Venley I+D
Todas las páginas `/venley-id/*` siguen el mismo patrón:

1. **Hero section** con badge "Venley I+D / [Producto]"
2. **AssetPlaceholder** para mockup visual (1920x1080 wide)
3. **3 Pillars Grid** explicando características clave
4. **TrustCtaBlock** con métricas y CTAs

Ver ejemplo en `src/pages/venley-id/CitadorBidireccional.tsx`.

### Mobile-First Responsive
- Todos los componentes tienen mobile variants
- Breakpoints: 320px, 768px, 1024px, 1440px
- Testear en móvil, tablet y desktop

---

## 📝 Messaging Crítico

### ✅ Mensajes aprobados:
- "Avanzamos tecnología e investigación legal en paralelo"
- "Te ayudamos a generar conocimiento con más conocimiento y tecnología"
- "Productos únicos sobre investigación propia"
- "Moat defendible construido sobre data propietaria"

### ❌ Mensajes NO usar:
- ~~"Grafo legal estructurado"~~ (rechazado por usuario)
- ~~Precios en planes Corporativos~~ (solo tipos: Libre Ejercicio, Firmas, Departamentos)
- ~~Mencionar gobierno/tribunales~~ (aunque los atendamos, no mencionar públicamente)

### Venley I+D (NO "Productos Derivados")
- Usar "Venley I+D" como marca para productos de investigación
- Enfatizar que son únicos, construidos sobre data propietaria
- Comparación con Bloomberg Terminal cuando sea relevante

---

## 🚦 Uso de Este Repo

### ✅ Casos de uso válidos:
1. **Planificación**: Diseñar flujos completos antes de implementar
2. **Mockups y diseño**: Crear assets visuales para features futuros
3. **Onboarding de equipo**: Mostrar visión completa del producto
4. **Testing de messaging**: Probar copy y estructura de páginas
5. **Referencia de componentes**: Ver cómo usar componentes reutilizables

### ❌ NO usar para:
1. **Deploy a producción**: Este NO es el repo de producción
2. **Demo a clientes**: Usar solo features lanzados (Web_Relanzamiento)
3. **Comunicación externa**: Mencionar solo features reales

---

## 🔄 Migración a Web_Relanzamiento

Cuando un feature se lance:

1. **Activar feature flag** en `Web_Relanzamiento/src/lib/featureFlags.ts`
2. **Copiar componentes** de Full Equipo a Web_Relanzamiento
3. **Copiar páginas** correspondientes
4. **Actualizar Header.tsx** en Web_Relanzamiento para mostrar nuevos links
5. **Actualizar App.tsx** con nuevas rutas
6. **Actualizar claims.ts** con métricas reales (NO proyectadas)
7. **Testear** en staging antes de producción

---

## 📚 Documentación Adicional

- [FEATURE_ROADMAP_WEB.md](./docs/FEATURE_ROADMAP_WEB.md) - Roadmap visual completo
- [COMPONENTES_REUTILIZABLES.md](./docs/COMPONENTES_REUTILIZABLES.md) - Guía de componentes

---

## 🤝 Contacto

**Propietario**: Marketing Team
**Email**: contacto@venley.ai
**Última actualización**: 23 de febrero de 2026

---

**Venezolana de Tecnología Legal, S.A., RIF J505515551**
Maracaibo, Venezuela
