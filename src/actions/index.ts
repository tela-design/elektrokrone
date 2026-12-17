import { defineAction } from "astro:actions";
import { INQUIRY_WEBHOOK_URL } from "astro:env/server";
import { site } from "@/data/site";

export type FormState = { ok: boolean; message: string };

const INQUIRY_EMAIL = "info@elektro-krone.de";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// nimmt die anfrage entgegen und leitet sie an INQUIRY_WEBHOOK_URL weiter
async function sendInquiry(data: FormData): Promise<FormState> {
  // honeypot: bots füllen das versteckte feld aus
  if (String(data.get("website") ?? "")) {
    return { ok: true, message: "Vielen Dank für Ihre Nachricht." };
  }

  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const service = String(data.get("service") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (!name || !EMAIL.test(email) || message.length < 10) {
    return { ok: false, message: "Bitte füllen Sie Name, eine gültige E-Mail und Ihre Nachricht aus." };
  }
  if (data.get("consent") !== "on") {
    return { ok: false, message: "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu." };
  }

  // ohne eigene webhook-url geht die anfrage per formsubmit.co als e-mail an das firmenpostfach
  const url = INQUIRY_WEBHOOK_URL || `https://formsubmit.co/ajax/${INQUIRY_EMAIL}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // formsubmit.co verlangt herkunft der website
        Origin: site.url,
        Referer: `${site.url}/kontakt`,
      },
      body: JSON.stringify({
        name,
        email,
        phone: phone || "-",
        anliegen: service || "-",
        message,
        _subject: `Neue Anfrage über elektro-krone.de von ${name}`,
        _template: "table",
        _captcha: "false",
      }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const result = await res.json().catch(() => null);
    if (result && (result.success === false || result.success === "false")) throw new Error("rejected");
  } catch {
    return { ok: false, message: "Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder rufen Sie an." };
  }

  return {
    ok: true,
    message:
      "Vielen Dank für Ihre Anfrage! Aufgrund der aktuell hohen Nachfrage kann die Bearbeitung 1–2 Wochen dauern. Wir melden uns so schnell wie möglich bei Ihnen. Bei dringenden Anliegen rufen Sie uns bitte an.",
  };
}

export const server = {
  sendInquiry: defineAction({ accept: "form", handler: (data) => sendInquiry(data) }),
};
