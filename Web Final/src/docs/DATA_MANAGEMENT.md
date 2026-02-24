# Data Management Guide

This document explains how centralized data is organized and how to update it across the Venley marketing website.

## Overview

To ensure consistency and ease of maintenance, frequently-used data is centralized in the `/src/lib/` directory. This eliminates duplication and creates a single source of truth for FAQs, CTAs, metrics, and other shared content.

## Centralized Data Files

### 1. FAQ Data (`/src/lib/faq-data.ts`)

**Purpose**: Single source of truth for all FAQ content across the website.

**Location**: `/src/lib/faq-data.ts`

**Exports**:
- `FAQ_DATA`: Complete list of 13 FAQ items
- `FAQ_EXPRESS`: Subset of 4 questions for homepage
- `FAQ_CATEGORY_LABELS`: Category display labels
- `FAQItem` type: TypeScript interface
- `FAQCategory` type: Category union type

**Structure**:
```typescript
export interface FAQItem {
  question: string;
  answer: string;
  category: "general" | "cobertura" | "busqueda" | "academico";
}

export const FAQ_DATA: FAQItem[] = [
  {
    question: "¿Qué es Venley y para quién es?",
    answer: "Venley es una plataforma de investigación jurídica...",
    category: "general",
  },
  // ... 12 more questions
];

export const FAQ_EXPRESS = [
  FAQ_DATA[0], // "¿Qué es Venley y para quién es?"
  FAQ_DATA[1], // "¿Qué cubre Venley hoy?"
  FAQ_DATA[2], // "¿Cuánto cuesta Venley?"
  FAQ_DATA[4], // "¿Cómo accedo a Venley desde mi teléfono?"
];
```

**Used By**:
- `FAQSection.tsx` (full page)
- `FAQExpressSection.tsx` (homepage)
- `MobileFAQSection.tsx` (mobile view)
- `DesktopFAQSection.tsx` (desktop view)

**How to Update**:

1. **Add a new FAQ**:
   ```typescript
   export const FAQ_DATA: FAQItem[] = [
     // ... existing questions
     {
       question: "¿Nueva pregunta aquí?",
       answer: "Respuesta detallada aquí.",
       category: "general", // or "cobertura" | "busqueda" | "academico"
     },
   ];
   ```

2. **Update homepage FAQs** (FAQ_EXPRESS):
   ```typescript
   export const FAQ_EXPRESS = [
     FAQ_DATA[0],
     FAQ_DATA[5], // Changed from [1] to [5] to feature different question
     FAQ_DATA[2],
     FAQ_DATA[4],
   ];
   ```

3. **Edit existing FAQ**:
   - Find the question in `FAQ_DATA` array
   - Update the `question`, `answer`, or `category` property
   - Changes apply everywhere automatically

**Best Practices**:
- Keep answers concise (2-4 sentences ideal)
- Use proper category for filtering
- Reference metrics from `CLAIMS_METRICS` where applicable
- Update dates/numbers when data changes

---

### 2. CTA Copy (`/src/lib/cta-copy.ts`)

**Purpose**: Standardized call-to-action text across all pages for brand consistency.

**Location**: `/src/lib/cta-copy.ts`

**Structure**:
```typescript
export const CTA_COPY = {
  hero: {
    primary: "Empieza gratis",
    secondary: "Ver precios",
  },
  product: {
    primary: (feature: string) => `Probar ${feature}`,
    secondary: "Ver producto relacionado",
  },
  pricing: {
    primary: "Crear cuenta gratis",
    secondary: "Ver producto",
  },
  corporate: {
    primary: "Solicitar cotización",
    secondary: "Ver demos",
  },
  bottom: {
    primary: "Crear cuenta gratis",
    secondary: "Ver preguntas frecuentes",
  },
  navigation: {
    productos: "Ver todos los productos",
    clientes: "Ver casos de uso",
    pricing: "Ver planes",
  },
  external: {
    appAccess: "Ir a la aplicación",
    appStore: "Descargar en App Store",
  },
} as const;
```

**Used By**:
- Hero sections
- Product pages
- Pricing pages
- Navigation components
- Footer CTAs

**How to Update**:

