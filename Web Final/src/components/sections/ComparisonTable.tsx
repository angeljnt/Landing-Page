import venleyLogo from "@/assets/venley-logo.svg";
import { MobileComparisonTable } from "@/components/mobile/MobileComparisonTable";
import { useIsMobileOrTablet } from "@/hooks/use-tablet";
import { useInView } from "@/hooks/use-in-view";

type Status = "yes" | "partial" | "no";

interface ComparisonRow {
  feature: string;
  tooltip?: string;
  official: { status: Status; text: string };
  others: { status: Status; text: string };
  venley: { status: Status; text: string };
}

const comparisonData: ComparisonRow[] = [
  {
    feature: "Tiempo para encontrar una sentencia",
    tooltip: "Cuánto tarda un abogado en localizar una sentencia específica del TSJ.",
    official: { status: "no", text: "~45 min. Flujo fragmentado entre portales y baja usabilidad." },
    others: { status: "partial", text: "~15 min. Mejora parcial, con filtros limitados." },
    venley: { status: "yes", text: "<30 seg. Flujo unificado con búsqueda y previsualización." },
  },
  {
    feature: "Plataformas necesarias",
    tooltip: "Cuántos sitios o herramientas se requieren para cubrir una investigación completa.",
    official: { status: "no", text: "3-5 portales. TSJ, Gaceta y fuentes separadas." },
    others: { status: "partial", text: "2-3 herramientas. Cobertura dividida por tipo de dato." },
    venley: { status: "yes", text: "1 sola. Sentencias, gacetas y actos integrados." },
  },
  {
    feature: "Precisión de búsqueda",
    tooltip: "Capacidad de filtrar resultados con criterios específicos y operadores lógicos.",
    official: { status: "no", text: "Baja. Predomina texto libre sin filtros avanzados." },
    others: { status: "partial", text: "Media. Filtros simples, sin mucha profundidad." },
    venley: { status: "yes", text: "Alta. Condiciones por campo, operador y valor." },
  },
  {
    feature: "Verificación de fuentes",
    tooltip: "Posibilidad de acceder al documento original para confirmar la información.",
    official: { status: "partial", text: "Manual. La verificación suele ocurrir fuera del flujo principal." },
    others: { status: "no", text: "Limitada. Frecuentemente exige ir a otro sitio." },
    venley: { status: "yes", text: "1 clic. Enlace al documento de referencia cuando aplica." },
  },
  {
    feature: "Frecuencia de actualización",
    tooltip: "Con qué frecuencia se incorporan nuevas publicaciones oficiales.",
    official: { status: "partial", text: "Variable. Depende de cada ente emisor." },
    others: { status: "partial", text: "Inconsistente. Frecuencia poco clara." },
    venley: { status: "yes", text: "Continua. Publicación al completar captura, normalización y auditoría." },
  },
  {
    feature: "Experiencia móvil",
    tooltip: "Calidad de uso desde teléfonos y tablets para abogados en movimiento.",
    official: { status: "no", text: "Limitada. Portales con experiencia móvil irregular." },
    others: { status: "partial", text: "Parcial. Funciones reducidas en móvil." },
    venley: { status: "yes", text: "Completa. Versión web adaptable y aplicación móvil para uso continuo." },
  },
];

function StatusBadge({ status, animate, delay }: { status: Status; animate: boolean; delay: number }) {
  const labels: Record<Status, string> = { yes: "Sí", partial: "Parcial", no: "No" };
  const styles: Record<Status, string> = {
    yes: "inline-flex items-center justify-center px-2.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap leading-none bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]",
    partial: "inline-flex items-center justify-center px-2.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap leading-none bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
    no: "inline-flex items-center justify-center px-2.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap leading-none bg-destructive/15 text-destructive",
  };

  return (
    <span
      className={`${styles[status]} transition-all duration-300 ${animate ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {labels[status]}
    </span>
  );
}

function FeatureTooltip({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex ml-1.5 cursor-help">
      <span className="w-4 h-4 rounded-full bg-muted-foreground/15 text-muted-foreground text-[10px] font-bold flex items-center justify-center">i</span>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-foreground text-background text-xs rounded-lg shadow-lg whitespace-normal w-52 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-20">
        {text}
        <span className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-foreground" />
      </span>
    </span>
  );
}

export function ComparisonTable() {
  const isMobileOrTablet = useIsMobileOrTablet();
  const { ref, isInView } = useInView(0.1);

  return (
    <section ref={ref} className="py-8 md:py-10 lg:py-14 bg-card" aria-labelledby="comparador-title">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-4 lg:mb-5">
          <h2 id="comparador-title" className="text-[28px] md:text-[32px] lg:text-[34px] leading-[1.2] font-semibold text-foreground mb-2 lg:mb-3">
            ¿Por qué Venley?
          </h2>
          <p className="text-lg lg:text-[21px] leading-[1.45] text-muted-foreground">
            Comparación práctica por flujo de trabajo, trazabilidad y tiempo de respuesta.
          </p>
        </div>

        {!isMobileOrTablet && (
          <div className="max-w-6xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse bg-card" role="table">
              <thead>
                <tr>
                  <th scope="col" className="text-left p-3 lg:p-4 bg-card border border-border text-sm lg:text-base font-semibold text-foreground rounded-tl-xl">Característica</th>
                  <th scope="col" className="text-left p-3 lg:p-4 bg-card border border-border text-sm lg:text-base font-semibold text-foreground">Portales del Estado</th>
                  <th scope="col" className="text-left p-3 lg:p-4 bg-card border border-border text-sm lg:text-base font-semibold text-foreground">Otras herramientas</th>
                  <th scope="col" className="text-left p-3 lg:p-4 bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-500 text-sm lg:text-base font-semibold text-foreground rounded-tr-xl">
                    <span className="flex items-center gap-2">
                      <img src={venleyLogo} alt="" className="h-4 w-auto" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-400">Venley</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-muted/30 transition-colors">
                    <th scope="row" className={`text-left p-3 lg:p-4 bg-card border border-border text-base font-medium text-foreground ${index === comparisonData.length - 1 ? "rounded-bl-xl" : ""}`}>
                      <span className="flex items-center">
                        {row.feature}
                        {row.tooltip && <FeatureTooltip text={row.tooltip} />}
                      </span>
                    </th>
                    <td className="p-3 lg:p-4 bg-card border border-border align-top">
                      <div>
                        <StatusBadge status={row.official.status} animate={isInView} delay={200 + index * 80} />
                        <span className="text-sm leading-[1.6] text-muted-foreground ml-2">{row.official.text.split(". ").slice(1).join(". ")}</span>
                      </div>
                    </td>
                    <td className="p-3 lg:p-4 bg-card border border-border align-top">
                      <div>
                        <StatusBadge status={row.others.status} animate={isInView} delay={250 + index * 80} />
                        <span className="text-sm leading-[1.6] text-muted-foreground ml-2">{row.others.text.split(". ").slice(1).join(". ")}</span>
                      </div>
                    </td>
                    <td className={`p-3 lg:p-4 bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-500 align-top ${index === comparisonData.length - 1 ? "rounded-br-xl" : ""}`}>
                      <div>
                        <StatusBadge status={row.venley.status} animate={isInView} delay={300 + index * 80} />
                        <span className="text-sm leading-[1.6] text-foreground ml-2">{row.venley.text.split(". ").slice(1).join(". ")}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {isMobileOrTablet && (
          <div className="max-w-lg mx-auto md:max-w-2xl">
            <MobileComparisonTable />
          </div>
        )}
      </div>
    </section>
  );
}
