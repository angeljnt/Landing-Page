import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export default function PoliticasCookies() {
  return (
    <LegalPageLayout title="POLÍTICAS DE COOKIES" lastModified="8 de enero de 2026">
      <p>
        Estas Políticas de Cookies explican cómo Venezolana de Tecnología Legal, S.A. ("Venley", "Nosotros") utiliza cookies y tecnologías similares en nuestra página web www.venley.ai (en lo sucesivo, el "Sitio Web"). Este documento complementa nuestras Políticas de Privacidad y debe leerse en conjunto con ellas.
      </p>

      <section>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. ¿Qué son las Cookies?</h2>
        <p>
          Las cookies son pequeños archivos de texto que se colocan en tu ordenador o dispositivo móvil cuando visitas un sitio web. Son ampliamente utilizadas para hacer que los sitios web funcionen, o funcionen de manera más eficiente, así como para proporcionar información a los propietarios del sitio.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. ¿Cómo y Por Qué Usamos las Cookies?</h2>
        <p>
          En nuestro Sitio Web, utilizamos únicamente las cookies que son estrictamente necesarias para su funcionamiento.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>
            <strong>Cookies Esenciales (Estrictamente Necesarias):</strong> Estas cookies son indispensables para que puedas navegar por el Sitio Web y usar sus funciones básicas. No se pueden desactivar en nuestros sistemas. Generalmente, se configuran en respuesta a acciones realizadas por ti, como solicitudes de servicios, pero no almacenan ninguna información de identificación personal. Su propósito es garantizar la seguridad y el correcto funcionamiento técnico de nuestra página.
          </li>
        </ul>
        <p className="mt-4">
          <strong>Aclaratoria Importante:</strong> No utilizamos cookies de rendimiento, de funcionalidad ni de marketing o publicidad en nuestro Sitio Web, ya que no cuenta con funciones de inicio de sesión de usuario ni de seguimiento para dichos fines.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. ¿Cómo Puedes Controlar las Cookies?</h2>
        <p>
          Aunque nuestras cookies son esenciales y no recopilan información personal, tienes el derecho de decidir si aceptas o rechazas las cookies en general a través de la configuración de tu navegador web.
        </p>
        <p className="mt-4">
          La mayoría de los navegadores web te permiten gestionar tus preferencias de cookies. Puedes configurar tu navegador para que rechace las cookies o elimine ciertas cookies. A continuación, te proporcionamos enlaces a las guías de los navegadores más populares para que puedas gestionar esta configuración:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>
            <strong>Google Chrome:</strong>{" "}
            <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
              https://support.google.com/chrome/answer/95647
            </a>
          </li>
          <li>
            <strong>Mozilla Firefox:</strong>{" "}
            <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
              https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias
            </a>
          </li>
          <li>
            <strong>Microsoft Edge:</strong>{" "}
            <a href="https://support.microsoft.com/es-es/windows/microsoft-edge-datos-de-exploración-y-privacidad-bb8174ba-9d73-dcf2-9b4a-c582b4e640dd" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
              https://support.microsoft.com/es-es/windows/microsoft-edge-datos-de-exploración-y-privacidad-bb8174ba-9d73-dcf2-9b4a-c582b4e640dd
            </a>
          </li>
          <li>
            <strong>Safari (macOS):</strong>{" "}
            <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
              https://support.apple.com/es-es/guide/safari/sfri11471/mac
            </a>
          </li>
          <li>
            <strong>Safari (iOS):</strong>{" "}
            <a href="https://support.apple.com/es-es/HT201265" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
              https://support.apple.com/es-es/HT201265
            </a>
          </li>
        </ul>
        <p className="mt-4">
          Si utilizas un navegador diferente, te recomendamos consultar su documentación oficial. Ten en cuenta que si decides bloquear todas las cookies (incluidas las esenciales), es posible que no puedas acceder a la totalidad o a partes de nuestro Sitio Web.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Actualizaciones de estas Políticas</h2>
        <p>
          Podremos actualizar estas Políticas de Cookies periódicamente para reflejar, por ejemplo, cambios en las cookies que utilizamos o por otras razones operativas, legales o regulatorias. Te recomendamos revisar este documento de forma periódica.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">5. ¿Cómo Puedes Contactarnos?</h2>
        <p>
          Si tienes alguna duda sobre nuestro uso de cookies, puedes contactarnos a través del correo electrónico: <a href="mailto:privacidad@venley.ai" className="text-primary hover:underline">privacidad@venley.ai</a>
        </p>
      </section>
    </LegalPageLayout>
  );
}