1. **Change primary CTA across all hero sections**:
   ```typescript
   hero: {
     primary: "Prueba gratuita", // Changed from "Empieza gratis"
     secondary: "Ver precios",
   },
   ```

2. **Update product-specific CTAs**:
   ```typescript
   product: {
     primary: (feature: string) => `Descubre ${feature}`, // Changed wording
     secondary: "Ver más productos",
   },
   ```

3. **Add new CTA context**:
   ```typescript
   export const CTA_COPY = {
     // ... existing contexts
     webinar: {
       primary: "Registrarse al webinar",
       secondary: "Ver grabaciones anteriores",
     },
   } as const;
   ```

**Best Practices**:
- Keep CTAs action-oriented (verbs)
- Use consistent terminology
- Test changes across multiple pages
- Consider mobile button length

---

### 3. Claims & Metrics (`/src/lib/claims.ts`)

**Purpose**: Centralized source for all product metrics and claims with verification context.

**Location**: `/src/lib/claims.ts`

**Structure**:
```typescript
export const CLAIMS_METRICS = {
  sentencias: {
    value: "258,000+",
    label: "Sentencias del TSJ",
    detail: "Actualización continua desde 1999.",
    lastUpdated: "2024-12-15",
  },
  gacetas: {
    value: "6,800+",
    label: "Gacetas Oficiales",
    detail: "Normativa oficial verificable.",
    lastUpdated: "2024-12-15",
  },
  actos: {
    value: "18,000+",
    label: "Actos jurídicos",
    detail: "Leyes, decretos y resoluciones.",
    lastUpdated: "2024-12-15",
  },
  tratados: {
    value: "1,000+",
    label: "Tratados y Convenios",
    detail: "Instrumentos internacionales de Venezuela.",
  },
  // ... more metrics
};
```

**Used By**:
- `MetricsBar.tsx` (homepage)
- `CredibilityPackSection.tsx`
- Product pages (BaseJuridica, TratadosConvenios, etc.)
- `ClaimsFootnote.tsx` (attribution)

**How to Update**:

1. **Update a metric value**:
   ```typescript
   sentencias: {
     value: "260,000+", // Updated from 258,000+
     label: "Sentencias del TSJ",
     detail: "Actualización continua desde 1999.",
     lastUpdated: "2025-01-15", // Update this date
   },
   ```

2. **Add a new metric**:
   ```typescript
   jurisprudencia: {
     value: "500+",
     label: "Criterios jurisprudenciales",
     detail: "Doctrina consolidada del TSJ.",
     lastUpdated: "2025-01-15",
   },
   ```

**Approval Process**:
1. Verify new numbers with internal data team
2. Update `value` and `lastUpdated` fields
3. Test on all pages that use the metric
4. Document change in git commit message

---

## Data Update Workflows

### Updating FAQs

**Scenario**: User reports outdated pricing information in FAQ

**Steps**:
1. Open `/src/lib/faq-data.ts`
2. Find question in `FAQ_DATA` array
3. Update the `answer` field
4. Save file
5. Verify on all 4 FAQ components (homepage, full page, mobile, desktop)

**Example**:
```typescript
// Before
{
  question: "¿Cuánto cuesta Venley?",
  answer: "Plan gratuito con búsquedas ilimitadas. Plan Pro desde $5/mes.",
  category: "general",
}

// After
{
  question: "¿Cuánto cuesta Venley?",
  answer: "Plan gratuito con búsquedas ilimitadas. Plan Pro desde $7.99/mes.",
  category: "general",
}
```

---

### Updating Metrics

**Scenario**: Database now has 260k sentencias (up from 258k)

**Steps**:
1. Open `/src/lib/claims.ts`
2. Find `sentencias` metric
3. Update `value` field
4. Update `lastUpdated` to current date
5. Save file
6. Run `npm run build` to check for TypeScript errors
7. Test pages: Homepage (MetricsBar), BaseJuridica, TrustCtaBlocks

**Commit Message**:
```
Update sentencias metric to 260k+

Data source: Internal analytics dashboard
Last verified: 2025-01-15
Affected pages: Homepage, BaseJuridica, CredibilityPackSection
```

---

### Updating CTAs

**Scenario**: Marketing wants to test "Prueba gratuita" vs "Empieza gratis"

