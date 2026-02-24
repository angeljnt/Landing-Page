import { Header } from "./Header";
import { Footer } from "./Footer";

interface LegalPageLayoutProps {
  children: React.ReactNode;
  title: string;
  lastModified: string;
}

export function LegalPageLayout({ children, title, lastModified }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pt-24 pb-16 page-main">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <article className="prose prose-lg max-w-none">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">{title}</h1>
            <p className="text-muted-foreground text-sm mb-8">Última modificación: {lastModified}</p>
            <div className="text-foreground/90 leading-relaxed space-y-6">
              {children}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
