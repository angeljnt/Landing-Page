# Product Page Standards

This document defines the standardized structure, components, and conventions for all product pages in the Venley marketing website.

## Overview

All product pages follow a compositional pattern using reusable components while maintaining flexibility for unique features. This ensures consistency without sacrificing the ability to showcase product-specific elements.

## Standard Product Page Structure

### Recommended Section Order

```tsx
<Header />
<Breadcrumb /> // Always include for nested routes
<main>
  <ProductHero />              // Required
  <MetricsGrid />              // Optional - data volume/coverage stats
  <FeatureCardsGrid />         // Core features/modules/pillars
  /* UNIQUE SECTIONS HERE */   // Product-specific mockups, workflows, etc.
  <UseCasesPanel />            // Optional - audience-specific scenarios
  <AssetPair />                // Optional - video/image showcases
  <TrustCtaBlock />            // Required - final conversion CTA
</main>
<Footer />
```

### Component Usage Guidelines

#### 1. **ProductHero** (Required)
- **Purpose**: Standardized hero section with category, title, description, and CTAs
- **Data Type**: `ProductHeroData`
- **Key Properties**:
  - `category`: Breadcrumb-style category (e.g., "Producto / Chat IA")
  - `title`: Main value proposition
  - `description`: Supporting copy
  - `primaryCta`: Main action button
  - `secondaryCta`: Optional secondary action

**Example**:
```tsx
const heroData: ProductHeroData = {
  category: "Producto / Chat IA",
  title: "Sistema de IA Legal para acelerar investigación",
  description: "Diseñado para equipos que necesitan velocidad con control.",
  primaryCta: {
    label: "Probar Asistente IA",
    href: "https://app.venley.ai",
  },
  secondaryCta: {
    label: "Ver Colecciones",
    to: "/productos/colecciones",
  },
};
```

#### 2. **MetricsGrid** (Optional)
- **Purpose**: Display data volume, coverage stats, or key performance indicators
- **Data Type**: `MetricCard[]`
- **When to Use**: When you need to communicate quantitative value (sentencias count, coverage, speed)
- **Layout**: 3-column grid on desktop, responsive on mobile

**Example**:
```tsx
const metrics: MetricCard[] = [
  {
    label: "Cobertura documental",
    value: "282k+",
    description: "Registros estructurados para consulta rápida.",
  },
  // ... 2 more metrics
];

<MetricsGrid metrics={metrics} title="Indicadores clave" />
```

#### 3. **FeatureCardsGrid** (Core Features)
- **Purpose**: Display product modules, pillars, agents, or capabilities
- **Data Type**: `FeatureCard[]`
- **Layout Options**: 3 or 4 columns
- **Key Properties**:
  - `title`: Feature name
  - `icon`: Lucide icon component
  - `dataPoint`: Optional stat/tagline (displayed as primary-colored text)
  - `description`: Feature explanation

**Example**:
```tsx
const features: FeatureCard[] = [
  {
    title: "Respuesta con fuente",
    icon: Quote,
    dataPoint: "258k+ decisiones", // Optional
    description: "Trazabilidad documental para facilitar verificación.",
  },
  // ... more features
];

<FeatureCardsGrid
  title="Principios de confianza"
  subtitle="Optional subtitle for context"
  features={features}
  columns={3}
  className="py-12 lg:py-16"
/>
```

#### 4. **UseCasesPanel** (Optional)
- **Purpose**: Showcase audience-specific use cases
- **Data Type**: `UseCaseCard[]`
- **Naming Convention**: ALWAYS use `audience` property (not "persona", "need", or "scenario")
- **Layout**: 2-column grid inside a surface panel

**Example**:
```tsx
const useCases: UseCaseCard[] = [
  {
    icon: Briefcase,
    audience: "Firmas de Abogados", // Standardized naming
    description: "Producción de escritos largos con trazabilidad completa.",
  },
  // ... more use cases
];

<UseCasesPanel
  title="¿Para quién es este producto?"
  subtitle="Optional context"
  cases={useCases}
/>
```

#### 5. **AssetPair** (Optional)
- **Purpose**: Display two complementary assets (videos, images, diagrams)
- **Data Type**: `[AssetPlaceholder, AssetPlaceholder]` (tuple of 2)
- **Asset Types**: `"image" | "video" | "diagram"`

**Example**:
```tsx
const assetPair: [AssetPlaceholder, AssetPlaceholder] = [
  {
    title: "Video: consulta compleja",
    description: "Recorrido completo del flujo de trabajo.",
    type: "video",
    dimensions: "1920x1080",
  },
  {
    title: "Captura de interfaz",
    description: "Visual clave para ventas.",
    type: "image",
    dimensions: "1600x900",
  },
];

<AssetPair
  title="Demostración en acción"
  subtitle="Optional context"
  assets={assetPair}
/>
```

#### 6. **TrustCtaBlock** (Required)
- **Purpose**: Final conversion CTA with trust points
- **Properties**:
  - `title`: Compelling headline
  - `description`: Supporting copy
  - `trustPoints`: Array of 3-4 trust bullets
  - `primaryLabel` / `primaryHref`: Main CTA (optional on some pages)
  - `secondaryLabel` / `secondaryTo`: Optional secondary link
  - `footnoteOwner`: Attribution for claims/metrics