**Steps**:
1. Open `/src/lib/cta-copy.ts`
2. Update `hero.primary`
3. Save file
4. Test on multiple pages:
   - Homepage hero
   - Product page heros
   - Bottom CTAs

**A/B Testing Note**: If running tests, consider using feature flags or separate constants:
```typescript
export const CTA_COPY_VARIANT_A = {
  hero: { primary: "Empieza gratis", ... },
};

export const CTA_COPY_VARIANT_B = {
  hero: { primary: "Prueba gratuita", ... },
};

// Use active variant
export const CTA_COPY = CTA_COPY_VARIANT_A;
```

---

## File Organization

### `/src/lib/` Directory Structure

```
/src/lib/
├── faq-data.ts          # FAQ single source of truth
├── cta-copy.ts          # Standardized CTA text
├── claims.ts            # Metrics and claims with verification
├── segments.ts          # Customer segment definitions
└── utils.ts             # Shared utility functions
```

### Naming Conventions

- **Data files**: Use kebab-case (e.g., `faq-data.ts`, `cta-copy.ts`)
- **Exports**: Use SCREAMING_SNAKE_CASE for constants (e.g., `FAQ_DATA`, `CTA_COPY`)
- **Types**: Use PascalCase (e.g., `FAQItem`, `ClaimMetric`)

---

## Import Patterns

### Correct Import Examples

```typescript
// FAQ data
import { FAQ_DATA, FAQ_EXPRESS, type FAQItem } from "@/lib/faq-data";

// CTA copy
import { CTA_COPY } from "@/lib/cta-copy";

// Claims/metrics
import { CLAIMS_METRICS } from "@/lib/claims";
```

### Destructuring for Cleaner Code

```typescript
// Instead of:
const sentenciasValue = CLAIMS_METRICS.sentencias.value;
const gacetasValue = CLAIMS_METRICS.gacetas.value;

// Use destructuring:
const { sentencias, gacetas } = CLAIMS_METRICS;
console.log(sentencias.value); // "258,000+"
```

---

## Testing Changes

### Checklist After Data Updates

- [ ] File saved without TypeScript errors
- [ ] npm run build completes successfully
- [ ] Changes visible on homepage
- [ ] Changes visible on affected product pages
- [ ] Mobile view renders correctly
- [ ] Desktop view renders correctly
- [ ] No console errors in browser
- [ ] Git commit with descriptive message

### Pages to Check

**After FAQ updates**:
- Homepage (FAQExpressSection)
- /preguntas-frecuentes (full FAQ page)
- Mobile and desktop variants

**After CTA updates**:
- All hero sections
- Product pages
- Pricing page
- Footer

**After Metrics updates**:
- Homepage (MetricsBar)
- Relevant product pages
- CredibilityPackSection
- TrustCtaBlocks with metrics

---

## Version Control Best Practices

### Commit Message Format

```
<type>: <short description>

<detailed explanation>

Data source: <where data came from>
Last verified: <YYYY-MM-DD>
Affected pages: <list of pages>
```

**Example**:
```
feat: Update FAQ pricing information

Changed Plan Pro pricing from $5/mes to $7.99/mes to reflect
current offering. Updated in centralized FAQ data file to ensure
consistency across all FAQ components.

Data source: Pricing team approval email (2025-01-15)
Last verified: 2025-01-15
Affected pages: Homepage FAQ, FAQ full page, Mobile FAQ, Desktop FAQ
```

---

## Troubleshooting

### "Cannot find module '@/lib/faq-data'"

**Solution**: Check that path alias is configured in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Changes not appearing on page

1. Check browser cache (hard refresh: Cmd+Shift+R / Ctrl+Shift+F5)
2. Verify dev server restarted after changes
3. Check console for TypeScript errors
4. Verify correct import path

### TypeScript errors after update

1. Check type consistency (e.g., `FAQItem` interface)
2. Run `npm run typecheck`
3. Ensure all required properties are present
4. Check for typos in property names

---

## Related Documentation

- [Product Page Standards](./PRODUCT_PAGE_STANDARDS.md) - Component usage guidelines
- [TypeScript Types](../types/) - Type definitions
- [Component Library](../components/) - Reusable components
