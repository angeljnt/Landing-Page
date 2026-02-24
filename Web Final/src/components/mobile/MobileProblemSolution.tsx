import { useState } from "react";
import { X, Check } from "lucide-react";

const beforeItems = [
  "Fuentes dispersas y lentas",
  "Verificación manual en cada consulta",
  "Retrabajo entre miembros del equipo",
  "Riesgo de usar información sin validar",
];

const afterItems = [
  "Un flujo claro para buscar y validar",
  "Fuente verificable en cada resultado",
  "Resultados listos para reutilizar en equipo",
  "Actualización diaria y continua",
];

type Mode = "sin" | "con";

export function MobileProblemSolution() {
  const [mode, setMode] = useState<Mode>("sin");

  const isSinVenley = mode === "sin";
  const items = isSinVenley ? beforeItems : afterItems;

  return (
    <div className="space-y-4">
      {/* Toggle */}
      <div
        role="radiogroup"
        aria-label="Comparar antes y después"
        className="flex bg-secondary rounded-lg p-1"
      >
        <button
          role="radio"
          aria-checked={mode === "sin"}
          onClick={() => setMode("sin")}
          className={`flex-1 py-2.5 px-3 text-sm font-medium rounded-md transition-colors min-h-[44px] flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
            mode === "sin"
              ? "bg-destructive/10 text-destructive shadow-sm border border-destructive/30"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <X size={16} aria-hidden="true" />
          Sin Venley
        </button>
        <button
          role="radio"
          aria-checked={mode === "con"}
          onClick={() => setMode("con")}
          className={`flex-1 py-2.5 px-3 text-sm font-medium rounded-md transition-colors min-h-[44px] flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
            mode === "con"
              ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] shadow-sm border border-[hsl(var(--success))]/30"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Check size={16} aria-hidden="true" />
          Con Venley
        </button>
      </div>

      {/* Content Card */}
      <div
        className={`rounded-2xl p-5 transition-colors ${
          isSinVenley
            ? "bg-destructive/5 border border-destructive/20"
            : "bg-[hsl(var(--success))]/5 border border-[hsl(var(--success))]/20"
        }`}
      >
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <span
                className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                  isSinVenley
                    ? "bg-destructive/20"
                    : "bg-[hsl(var(--success))]/20"
                }`}
              >
                {isSinVenley ? (
                  <X size={12} className="text-destructive" />
                ) : (
                  <Check size={12} className="text-[hsl(var(--success))]" />
                )}
              </span>
              <span className="text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
