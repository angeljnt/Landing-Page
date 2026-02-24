import { useNavigate } from "react-router-dom";
import venleyLogo from "@/assets/venley-logo.svg";

const WHATSAPP_NUMBER = "584228365390";
const CONTACT_EMAIL = "contacto@venley.ai";

const pageLinks = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
  { label: "Bases de Datos", href: "/bases-de-datos" },
  { label: "Clientes", href: "/clientes/firmas-de-abogados" },
  { label: "Precio", href: "/precio" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
  { label: "Blog", href: "/blog" },
];

const legalLinks = [
  { label: "Aviso Legal", href: "/aviso-legal" },
  { label: "Términos de Uso de la App", href: "/terminos-de-uso" },
  { label: "Política de Privacidad de la App", href: "/politicas-de-privacidad" },
  { label: "Política de Cookies", href: "/politicas-de-cookies" },
];

const socialLinks = [
  { 
    label: "Instagram de Venley", 
    href: "https://instagram.com/venley.ai",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  { 
    label: "TikTok de Venley", 
    href: "https://tiktok.com/@venley.ai",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
      </svg>
    ),
  },
  { 
    label: "LinkedIn de Venley", 
    href: "https://www.linkedin.com/company/venley-ai/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
];

// Smooth scroll to top then navigate
const useSmoothNavigate = () => {
  const navigate = useNavigate();
  
  return (href: string) => {
    if (href.includes("#")) {
      navigate(href);
      return;
    }

    // If already at top, navigate immediately
    if (window.scrollY === 0) {
      navigate(href);
      return;
    }
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Wait for scroll to complete, then navigate
    const checkScrollEnd = () => {
      if (window.scrollY === 0) {
        navigate(href);
      } else {
        requestAnimationFrame(checkScrollEnd);
      }
    };
    
    // Start checking after a small delay
    setTimeout(() => {
      requestAnimationFrame(checkScrollEnd);
    }, 50);
  };
};
export function Footer() {
  const smoothNavigate = useSmoothNavigate();
  
  const handleLegalLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    smoothNavigate(href);
  };

  return (
    <footer className="bg-[hsl(220_20%_12%)] text-white py-12 border-t border-[hsl(220_20%_20%)]" role="contentinfo">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Contact */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4 h-5">
              <img 
                src={venleyLogo} 
                alt="" 
                className="h-5 w-auto brightness-0 invert" 
                aria-hidden="true"
              />
              <span className="text-sm font-semibold uppercase tracking-wider opacity-70">venley</span>
            </div>
            <div className="space-y-2 text-sm opacity-80">
              <a 
                href={`mailto:${CONTACT_EMAIL}`} 
                className="block hover:opacity-100 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground rounded"
              >
                {CONTACT_EMAIL}
              </a>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`} 
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:opacity-100 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground rounded"
              >
                WhatsApp: +58 422 836 5390
              </a>
            </div>
          </div>

          {/* Page Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-70">
              Navegación
            </h4>
            <nav aria-label="Enlaces de navegación del sitio">
              <ul className="space-y-2 text-sm">
                {pageLinks.map((link) => (
                  <li key={link.href}>
                    <a 
                      href={link.href}
                      onClick={(e) => handleLegalLinkClick(e, link.href)}
                      className="opacity-80 hover:opacity-100 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground rounded cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-70">
              Legal
            </h4>
            <nav aria-label="Enlaces legales de Venley">
              <ul className="space-y-2 text-sm">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <a 
                      href={link.href}
                      onClick={(e) => handleLegalLinkClick(e, link.href)}
                      className="opacity-80 hover:opacity-100 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground rounded cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-70">
              Síguenos
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-11 h-11 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm opacity-80">
            <p>© 2026 Venezolana de Tecnología Legal S.A. RIF J-505515551</p>
          </div>
          <p className="text-center text-xs opacity-70 mt-2">
            Cifras con corte Feb 2026. Se actualizan de forma continua.
          </p>
        </div>
      </div>
    </footer>
  );
}
