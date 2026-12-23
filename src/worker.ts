interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
  RESEND_API_KEY: string;
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    return json({ ok: false, error: "Configuración de correo incompleta." }, 500);
  }

  let data: Record<string, string> = {};
  const contentType = request.headers.get("content-type") ?? "";

  try {
    if (contentType.includes("application/json")) {
      const parsed = (await request.json()) as Record<string, unknown>;
      for (const [k, v] of Object.entries(parsed)) {
        data[k] = typeof v === "string" ? v.trim() : "";
      }
    } else {
      const formData = await request.formData();
      for (const [k, v] of formData.entries()) {
        data[k] = typeof v === "string" ? v.trim() : "";
      }
    }
  } catch {
    return json({ ok: false, error: "Formato de solicitud inválido." }, 400);
  }

  // Honeypot anti-spam: responder OK en silencio si el campo oculto fue completado
  if (data.website) {
    return json({ ok: true }, 200);
  }

  const nombre = data.nombre ?? "";
  const email = data.email ?? "";
  const telefono = data.telefono ?? "";
  const mensaje = data.mensaje ?? "";

  if (!nombre || !email || !mensaje) {
    return json({ ok: false, error: "Completa nombre, email y mensaje." }, 400);
  }

  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: "El email no tiene un formato válido." }, 400);
  }

  if (nombre.length > 150 || telefono.length > 50 || mensaje.length > 5000) {
    return json({ ok: false, error: "Uno de los campos supera el largo permitido." }, 400);
  }

  const lines = [
    `Nombre: ${nombre}`,
    `Email: ${email}`,
    telefono ? `Teléfono: ${telefono}` : null,
    "",
    "Mensaje:",
    mensaje,
  ].filter((line): line is string => line !== null);

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `Nuevo contacto: ${nombre}`,
      text: lines.join("\n"),
    }),
  });

  if (!resendRes.ok) {
    return json({ ok: false, error: "No se pudo enviar el correo." }, 502);
  }

  return json({ ok: true }, 200);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return json({ ok: false, error: "Método no permitido." }, 405);
      }
      return handleContact(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
