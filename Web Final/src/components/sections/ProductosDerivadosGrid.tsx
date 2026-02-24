import { ArrowLeftRight, FileText, FileEdit, Bell, Mail, FileBarChart } from "lucide-react";

const productos = [
  {
    title: "Citador Bidireccional",
    icon: ArrowLeftRight,
    description: "En cada sentencia ves qué artículos cita. En cada artículo ves qué sentencias lo citan.",
    benefit: "Navegación contextual bidireccional única en Venezuela",
    href: "/venley-id/citador-bidireccional",
  },
  {
    title: "Código Comentado Vivo",
    icon: FileText,
    description: "Cada artículo muestra derogaciones, reformas y jurisprudencia vinculada en tiempo real.",
    benefit: "Como código comentado interactivo actualizado automáticamente",
    href: "/venley-id/codigo-comentado-vivo",
  },
  {
    title: "Generador de Escritos con IA",
    icon: FileEdit,
    description: "IA que redacta escritos con fundamentos legales verificados de la base de Venley.",
    benefit: "No alucina porque usa data verificada exclusiva",
    href: "/venley-id/generador-escritos",
  },
  {
    title: "Alertas Legales por Materia",
    icon: Bell,
    description: "Notificaciones automáticas cuando se publica normativa relevante a tu práctica.",
    benefit: "Mantente actualizado sin buscar manualmente",
    href: "/venley-id/alertas-legales",
  },
  {
    title: "Newsletter Legal Semanal",
    icon: Mail,
    description: "Resumen curado semanal de legislación y jurisprudencia para abogados y estudiantes.",
    benefit: "Contenido seleccionado por equipo de investigación Venley",
    href: "/venley-id/newsletter-legal",
  },
  {
    title: "Informes Sectoriales",
    icon: FileBarChart,
    description: "Compilados por industria co-branded con firmas legales aliadas.",
    benefit: "Enterprise - Informes personalizados por sector",
    href: "/venley-id/informes-sectoriales",
  },
];

export function ProductosDerivadosGrid() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-primary mb-3">
            Productos Derivados de Data
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Productos únicos sobre investigación propia
          </h2>
          <p className="text-lead text-muted-foreground mb-10">
            Avanzamos tecnología e investigación legal en paralelo. Te ayudamos a generar conocimiento con más conocimiento y tecnología.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {productos.map((producto) => (
              <article key={producto.title} className="surface-panel p-5 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <producto.icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {producto.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  {producto.description}
                </p>
                <p className="text-xs font-medium text-primary mb-4">
                  {producto.benefit}
                </p>
                <a
                  href={producto.href}
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1"
                >
                  Ver más →
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
