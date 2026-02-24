import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  LayoutPanelTop,
  Grid2x2,
  Globe2,
  Sparkles,
  FolderOpen,
  Database,
  ShieldCheck,
  Workflow,
  Bot,
  FileCheck2,
  Users,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  UserRound,
  BookOpen,
  CircleHelp,
  Layers3,
  LibraryBig,
  FlaskConical,
  ArrowLeftRight,
  FileText,
  FileEdit,
  Bell,
  Mail,
  FileBarChart,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import venleyLogo from "@/assets/venley-logo.svg";

type MenuKey = "producto" | "venley_id" | "clientes" | "recursos";

interface NavLinkItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description?: string;
  featured?: boolean;
}

const MENU_GROUPS: Record<MenuKey, { label: string; icon: LucideIcon; subtitle: string; items: NavLinkItem[]; overviewHref?: string }> = {
  producto: {
    label: "Producto",
    icon: Layers3,
    subtitle: "Herramientas para búsqueda e investigación legal",
    overviewHref: "/productos",
    items: [
      { label: "Producto completo", href: "/productos", icon: LayoutPanelTop, description: "Cómo funciona Venley y cómo se conectan sus módulos." },
      { label: "Base de Datos", href: "/productos/base-de-datos", icon: Grid2x2, description: "Busca sentencias, gacetas y actos jurídicos en un solo flujo." },
      { label: "Asistente IA con fuentes", href: "/productos/chat-ia", icon: Sparkles, description: "Consulta con IA legal especializada y valida con referencias." },
      { label: "Colecciones", href: "/productos/colecciones", icon: FolderOpen, description: "Guarda y comparte investigación por caso, cliente o equipo." },
      { label: "Venley Móvil", href: "/venley-movil", icon: Smartphone, description: "App iOS y Android. Búsqueda legal desde tu móvil." },
    ],
  },
  venley_id: {
    label: "Venley I+D",
    icon: FlaskConical,
    subtitle: "Nuestra oferta única para Abogados y Organizaciones",
    overviewHref: "/venley-id",
    items: [
      { label: "Qué es Venley I+D", href: "/venley-id", icon: FlaskConical, description: "Productos únicos construidos sobre data propietaria." },
      { label: "Tratados y Convenios", href: "/productos/tratados-convenios", icon: Globe2, description: "Navega más de 1000 tratados de Venezuela en más de 120 países." },
      { label: "Citador Bidireccional", href: "/venley-id/citador-bidireccional", icon: ArrowLeftRight, description: "Navegación entre sentencias y artículos en ambas direcciones." },
      { label: "Código Comentado Vivo", href: "/venley-id/codigo-comentado-vivo", icon: FileText, description: "Cada artículo enriquecido con contexto jurisprudencial." },
      { label: "Generador de Escritos", href: "/venley-id/generador-escritos", icon: FileEdit, description: "IA que redacta con fundamentos legales verificados." },
      { label: "Alertas Legales", href: "/venley-id/alertas-legales", icon: Bell, description: "Notificaciones cuando se publica normativa relevante." },
      { label: "Newsletter Legal", href: "/venley-id/newsletter-legal", icon: Mail, description: "Resumen curado semanal para abogados y estudiantes." },
      { label: "Informes Sectoriales", href: "/venley-id/informes-sectoriales", icon: FileBarChart, description: "Compilados por industria co-branded con firmas." },
    ],
  },
  clientes: {
    label: "Clientes",
    icon: Users,
    subtitle: "Soluciones adaptadas para cada tipo de práctica",
    overviewHref: "/clientes",
    items: [
      { label: "Firmas de Abogados", href: "/clientes/firmas-de-abogados", icon: BriefcaseBusiness, description: "Para equipos de ejercicio transaccional, investigación y litigios.", featured: true },
      { label: "Empresas (Departamentos Legales)", href: "/clientes/empresas", icon: Building2, description: "Para Departamentos Legales internos y cumplimiento normativo.", featured: true },
      { label: "Academia (Profesores y Estudiantes)", href: "/clientes/academia", icon: GraduationCap, description: "Para docencia e investigación jurídica aplicada." },
      { label: "Abogados en Libre Ejercicio", href: "/clientes/independiente", icon: UserRound, description: "Para práctica individual con respuestas rápidas y respaldo documental." },
    ],
  },
  recursos: {
    label: "Recursos",
    icon: LibraryBig,
    subtitle: "Aprende sobre nuestra metodología, cobertura y tecnología",
    overviewHref: "/bases-de-datos",
    items: [
      { label: "Cobertura", href: "/bases-de-datos", icon: ShieldCheck, description: "Revisa qué fuentes incluye Venley hoy.", featured: true },
      { label: "Metodología", href: "/bases-de-datos#metodologia", icon: Workflow, description: "Conoce cómo capturamos, normalizamos y validamos cada dato.", featured: true },
      { label: "Gobernanza de IA", href: "/bases-de-datos#gobernanza-ia", icon: Bot, description: "Entiende límites, criterios de uso y verificación." },
      { label: "Correcciones", href: "/bases-de-datos#correcciones", icon: FileCheck2, description: "Reporta vacíos y sigue el proceso de revisión y ajuste." },
      { label: "Blog", href: "/blog", icon: BookOpen, description: "Análisis prácticos sobre derecho y tecnología legal." },
      { label: "Preguntas frecuentes", href: "/preguntas-frecuentes", icon: CircleHelp, description: "Respuestas claras sobre cobertura, IA, búsqueda y precio." },
    ],
  },
};

