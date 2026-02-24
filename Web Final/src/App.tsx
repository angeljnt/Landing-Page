import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AvisoLegal from "./pages/AvisoLegal";
import PoliticasCookies from "./pages/PoliticasCookies";
import TerminosDeUso from "./pages/TerminosDeUso";
import PoliticasPrivacidad from "./pages/PoliticasPrivacidad";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Productos from "./pages/Productos";
import BasesDeDatos from "./pages/BasesDeDatos";
import ClientesSegmento from "./pages/ClientesSegmento";
import Precio from "./pages/Precio";
import PreguntasFrecuentes from "./pages/PreguntasFrecuentes";
import BaseJuridica from "./pages/productos/BaseJuridica";
import TratadosConvenios from "./pages/productos/TratadosConvenios";
import ChatIA from "./pages/productos/ChatIA";
import Colecciones from "./pages/productos/Colecciones";
import AgentesIA from "./pages/productos/AgentesIA";
import VenleyMovil from "./pages/VenleyMovil";
import VenleyID from "./pages/VenleyID";
import CitadorBidireccional from "./pages/venley-id/CitadorBidireccional";
import CodigoComentadoVivo from "./pages/venley-id/CodigoComentadoVivo";
import GeneradorEscritos from "./pages/venley-id/GeneradorEscritos";
import AlertasLegales from "./pages/venley-id/AlertasLegales";
import NewsletterLegal from "./pages/venley-id/NewsletterLegal";
import InformesSectoriales from "./pages/venley-id/InformesSectoriales";
import { HashScrollHandler } from "./components/layout/HashScrollHandler";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <HashScrollHandler />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/aviso-legal" element={<AvisoLegal />} />
          <Route path="/politicas-de-cookies" element={<PoliticasCookies />} />
          <Route path="/terminos-de-uso" element={<TerminosDeUso />} />
          <Route path="/politicas-de-privacidad" element={<PoliticasPrivacidad />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/base-de-datos" element={<BaseJuridica />} />
          <Route path="/productos/base-juridica" element={<Navigate to="/productos/base-de-datos" replace />} />
          <Route path="/productos/tratados-convenios" element={<TratadosConvenios />} />
          <Route path="/productos/chat-ia" element={<ChatIA />} />
          <Route path="/productos/colecciones" element={<Colecciones />} />
          <Route path="/productos/agentes-ia" element={<AgentesIA />} />
          <Route path="/bases-de-datos" element={<BasesDeDatos />} />
          <Route path="/clientes" element={<Navigate to="/clientes/firmas-de-abogados" replace />} />
          <Route path="/clientes/despachos" element={<Navigate to="/clientes/firmas-de-abogados" replace />} />
          <Route path="/clientes/:segmento" element={<ClientesSegmento />} />
          <Route path="/precio" element={<Precio />} />
          <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
          <Route path="/venley-movil" element={<VenleyMovil />} />
          <Route path="/venley-id" element={<VenleyID />} />
          <Route path="/venley-id/citador-bidireccional" element={<CitadorBidireccional />} />
          <Route path="/venley-id/codigo-comentado-vivo" element={<CodigoComentadoVivo />} />
          <Route path="/venley-id/generador-escritos" element={<GeneradorEscritos />} />
          <Route path="/venley-id/alertas-legales" element={<AlertasLegales />} />
          <Route path="/venley-id/newsletter-legal" element={<NewsletterLegal />} />
          <Route path="/venley-id/informes-sectoriales" element={<InformesSectoriales />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
