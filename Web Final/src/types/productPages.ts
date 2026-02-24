import type { LucideIcon } from "lucide-react";

/**
 * Product Page Type Definitions
 *
 * Standardized interfaces for consistent product page structure across:
 * - BaseJuridica.tsx
 * - ChatIA.tsx
 * - Colecciones.tsx
 * - TratadosConvenios.tsx
 * - AgentesIA.tsx
 */

// ============================================================
// Hero Section Data
// ============================================================

export interface ProductHeroData {
  /** Category breadcrumb text (e.g., "Producto / Base de Datos") */
  category: string;
  /** Main hero title */
  title: string;
  /** Hero description/subtitle */
  description: string;
  /** Primary CTA configuration */
  primaryCta: {
    label: string;
    href: string;
  };
  /** Optional secondary CTA */
  secondaryCta?: {
    label: string;
    to: string; // React Router path
  };
}

// ============================================================
// Metric Cards (Data Volume, Coverage Stats)
// ============================================================

export interface MetricCard {
  /** Metric label (e.g., "Sentencias del TSJ") */
  label: string;
  /** Displayed value (e.g., "258,000+") */
  value: string;
  /** Additional context or description */
  description: string;
}

// ============================================================
// Feature Cards (Modules, Pillars, Agents, Capabilities)
// ============================================================

export interface FeatureCard {
  /** Feature title */
  title: string;
  /** Icon component from lucide-react */
  icon: LucideIcon;
  /** Optional data point or stat to highlight */
  dataPoint?: string;
  /** Feature description */
  description: string;
}

// ============================================================
// Use Case Cards (Audience-Specific Scenarios)
// ============================================================

export interface UseCaseCard {
  /**
   * Target audience for this use case
   * CONSISTENT NAMING: Use "audience" (not persona/need/scenario)
   */
  audience: string;
  /** Icon component from lucide-react */
  icon: LucideIcon;
  /** Optional scenario description or context */
  scenario?: string;
  /** Use case description */
  description: string;
}

// ============================================================
// Workflow Steps (How It Works, Process Flow)
// ============================================================

export interface WorkflowStep {
  /** Step title */
  title: string;
  /** Icon component from lucide-react */
  icon: LucideIcon;
  /** Step description */
  description: string;
  /** Optional outcome or result of this step */
  outcome?: string;
}

// ============================================================
// Asset Placeholder Data
// ============================================================

export interface AssetPlaceholder {
  /** Asset title */
  title: string;
  /** Asset description */
  description: string;
  /** Asset type for placeholder display */
  type: "image" | "video" | "diagram";
  /** Recommended dimensions (e.g., "1920x1080") */
  dimensions?: string;
}

// ============================================================
// Trust CTA Block Data
// ============================================================

export interface TrustCtaData {
  /** Main CTA title */
  title: string;
  /** CTA description */
  description: string;
  /** Trust points (3-4 bullet points) */
  trustPoints: string[];
  /** Primary button label */
  primaryLabel: string;
  /** Primary button href */
  primaryHref: string;
  /** Optional secondary button label */
  secondaryLabel?: string;
  /** Optional secondary button React Router path */
  secondaryTo?: string;
  /** Footer attribution text */
  footnoteOwner: string;
}
