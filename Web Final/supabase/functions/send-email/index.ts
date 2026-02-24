import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import {
  encode as encodeBase64,
  decode as decodeBase64,
} from "https://deno.land/std@0.190.0/encoding/base64.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface EmailRequest {
  type: "demo" | "contact";
  nombre: string;
  organizacion?: string;
  cargo?: string;
  email: string;
  comentarios?: string;
  // Metadata
  timestamp_iso?: string;
  page_url?: string;
  referrer?: string;
  user_agent?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; firstRequest: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record) {
    rateLimitMap.set(ip, { count: 1, firstRequest: now });
    return false;
  }
  
  if (now - record.firstRequest > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, firstRequest: now });
    return false;
  }
  
  record.count++;
  if (record.count > RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  
  return false;
}

function isValidEmail(value: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

function sanitizeInput(value: string): string {
  return value
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, 500);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getFirstName(nombre: string): string {
  const parts = nombre.trim().split(/\s+/);
  return parts[0] || nombre;
}

// Parse Azure connection string
function parseConnectionString(connectionString: string): { endpoint: string; accessKey: string } {
  const parts = connectionString.split(";");
  let endpoint = "";
  let accessKey = "";

  for (const part of parts) {
    const trimmed = part.trim();
    const lower = trimmed.toLowerCase();
    if (lower.startsWith("endpoint=")) {
      endpoint = trimmed.substring(trimmed.indexOf("=") + 1);
    } else if (lower.startsWith("accesskey=")) {
      accessKey = trimmed.substring(trimmed.indexOf("=") + 1);
    }
  }

  if (!endpoint || !accessKey) {
    throw new Error("Invalid connection string: missing endpoint or accesskey");
  }

  return { endpoint: endpoint.replace(/\/$/, ""), accessKey };
}

async function computeContentHash(content: string): Promise<string> {
  const data = new TextEncoder().encode(content);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return encodeBase64(hashBuffer);
}

async function computeSignature(stringToSign: string, secretBase64: string): Promise<string> {
  const keyBytes = decodeBase64(secretBase64);
  const rawKey = new Uint8Array(keyBytes).slice().buffer;

  const key = await crypto.subtle.importKey(
    "raw",
    rawKey,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signatureBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(stringToSign),
  );

  return encodeBase64(signatureBuffer);
}

async function createAuthorizationHeader(
  method: string,
  url: URL,
  body: string,
  accessKey: string
): Promise<{ headers: Record<string, string> }> {
  const date = new Date().toUTCString();
  const host = url.host;
  const pathAndQuery = url.pathname + url.search;
  const contentHash = await computeContentHash(body);
  
  const stringToSign = `${method}\n${pathAndQuery}\n${date};${host};${contentHash}`;
  const signature = await computeSignature(stringToSign, accessKey);
  
  const authorizationHeader = `HMAC-SHA256 SignedHeaders=x-ms-date;host;x-ms-content-sha256&Signature=${signature}`;
  
  return {
    headers: {
      "x-ms-date": date,
      "x-ms-content-sha256": contentHash,
      "Authorization": authorizationHeader,
      "Content-Type": "application/json",
    }
  };
}

// Send email via Azure Communication Services
async function sendEmail(
  endpoint: string,
  accessKey: string,
  senderAddress: string,
  recipientEmail: string,
  subject: string,
  htmlContent: string,
  plainTextContent: string,
  replyTo?: string
): Promise<{ success: boolean; error?: string }> {
  const emailPayload: Record<string, unknown> = {
    senderAddress,
    content: {
      subject,
      html: htmlContent,
      plainText: plainTextContent,
    },
    recipients: {
      to: [{ address: recipientEmail }],
    },
  };

  if (replyTo) {
    emailPayload.replyTo = [{ address: replyTo }];
  }

  const body = JSON.stringify(emailPayload);
  const apiUrl = new URL(`${endpoint}/emails:send?api-version=2025-09-01`);
  
  const { headers: authHeaders } = await createAuthorizationHeader("POST", apiUrl, body, accessKey);

  const response = await fetch(apiUrl.toString(), {
    method: "POST",
    headers: authHeaders,
    body,
  });

  const responseText = await response.text();
  console.log(`Azure response for ${recipientEmail}: ${response.status} - ${responseText}`);

  if (!response.ok) {
    return { success: false, error: `Azure API error: ${response.status} - ${responseText}` };
  }

  return { success: true };
}

// Generate internal email HTML
function generateInternalEmailHtml(data: {
  nombre: string;
  organizacion: string;
  cargo: string;
  email: string;
  comentarios: string;
  timestamp_iso: string;
  page_url: string;
  referrer: string;
  user_agent: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
}): string {
  return `<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Nueva solicitud de demo</title>
</head>
<body style="margin:0;padding:0;font-family:'Helvetica Neue',Arial,sans-serif;background-color:#f4f4f4;color:#000;">
  <div style="max-width:600px;margin:24px auto;background-color:#ffffff;border-radius:8px;padding:24px;">
    <h1 style="font-size:20px;font-weight:bold;margin-bottom:16px;">Nueva solicitud de demo corporativo</h1>
    <p style="margin-bottom:12px;color:#444;">Se ha recibido una nueva solicitud desde el formulario de contacto.</p>
    <div style="background-color:#f9f9f9;border-radius:6px;padding:16px;margin-bottom:16px;">
      <p style="margin:4px 0;"><strong>Nombre:</strong> ${escapeHtml(data.nombre)}</p>
      <p style="margin:4px 0;"><strong>Organización:</strong> ${escapeHtml(data.organizacion)}</p>
      <p style="margin:4px 0;"><strong>Cargo:</strong> ${escapeHtml(data.cargo)}</p>
      <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:4px 0;"><strong>Comentarios:</strong> ${escapeHtml(data.comentarios) || "Sin comentarios"}</p>
    </div>
    <div style="font-size:11px;color:#888;border-top:1px solid #eee;padding-top:12px;margin-top:16px;">
      <p style="margin:2px 0;"><strong>Timestamp:</strong> ${escapeHtml(data.timestamp_iso)}</p>
      <p style="margin:2px 0;"><strong>Page URL:</strong> ${escapeHtml(data.page_url)}</p>
      <p style="margin:2px 0;"><strong>Referrer:</strong> ${escapeHtml(data.referrer)}</p>
      <p style="margin:2px 0;"><strong>User-Agent:</strong> ${escapeHtml(data.user_agent)}</p>
      <p style="margin:2px 0;"><strong>UTM:</strong> source=${escapeHtml(data.utm_source)} | medium=${escapeHtml(data.utm_medium)} | campaign=${escapeHtml(data.utm_campaign)} | content=${escapeHtml(data.utm_content)} | term=${escapeHtml(data.utm_term)}</p>
    </div>
    <p style="margin-top:16px;color:#444;">Por favor, revisa esta solicitud lo antes posible para dar seguimiento.</p>
  </div>
</body>
</html>`;
}

function generateInternalEmailPlainText(data: {
  nombre: string;
  organizacion: string;
  cargo: string;
  email: string;
  comentarios: string;
  timestamp_iso: string;
  page_url: string;
  referrer: string;
  user_agent: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
}): string {
  return `Nueva solicitud de demo corporativo

Nombre: ${data.nombre}
Organización: ${data.organizacion}
Cargo: ${data.cargo}
Email: ${data.email}
Comentarios: ${data.comentarios || "Sin comentarios"}

Timestamp: ${data.timestamp_iso}
Page URL: ${data.page_url}
Referrer: ${data.referrer}
User-Agent: ${data.user_agent}
UTM: source=${data.utm_source} | medium=${data.utm_medium} | campaign=${data.utm_campaign} | content=${data.utm_content} | term=${data.utm_term}

Acción: dar seguimiento.`;
}

// Generate visitor confirmation email HTML
function generateVisitorEmailHtml(data: {
  first_name: string;
  nombre: string;
  organizacion: string;
  cargo: string;
  email: string;
  comentarios: string;
}): string {
  return `<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Solicitud de demo recibida</title>
<style>
  body {
    margin: 0;
    padding: 0;
    font-family: "Helvetica Neue", Arial, sans-serif;
    background-color: #f4f4f4;
    color: #000;
  }
  .container {
    max-width: 600px;
    margin: 24px auto;
    background-color: #ffffff;
    border-radius: 8px;
    padding: 24px;
  }
  .logo {
    text-align: center;
    margin-bottom: 16px;
  }
  .logo img {
    width: 160px;
    height: auto;
  }
  .greeting {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 12px;
  }
  .section {
    margin-bottom: 12px;
  }
  .footer {
    font-size: 11px;
    color: #666;
    text-align: center;
    margin-top: 20px;
  }
  @media only screen and (max-width: 480px) {
    .container {
      padding: 20px 16px;
    }
  }
</style>
</head>
<body>
  <div class="container">
    <div class="logo">
      <img src="https://mcusercontent.com/6f07d0a0d26679cfda3eb0c9d/images/755210c5-6074-718f-a96c-33c0e5786ff3.png" alt="Venley" />
    </div>
    <div class="greeting">
      Hola ${escapeHtml(data.first_name)}, 👋
    </div>
    <div class="section">
      ¡Gracias por solicitar una demo corporativa!
    </div>
    <div class="section">
      Recibimos tu solicitud con los siguientes datos:
    </div>
    <div class="section" style="background-color:#f9f9f9;border-radius:6px;padding:12px;">
      <p style="margin:4px 0;"><strong>Nombre:</strong> ${escapeHtml(data.nombre)}</p>
      <p style="margin:4px 0;"><strong>Organización:</strong> ${escapeHtml(data.organizacion)}</p>
      <p style="margin:4px 0;"><strong>Cargo:</strong> ${escapeHtml(data.cargo)}</p>
      <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:4px 0;"><strong>Comentarios:</strong> ${escapeHtml(data.comentarios) || "Sin comentarios"}</p>
    </div>
    <div class="section">
      Nuestro equipo está revisando tu solicitud y se pondrá en contacto contigo lo antes posible para coordinar la demo. Gracias por tu interés.
    </div>
    <div class="section">
      Si necesitas ayuda antes de eso, escríbenos:
    </div>
    <div class="section">
      📧 <a href="mailto:soporte@venley.ai" style="color:#2563eb;">soporte@venley.ai</a><br>
      💬 <a href="https://wa.me/584228365390" style="color:#2563eb;">Escríbenos por WhatsApp</a>
    </div>
    <div class="footer">
      Este es un correo automático de confirmación.
    </div>
  </div>
</body>
</html>`;
}

function generateVisitorEmailPlainText(data: {
  first_name: string;
  nombre: string;
  organizacion: string;
  cargo: string;
  email: string;
  comentarios: string;
}): string {
  return `Hola ${data.first_name},

¡Gracias por solicitar una demo corporativa!

Recibimos tu solicitud con estos datos:
Nombre: ${data.nombre}
Organización: ${data.organizacion}
Cargo: ${data.cargo}
Email: ${data.email}
Comentarios: ${data.comentarios || "Sin comentarios"}

Nuestro equipo revisará tu solicitud y se pondrá en contacto contigo para coordinar la demo.

Soporte:
soporte@venley.ai
WhatsApp: https://wa.me/584228365390`;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() 
      || req.headers.get("cf-connecting-ip") 
      || "unknown";
    
    if (isRateLimited(clientIP)) {
      console.log(`Rate limit exceeded for IP: ${clientIP}`);
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
        {
          status: 429,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const connectionString = Deno.env.get("AZURE_COMMUNICATION_CONNECTION_STRING");
    
    if (!connectionString) {
      throw new Error("Azure Communication connection string not configured");
    }

    const { endpoint, accessKey } = parseConnectionString(connectionString);
    const rawData: EmailRequest = await req.json();
    
    // Sanitize all inputs
    const nombre = sanitizeInput(rawData.nombre || "");
    const organizacion = sanitizeInput(rawData.organizacion || "");
    const cargo = sanitizeInput(rawData.cargo || "");
    const email = sanitizeInput(rawData.email || "");
    const comentarios = sanitizeInput(rawData.comentarios || "");
    
    // Metadata
    const timestamp_iso = rawData.timestamp_iso || new Date().toISOString();
    const page_url = sanitizeInput(rawData.page_url || "");
    const referrer = sanitizeInput(rawData.referrer || "");
    const user_agent = sanitizeInput(rawData.user_agent || "");
    const utm_source = sanitizeInput(rawData.utm_source || "");
    const utm_medium = sanitizeInput(rawData.utm_medium || "");
    const utm_campaign = sanitizeInput(rawData.utm_campaign || "");
    const utm_content = sanitizeInput(rawData.utm_content || "");
    const utm_term = sanitizeInput(rawData.utm_term || "");

    // Validate required fields
    if (!nombre || !organizacion || !cargo || !email) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: nombre, organizacion, cargo, email" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate email format
    if (!isValidEmail(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    console.log(`Processing demo email request from: ${nombre} <${email}> (IP: ${clientIP})`);

    const first_name = getFirstName(nombre);
    const senderAddress = "DoNotReply@venley.ai";

    const emailData = {
      nombre,
      organizacion,
      cargo,
      email,
      comentarios,
      timestamp_iso,
      page_url,
      referrer,
      user_agent,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term,
    };

    const visitorData = {
      first_name,
      nombre,
      organizacion,
      cargo,
      email,
      comentarios,
    };

    // Send internal email
    const internalResult = await sendEmail(
      endpoint,
      accessKey,
      senderAddress,
      "contacto@venley.ai",
      "[Solicitud de demo] Nuevo contacto desde el formulario",
      generateInternalEmailHtml(emailData),
      generateInternalEmailPlainText(emailData),
      email // Reply-To = visitor's email
    );

    if (!internalResult.success) {
      console.error("Failed to send internal email:", internalResult.error);
      throw new Error(internalResult.error);
    }

    console.log("Internal email sent successfully to contacto@venley.ai");

    // Send confirmation email to visitor
    const visitorResult = await sendEmail(
      endpoint,
      accessKey,
      senderAddress,
      email,
      "[Venley.ai] Recibimos tu solicitud de demo corporativa",
      generateVisitorEmailHtml(visitorData),
      generateVisitorEmailPlainText(visitorData),
      "soporte@venley.ai" // Reply-To = support
    );

    if (!visitorResult.success) {
      console.error("Failed to send visitor confirmation email:", visitorResult.error);
      // Don't throw - internal email was sent, just log the error
    } else {
      console.log(`Visitor confirmation email sent successfully to ${email}`);
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
