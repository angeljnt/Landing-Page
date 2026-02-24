import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, Search, Shield, FlaskConical } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Validation helper
function isValidEmail(value: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

// Get UTM params from URL
function getUtmParams(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",
  };
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: "",
    organizacion: "",
    cargo: "",
    email: "",
  });
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailChange = (value: string) => {
    setFormData({ ...formData, email: value });
    if (value.trim() && !isValidEmail(value.trim())) {
      setEmailError("Email inválido");
    } else {
      setEmailError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidEmail(formData.email)) {
      setEmailError("Email inválido");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const utmParams = getUtmParams();
      
      const { error } = await supabase.functions.invoke("send-email", {
        body: {
          type: "demo",
          nombre: formData.nombre.trim(),
          organizacion: formData.organizacion.trim(),
          cargo: formData.cargo.trim(),
          email: formData.email.trim(),
          comentarios: "",
          // Metadata
          timestamp_iso: new Date().toISOString(),
          page_url: window.location.href,
          referrer: document.referrer || "",
          user_agent: navigator.userAgent || "",
          ...utmParams,
        },
      });

      if (error) throw error;

      toast({
        title: "¡Listo!",
        description: "Recibimos tu solicitud. Te contactaremos pronto.",
      });
      
      setFormData({ nombre: "", organizacion: "", cargo: "", email: "" });
      setEmailError(null);
      onClose();
    } catch (error) {
      console.error("Error sending email:", error);
      toast({
        title: "Error",
        description: "No se pudo enviar la solicitud. Intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    { icon: Search, text: "Búsqueda simple y avanzada según tu necesidad" },
    { icon: Shield, text: "Cómo verificas cada documento con su fuente verificable" },
    { icon: FlaskConical, text: "Cómo Venley I+D acelera investigación y reduce incertidumbre" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Verlo completo en una demo corporativa
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Te mostramos el flujo completo con un caso real de tu organización.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {/* Benefits */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Qué verás en la demo:</p>
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <benefit.icon size={16} className="text-primary" />
                </span>
                <span className="text-sm text-muted-foreground">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Nombre *"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Organización *"
                value={formData.organizacion}
                onChange={(e) => setFormData({ ...formData, organizacion: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Cargo *"
                value={formData.cargo}
                onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email *"
                value={formData.email}
                onChange={(e) => handleEmailChange(e.target.value)}
                className={`w-full px-4 py-3 bg-background border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                  emailError ? "border-destructive" : "border-border"
                }`}
                required
              />
              {emailError && (
                <p className="mt-1 text-xs text-destructive">{emailError}</p>
              )}
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting || !!emailError}>
              {isSubmitting ? "Enviando..." : "Agendar demo corporativa"}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground">
            <a href="/app" className="hover:text-primary underline underline-offset-2 transition-colors">
              Si eres estudiante o abogado en libre ejercicio: abrir la app gratis
            </a>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
