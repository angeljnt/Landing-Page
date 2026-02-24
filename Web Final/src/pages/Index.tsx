import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsBar } from "@/components/sections/MetricsBar";
import { AIChatSection } from "@/components/sections/AIChatSection";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CredibilityPackSection } from "@/components/sections/CredibilityPackSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingPreviewSection } from "@/components/sections/PricingPreviewSection";
import { FAQExpressSection } from "@/components/sections/FAQExpressSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export type ProductVariant = "web" | "id" | "movil";

const Index = () => {
  const [activeProduct, setActiveProduct] = useState<ProductVariant>("web");
  const [activeFeature, setActiveFeature] = useState<any>("sentencias");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        <HeroSection
          activeProduct={activeProduct}
          onProductChange={setActiveProduct}
          activeFeature={activeFeature}
          onFeatureChange={setActiveFeature}
        />
        <MetricsBar />
        <AIChatSection />
        <ProblemSolution />
        <HowItWorks />
        <CredibilityPackSection />
        <TestimonialsSection />
        <PricingPreviewSection />
        <FAQExpressSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
