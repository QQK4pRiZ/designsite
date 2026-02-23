import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const RECIPIENT = "info@aquarchitecture.com";

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();
    const { nome, email, progetto, messaggio } = body as {
      nome?: string;
      email?: string;
      progetto?: string;
      messaggio?: string;
    };

    if (!nome || !email || !progetto) {
      return NextResponse.json(
        { error: "Campi obbligatori mancanti." },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      from: "AQUA Contatti <onboarding@resend.dev>",
      to: RECIPIENT,
      replyTo: email,
      subject: `Nuovo progetto — ${nome}`,
      html: `
        <div style="font-family: sans-serif; max-width: 520px; color: #1A1A18;">
          <h2 style="font-weight: 300; border-bottom: 1px solid #e0dbd1; padding-bottom: 1rem; margin-bottom: 1.5rem;">
            Nuova richiesta di progetto
          </h2>
          <table style="width:100%; border-collapse:collapse;">
            <tr><td style="padding:0.5rem 0; color:#9A9A90; font-size:0.8rem; width:140px;">NOME</td><td style="padding:0.5rem 0;">${nome}</td></tr>
            <tr><td style="padding:0.5rem 0; color:#9A9A90; font-size:0.8rem;">EMAIL</td><td style="padding:0.5rem 0;"><a href="mailto:${email}" style="color:#1A1A18;">${email}</a></td></tr>
            <tr><td style="padding:0.5rem 0; color:#9A9A90; font-size:0.8rem;">TIPOLOGIA</td><td style="padding:0.5rem 0;">${progetto}</td></tr>
            ${messaggio ? `<tr><td style="padding:0.5rem 0; color:#9A9A90; font-size:0.8rem; vertical-align:top;">MESSAGGIO</td><td style="padding:0.5rem 0; line-height:1.6;">${messaggio.replace(/\n/g, "<br/>")}</td></tr>` : ""}
          </table>
          <p style="margin-top:2rem; color:#9A9A90; font-size:0.75rem;">
            Inviato tramite il form di contatto AQUA Design Thinking
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Errore invio email." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Errore server." }, { status: 500 });
  }
}
