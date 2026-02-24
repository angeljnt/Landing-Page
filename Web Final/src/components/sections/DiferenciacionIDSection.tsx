import { Shield, Clock, Target } from "lucide-react";

const diferenciadores = [
  {
    icon: Shield,
    title: "Moat defensible",
    description: "La competencia tendría que replicar toda la cadena de datos (gacetas → actos → artículos → relaciones) para ofrecer algo similar. Años de ventaja.",
  },
  {
    icon: Target,
    title: "Data propietaria",
    description: "Venley es dueño de la data de entrenamiento para la IA y del grafo de relaciones entre sentencias, actos y artículos.",
  },
  {
    icon: Clock,
    title: "Acumulativo",
    description: "El grafo legal crece con cada nueva sentencia/gaceta. El gap nunca se cierra mientras Venley tenga más usuarios y datos.",
  },
];

export function DiferenciacionIDSection() {
  return (
    <section className="py-16 lg:py-24 bg-background-alt">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Por qué estos productos son únicos
            </h2>
            <p className="text-lead text-muted-foreground">
              No es solo un buscador. Es infraestructura de datos legales con productos que ningún competidor en Venezuela ofrece.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {diferenciadores.map((item) => (
              <article key={item.title} className="surface-panel p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                  <item.icon size={24} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 p-6 surface-panel border-l-4 border-primary">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Analogía Bloomberg Terminal:</strong> Bloomberg no fue reemplazado por IA porque ES infraestructura de datos financieros.
              Venley debe ser infraestructura de datos legales de Venezuela.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