**Example**:
```tsx
<TrustCtaBlock
  title="Asistente IA para respuestas rápidas"
  description="Consulta, valida y decide en segundos."
  trustPoints={["Trazabilidad por fuente", "Validación en pantalla", "Uso responsable de IA"]}
  primaryLabel="Probar Asistente IA"
  primaryHref="https://app.venley.ai"
  secondaryLabel="Ver Base de Datos"
  secondaryTo="/productos/base-de-datos"
  footnoteOwner="Indicadores internos de uso del Asistente IA"
/>
```

## Naming Conventions

### Consistent Terminology

| ❌ Avoid | ✅ Use Instead |
|---------|---------------|
| `persona`, `need`, `scenario` | `audience` (in UseCaseCard) |
| `copy`, `text`, `detail` | `description` (standardized across all types) |
| `tagline`, `stat` | `dataPoint` (in FeatureCard) |

### Property Naming Pattern

- **Labels/Titles**: `title`, `label`, `name`
- **Descriptions**: Always use `description` (not `copy`, `detail`, `text`)
- **Optional Stats**: `dataPoint` (for highlighting key numbers)
- **Actions**: `primaryCta`, `secondaryCta` (for hero CTAs)

## TypeScript Types

All product page data types are defined in `/src/types/productPages.ts`:

```typescript
import type {
  ProductHeroData,
  MetricCard,
  FeatureCard,
  UseCaseCard,
  WorkflowStep,
  AssetPlaceholder,
} from "@/types/productPages";
```

## Unique Sections

### When to Use Custom Sections

Not all product pages need to be identical. Use custom sections when:

1. **Interactive Mockups**: Product has a unique interactive demo (e.g., TratadosConvenios map, AgentesIA workflow)
2. **Special Workflows**: Product requires a specific workflow visualization
3. **Training/Induction**: Enterprise features need special onboarding messaging
4. **Multi-Step Processes**: Complex products benefit from custom step-by-step flows

### Placement of Unique Sections

Insert unique sections between standard components where they make most sense:

```tsx
<ProductHero />
<MetricsGrid />

{/* UNIQUE: Interactive mockup */}
<section>
  <TratadosConveniosMockup />
</section>

<FeatureCardsGrid />
<AssetPair />
<TrustCtaBlock />
```

## Breadcrumbs

### Required for All Nested Routes

Every product page MUST include breadcrumbs for navigation context:

```tsx
<div className="container mx-auto px-4 lg:px-8 pt-24">
  <Breadcrumb
    items={[
      { label: "Inicio", href: "/" },
      { label: "Productos", href: "/productos" },
      { label: "Chat IA" }, // Current page, no href
    ]}
  />
</div>
```

### Breadcrumb Naming

Use the DISPLAY name (not URL slug):
- ✅ "Chat IA" (display name)
- ❌ "chat-ia" (URL slug)

## Migration Checklist

When creating or updating a product page:

- [ ] Uses `ProductHero` with proper `ProductHeroData` type
- [ ] Includes breadcrumbs (if nested route)
- [ ] Uses standardized components where appropriate
- [ ] Imports types from `/src/types/productPages.ts`
- [ ] Follows consistent naming (e.g., `audience` not `persona`)
- [ ] Includes `TrustCtaBlock` at the end
- [ ] Preserves unique/custom sections where needed
- [ ] Visual appearance matches original design
- [ ] All CTAs are functional
- [ ] Responsive design works on mobile
- [ ] Accessibility attributes preserved

## Examples

### Simple Product Page (Colecciones)
```tsx
<ProductHero data={heroData} />
<MetricsGrid metrics={outcomes} title="..." />
<FeatureCardsGrid features={pillars} columns={3} />
<AssetPair assets={assetPair} />
<TrustCtaBlock {...ctaData} />
```

### Complex Product Page with Unique Sections (TratadosConvenios)
```tsx
<ProductHero data={heroData} />
<MetricsGrid metrics={coverageBands} />

{/* UNIQUE: Interactive map mockup */}
<section>
  <TratadosConveniosMockup />
</section>

<FeatureCardsGrid features={pillars} columns={3} />
<AssetPair assets={assetPair} />
<TrustCtaBlock {...ctaData} />
```

## Best Practices

1. **Type Safety**: Always use TypeScript interfaces from `/src/types/productPages.ts`
2. **Flexibility**: Use standard components but don't force-fit unique features
3. **Consistency**: Follow naming conventions across all pages
4. **Accessibility**: Maintain ARIA labels and semantic HTML
5. **Performance**: Lazy load heavy components if needed
6. **Responsive**: Test all layouts on mobile, tablet, and desktop

## Related Documentation

- [Data Management Guide](./DATA_MANAGEMENT.md) - Managing centralized data
- [TypeScript Types](../types/productPages.ts) - Complete type definitions
- [Component Library](../components/sections/product/) - Reusable product components