type PanelPreset = {
  compactWidth: string;
  wideWidth: string;
  compactColumns: 1 | 2;
  wideColumns: 1 | 2;
};

const MENU_PANEL_LAYOUT: Record<MenuKey, PanelPreset> = {
  producto: {
    compactWidth: "min(640px, calc(100vw - 72px))",
    wideWidth: "min(760px, calc(100vw - 88px))",
    compactColumns: 2,
    wideColumns: 2,
  },
  venley_id: {
    compactWidth: "min(680px, calc(100vw - 72px))",
    wideWidth: "min(820px, calc(100vw - 88px))",
    compactColumns: 2,
    wideColumns: 2,
  },
  clientes: {
    compactWidth: "min(580px, calc(100vw - 72px))",
    wideWidth: "min(710px, calc(100vw - 88px))",
    compactColumns: 1,
    wideColumns: 2,
  },
  recursos: {
    compactWidth: "min(640px, calc(100vw - 72px))",
    wideWidth: "min(760px, calc(100vw - 88px))",
    compactColumns: 2,
    wideColumns: 2,
  },
};

export function Header() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<MenuKey | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<MenuKey | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isCompactDesktop, setIsCompactDesktop] = useState(false);
  const desktopMenuRef = useRef<HTMLDivElement>(null);

  const transitionClass = prefersReducedMotion ? "" : "transition-all duration-300";
  const isHome = location.pathname === "/";

  const openMenuItems = useMemo(
    () => (openDesktopMenu ? MENU_GROUPS[openDesktopMenu].items : []),
    [openDesktopMenu],
  );
  const OpenGroupIcon = openDesktopMenu ? MENU_GROUPS[openDesktopMenu].icon : null;
  const openMenuLayout = openDesktopMenu ? MENU_PANEL_LAYOUT[openDesktopMenu] : null;
  const openMenuWidth = openMenuLayout
    ? (isCompactDesktop ? openMenuLayout.compactWidth : openMenuLayout.wideWidth)
    : undefined;
  const openMenuColumns = openMenuLayout
    ? (isCompactDesktop ? openMenuLayout.compactColumns : openMenuLayout.wideColumns)
    : 2;

  const resolveHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    return isHome ? href : `/${href}`;
  };

  const isHrefActive = (href: string) => {
    const resolved = resolveHref(href);
    if (resolved.startsWith("#")) {
      const targetHash = resolved.slice(1);
      return location.pathname === "/" && location.hash.replace("#", "") === targetHash;
    }

    const [targetPath, targetHash] = resolved.split("#");
    if (targetPath && targetPath !== location.pathname) return false;
    if (targetHash) return location.hash.replace("#", "") === targetHash;
    return location.pathname === targetPath;
  };

  const isMenuActive = (key: MenuKey) => MENU_GROUPS[key].items.some((item) => isHrefActive(item.href));
  const isPricingActive = isHrefActive("/precio");

  const handleSkipToMain = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    const main = document.querySelector("main");
    if (main) {
      main.tabIndex = -1;
      main.focus();
      main.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDesktopMenuToggle = (key: MenuKey) => {
    setOpenDesktopMenu((prev) => (prev === key ? null : key));
  };

  useEffect(() => {
    setOpenDesktopMenu(null);
    setOpenMobileMenu(null);
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (max-width: 1279px)");
    setIsCompactDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsCompactDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (!desktopMenuRef.current) return;
      if (!desktopMenuRef.current.contains(e.target as Node)) {
        setOpenDesktopMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenDesktopMenu(null);
      if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  return (
    <>
      <a
        href="#main-content"
        onClick={handleSkipToMain}
        onKeyDown={(e) => e.key === "Enter" && handleSkipToMain(e)}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Saltar al contenido principal
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 ${transitionClass} ${
          isScrolled ? "bg-card/95 backdrop-blur-md shadow-md border-b border-border" : "bg-transparent"
        }`}
        role="banner"
      >
        <div className="container mx-auto px-4 lg:px-8" ref={desktopMenuRef}>
          <div className="flex items-center justify-between h-[64px] lg:h-[74px] xl:h-[78px]">
            <Link
              to="/"
              className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
              aria-label="Venley - Inicio"
            >
              <img src={venleyLogo} alt="" className="h-[24px] lg:h-[26px] w-auto text-foreground" aria-hidden="true" />
              <span className="text-[1.42rem] lg:text-[1.58rem] font-semibold text-foreground tracking-tight leading-none">venley</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1 relative" aria-label="Navegación principal">
              {(Object.keys(MENU_GROUPS) as MenuKey[]).map((key) => {
                const group = MENU_GROUPS[key];
                const GroupIcon = group.icon;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleDesktopMenuToggle(key)}
                    aria-expanded={openDesktopMenu === key}
                    aria-controls={`menu-${key}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-[9px] rounded-xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      openDesktopMenu === key || isMenuActive(key)
                        ? "text-foreground bg-background border-border shadow-sm"
                        : "text-muted-foreground border-transparent hover:text-foreground hover:bg-secondary/70 hover:border-border/70"
                    }`}
                  >
                    <GroupIcon size={14} aria-hidden="true" />
                    {group.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${openDesktopMenu === key ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}

              <Link
                to="/precio"
                aria-current={isPricingActive ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-[9px] rounded-xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isPricingActive
                    ? "text-foreground bg-background border-border shadow-sm"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:bg-secondary/70 hover:border-border/70"
                }`}
              >
                Precio
              </Link>

              {openDesktopMenu && (
                <div
                  id={`menu-${openDesktopMenu}`}
                  className="absolute top-full left-0 mt-3 rounded-2xl border border-border bg-card shadow-[0_20px_45px_-25px_hsl(var(--foreground)/0.5)] p-4"
                  style={{ width: openMenuWidth }}
                >
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary mb-1.5">
                    {OpenGroupIcon && <OpenGroupIcon size={12} aria-hidden="true" />}
                    {MENU_GROUPS[openDesktopMenu].label}
                  </p>
                  <p className="text-[11px] text-muted-foreground mb-2.5">
                    {MENU_GROUPS[openDesktopMenu].subtitle}
                  </p>
                  <div className={openMenuColumns === 1 ? "grid grid-cols-1 gap-2" : "grid grid-cols-2 gap-2.5"}>
                    {openMenuItems.map((item) => (
                      <Link
                        key={item.href}
                        to={resolveHref(item.href)}
                        onClick={() => setOpenDesktopMenu(null)}
                        className={`group rounded-xl border bg-background ${
                          isCompactDesktop ? "px-3 py-2.5 min-h-[78px]" : "px-3.5 py-3 min-h-[84px]"
                        } transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                          isHrefActive(item.href)
                            ? "border-primary/45 bg-primary/5 shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.18)]"
                            : "border-border hover:border-primary/40 hover:bg-primary/[0.03]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground mb-1.5">
                          <item.icon size={14} aria-hidden="true" />
                          {item.label}
                        </span>
                        {item.description && <span className="block text-[12px] text-muted-foreground leading-[1.32]">{item.description}</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Button variant="default" size="sm" className="bg-foreground text-background hover:bg-foreground/90" asChild>
                <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer">Ingresar a Venley</a>
              </Button>
              <Button variant="hero" size="default" asChild>
                <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer">Empieza gratis</a>
              </Button>
            </div>

            <button
              className="lg:hidden p-2 text-foreground min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div
              id="mobile-menu"
              className="lg:hidden border-t border-border bg-card/98 backdrop-blur-xl pb-4"
              role="navigation"
              aria-label="Menú móvil"
            >
              <nav className="px-2 pt-2 flex flex-col gap-2">
                {(Object.keys(MENU_GROUPS) as MenuKey[]).map((key) => {
                  const group = MENU_GROUPS[key];
                  const GroupIcon = group.icon;
                  return (
                  <div key={key} className="rounded-xl border border-border bg-background/70">
                    <button
                      type="button"
                      onClick={() => setOpenMobileMenu((prev) => (prev === key ? null : key))}
                      className="w-full px-3 py-3 text-sm font-semibold text-foreground hover:bg-accent/70 rounded-xl transition-colors min-h-[48px] flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-expanded={openMobileMenu === key}
                    >
                      <span className="inline-flex items-center gap-2">
                        <GroupIcon size={15} aria-hidden="true" />
                        {group.label}
                      </span>
                      <ChevronDown size={16} className={`transition-transform ${openMobileMenu === key ? "rotate-180" : ""}`} />
                    </button>

                    {openMobileMenu === key && (
                      <div className="px-2 pb-2 space-y-1">
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            to={resolveHref(item.href)}
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              setOpenMobileMenu(null);
                            }}
                            className={`px-3 py-2.5 text-sm rounded-lg transition-colors min-h-[46px] flex items-center justify-between border ${
                              isHrefActive(item.href)
                                ? "text-foreground bg-primary/10 border-primary/30"
                                : "text-muted-foreground border-transparent hover:text-foreground hover:bg-accent/70"
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <item.icon size={14} aria-hidden="true" />
                              {item.label}
                            </span>
                            <ChevronRight size={14} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )})}

                <Link
                  to="/precio"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`mx-1 px-3 py-3 text-sm font-semibold rounded-xl border transition-colors min-h-[48px] flex items-center justify-between ${
                    isPricingActive
                      ? "text-foreground bg-primary/10 border-primary/30"
                      : "text-foreground border-border bg-background/70 hover:bg-accent/70"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">Precio</span>
                  <ChevronRight size={14} aria-hidden="true" />
                </Link>

                <div className="flex flex-col gap-2 px-4 pt-4 border-t border-border mt-2">
                  <Button variant="default" size="default" className="min-h-[48px] bg-foreground text-background hover:bg-foreground/90" asChild>
                    <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer">Ingresar a Venley</a>
                  </Button>
                  <Button variant="hero" size="default" className="min-h-[48px]" asChild>
                    <a href="https://app.venley.ai" target="_blank" rel="noopener noreferrer">Empieza gratis</a>
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
