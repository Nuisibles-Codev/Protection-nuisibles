import { NextResponse } from "next/server";
import { Resend } from "resend";
import { serviceLabel } from "@/lib/leads";

const resend = new Resend(process.env.RESEND_API_KEY);

const LIMITS = { name: 120, phone: 30, city: 120, service: 40, email: 200, message: 3000 } as const;
type Field = keyof typeof LIMITS;

/** Échappe le texte saisi par le visiteur avant de l'insérer dans l'e-mail HTML. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clean(body: Record<string, unknown>, field: Field): string {
  const raw = body[field];
  return typeof raw === "string" ? raw.trim().slice(0, LIMITS[field]) : "";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s.\-()]{8,19}$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    // Champ piège : un robot l'a rempli, on fait semblant d'accepter sans rien envoyer.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ message: "Envoyé avec succès" }, { status: 200 });
    }

    const name = clean(body, "name");
    const phone = clean(body, "phone");
    const city = clean(body, "city");
    const service = clean(body, "service");
    const email = clean(body, "email");
    const message = clean(body, "message");

    if (!name || !phone || !city) {
      return NextResponse.json({ message: "Champs requis manquants" }, { status: 400 });
    }
    if (!PHONE_RE.test(phone)) {
      return NextResponse.json({ message: "Numéro de téléphone invalide" }, { status: 400 });
    }
    if (email && !EMAIL_RE.test(email)) {
      return NextResponse.json({ message: "Adresse e-mail invalide" }, { status: 400 });
    }

    const prestation = serviceLabel(service);
    const phoneHref = phone.replace(/[^\d+]/g, "");
    const h = escapeHtml;

    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Protection Nuisibles <info@protection-nuisibles.fr>",
      to: process.env.EMAIL_TO || "contact@protection-nuisibles.fr",
      ...(email ? { replyTo: email } : {}),
      subject: `🚨 Nouvelle demande : ${prestation.replace(/[\r\n]/g, " ")} – ${city.replace(/[\r\n]/g, " ")}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 24px; border-radius: 12px;">
          <h2 style="color: #0056b3; margin-bottom: 20px; font-weight: 900;">🔥 Nouveau Contact - Protection Nuisibles</h2>

          <div style="background-color: #f8fafc; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
            <p style="margin: 4px 0;"><strong>Client :</strong> ${h(name)}</p>
            <p style="margin: 4px 0;"><strong>Téléphone :</strong> <a href="tel:${h(phoneHref)}" style="color: #0056b3; font-weight: bold;">${h(phone)}</a></p>
            <p style="margin: 4px 0;"><strong>Commune :</strong> ${h(city)}</p>
            <p style="margin: 4px 0;"><strong>Nuisible :</strong> ${h(prestation)}</p>
            <p style="margin: 4px 0;"><strong>Email :</strong> ${email ? h(email) : "Non renseigné"}</p>
          </div>

          <h3 style="color: #0f172a; margin-top: 0;">Précisions :</h3>
          <p style="color: #334155; line-height: 1.6; background-color: #fff; border-left: 4px solid #0056b3; padding-left: 12px; white-space: pre-wrap;">${message ? h(message) : "Aucune"}</p>
        </div>
      `,
    });

    if (error) return NextResponse.json({ message: "Envoi impossible" }, { status: 502 });
    return NextResponse.json({ message: "Envoyé avec succès" }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 });
  }
}
