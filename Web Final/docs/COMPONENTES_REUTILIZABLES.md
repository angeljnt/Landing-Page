# Componentes Reutilizables - Web Relanzamiento Full Equipo

Guía completa de todos los componentes reutilizables disponibles en Web_Relanzamiento_Full_Equipo.

---

## 📋 Tabla de Contenidos

1. [Secciones de Producto](#secciones-de-producto)
2. [Componentes Compartidos](#componentes-compartidos)
3. [Layout](#layout)
4. [Patrones de Uso](#patrones-de-uso)

---

## Secciones de Producto

### ProductosDerivadosGrid

**Ubicación**: `src/components/sections/ProductosDerivadosGrid.tsx`

Grid 2x3 mostrando los 6 productos de Venley I+D.

**Props**: Ninguna (auto-contained)

**Uso**:
```tsx
import { ProductosDerivadosGrid } from "@/components/sections/ProductosDerivadosGrid";

<ProductosDerivadosGrid />
```

**Dónde se usa**:
- `/venley-id` - Página principal de Venley I+D

**Contenido**:
- Citador Bidireccional
- Código Comentado Vivo
- Generador de Escritos
- Alertas Legales
- Newsletter Legal
- Informes Sectoriales

---

### AppBadgesSection

**Ubicación**: `src/components/sections/AppBadgesSection.tsx`

Muestra badges de App Store y Google Play para Venley Móvil.

**Props**: Ninguna

**Uso**:
```tsx
import { AppBadgesSection } from "@/components/sections/AppBadgesSection";

<AppBadgesSection />
```

**Dónde se usa**:
- `/venley-movil` - Página de Venley Móvil

**Características**:
- App Store badge: activo con link real
- Google Play badge: con overlay "Próximamente"
- Responsive: stacks verticalmente en móvil

---

### DiferenciacionIDSection

**Ubicación**: `src/components/sections/DiferenciacionIDSection.tsx`

Explica por qué Venley I+D es único y diferenciado.

**Props**: Ninguna

**Uso**:
```tsx
import { DiferenciacionIDSection } from "@/components/sections/DiferenciacionIDSection";

<DiferenciacionIDSection />
```

**Dónde se usa**:
- `/venley-id` - Página principal de Venley I+D

**Contenido**:
- Moat defendible
- Data propietaria
- Ventaja acumulativa
- Comparación con Bloomberg Terminal

---

### PlansSection

**Ubicación**: `src/components/sections/PlansSection.tsx`

Tabla comparativa de planes Gratuito vs Pro.

**Props**: Ninguna

**Uso**:
```tsx
import { PlansSection } from "@/components/sections/PlansSection";

<PlansSection />
```

**Dónde se usa**:
- `/precio` - Página de precios

**Características**:
- Toggle mensual/anual
- Precios: $7.99/mes o $57.99/año (Pro)
- Hint para planes Corporativos
- Mobile-optimized table

---

### TrustCtaBlock

**Ubicación**: `src/components/shared/TrustCtaBlock.tsx`

Bloque CTA con trust points y footnote de claims.

**Props**:
```typescript
interface TrustCtaBlockProps {
  title: string;
  description: string;
  trustPoints: string[];  // Máximo 3
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  footnoteOwner?: string;  // Para personalizar footnote
}
```

**Uso**:
```tsx
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";

<TrustCtaBlock
  title="Navegación contextual única en Venezuela"
  description="Más de 2M+ relaciones entre sentencias y artículos."
  trustPoints={["2M+ relaciones", "Bidireccional real", "Único en VE"]}
  primaryLabel="Probar Citador"
  primaryHref="https://app.venley.ai"
  secondaryLabel="Ver Venley I+D"
  secondaryTo="/venley-id"
  footnoteOwner="Citador Bidireccional"
/>
```

**Dónde se usa**:
- Todas las páginas satelitales de productos
- Secciones CTA finales

---

### AssetPlaceholder

**Ubicación**: `src/components/shared/AssetPlaceholder.tsx`

Placeholder visual para mockups e imágenes pendientes.

**Props**:
```typescript
interface AssetPlaceholderProps {
  badge?: string;           // "Mockup interactivo", "Screenshot", etc.
  title: string;
  description: string;
  hint: string;             // Instrucción para diseñador
  ratio?: "wide" | "square" | "portrait";
}
```

**Uso**:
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

**Dónde se usa**:
- Páginas satelitales de productos
- Secciones de demo visual

**Ratios disponibles**:
- `wide`: 16:9 (defecto) - para mockups de UI
- `square`: 1:1 - para íconos o previews
- `portrait`: 9:16 - para móvil

---

## Layout

### Header

**Ubicación**: `src/components/layout/Header.tsx`

Header principal con navegación de 5 grupos de menú.

**Características**:
- 5 menús dropdown: Producto, Venley I+D, Cobertura, Clientes, Recursos
- Responsive: hamburger menu en móvil
- Sticky header con scroll detection
- Accessibility: keyboard navigation, skip to main

**Modificar menús**:
Editar `MENU_GROUPS` en Header.tsx:

```typescript
const MENU_GROUPS = {
  producto: { label: "Producto", icon: Layers3, items: [...] },
  venley_id: { label: "Venley I+D", icon: FlaskConical, items: [...] },
  // ...
};
```

---

### Footer

**Ubicación**: `src/components/layout/Footer.tsx`

Footer con links legales, redes sociales y contacto.

**Características**:
- 4 columnas: Producto, Empresa, Legal, Contacto
- Responsive: stack vertical en móvil
- Links a redes sociales (Twitter, LinkedIn, Instagram)

---

## Patrones de Uso

### Patrón: Página Satelital de Producto

Estructura estándar para todas las páginas `/productos/*` y `/venley-id/*`:

```tsx
import { Link } from "react-router-dom";
import { ArrowRight, [IconName] } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TrustCtaBlock } from "@/components/shared/TrustCtaBlock";
import { AssetPlaceholder } from "@/components/shared/AssetPlaceholder";

const pillars = [
  { icon: Icon1, title: "Pilar 1", copy: "Descripción..." },
  { icon: Icon2, title: "Pilar 2", copy: "Descripción..." },
  { icon: Icon3, title: "Pilar 3", copy: "Descripción..." },
];

export default function ProductoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        {/* HERO */}
        <section className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
                Categoría / Producto
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Título principal del producto
              </h1>
              <p className="text-lead text-muted-foreground mb-8">
                Descripción lead del producto (1-2 oraciones).
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" asChild>
                  <a href="https://app.venley.ai" className="no-underline gap-2">
                    CTA Principal
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/ruta-relacionada">CTA Secundario</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* MOCKUP */}
        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="surface-panel p-4 lg:p-6">
              <AssetPlaceholder
                badge="Mockup interactivo"
                title="Vista del producto"
                description="Descripción de lo que muestra el mockup"
                hint="Screenshot 1920x1080 de la interfaz"
                ratio="wide"
              />
            </div>
          </div>
        </section>

        {/* PILLARS */}
        <section className="container mx-auto px-4 lg:px-8 mt-14 lg:mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4">
              {pillars.map((pillar) => (
                <article key={pillar.title} className="surface-panel p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <pillar.icon size={18} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <TrustCtaBlock
          title="Trust messaging"
          description="Descripción de valor"
          trustPoints={["Punto 1", "Punto 2", "Punto 3"]}
          primaryLabel="CTA Principal"
          primaryHref="https://app.venley.ai"
          secondaryLabel="CTA Secundario"
          secondaryTo="/ruta"
          footnoteOwner="Nombre del producto"
        />
      </main>
      <Footer />
    </div>
  );
}
```

---

### Patrón: Sección con Grid de Features

```tsx
const features = [
  { icon: Icon1, title: "Feature 1", description: "..." },
  { icon: Icon2, title: "Feature 2", description: "..." },
  // ...
];

<section className="container mx-auto px-4 lg:px-8 py-16">
  <div className="max-w-5xl mx-auto">
    <h2 className="text-2xl lg:text-3xl font-bold mb-8">
      Título de sección
    </h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {features.map((feature) => (
        <article key={feature.title} className="surface-panel p-5">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
            <feature.icon size={18} aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {feature.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {feature.description}
          </p>
        </article>
      ))}
    </div>
  </div>
</section>
```

---

### Patrón: Responsive Breakpoints

Todos los componentes deben respetar estos breakpoints:

```tsx
// Mobile first
className="text-sm md:text-base lg:text-lg"

// Breakpoints:
// - Mobile: < 768px
// - Tablet: 768px - 1024px
// - Desktop: 1024px - 1440px
// - Large Desktop: > 1440px

// Grid responsive:
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Padding responsive:
className="px-4 lg:px-8"

// Spacing responsive:
className="mt-8 lg:mt-12"
```

---

## Mejores Prácticas

### Accessibility
- Siempre usar `aria-label`, `aria-hidden`, `role` donde aplique
- Iconos decorativos: `aria-hidden="true"`
- Links y botones: textos descriptivos
- Skip to main: implementado en Header

### Performance
- Lazy load images con `loading="lazy"`
- Use memoization para componentes pesados
- Evitar re-renders innecesarios

### Naming Conventions
- Componentes: PascalCase (`ProductosDerivadosGrid`)
- Props: camelCase (`primaryLabel`)
- CSS classes: kebab-case (`surface-panel`)
- Files: PascalCase para componentes, camelCase para utils

### Mobile-First
- Diseñar para móvil primero
- Testear en 320px, 768px, 1024px
- Touch targets mínimo 44x44px

---

**Última actualización**: 23 de febrero de 2026
**Propietario**: Marketing Team

**Venezolana de Tecnología Legal, S.A., RIF J505515551**
