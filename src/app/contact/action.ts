"use server";
import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY;
const toEmail = process.env.CONTACT_TO_EMAIL || 'hello@thinkficus.com';
const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Ficus <onboarding@resend.dev>';

if (!apiKey) {
  // Fail early in dev; in prod Next will tree-shake this on build
  console.warn('Missing RESEND_API_KEY. Contact form will be disabled.');
}

export async function sendContactEmail({ name, email, message }: { name: string; email: string; message: string }) {
  if (!apiKey) {
    return { ok: false, error: 'Email service not configured.' };
  }

  const resend = new Resend(apiKey);
  const subject = `New message from ${name || 'Ficus website'}`;
  const safe = (s: string) => s.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]!));

  const html = `
    <div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; line-height: 1.6;">
      <h2 style="margin:0 0 8px 0;">Website contact</h2>
      <p style="margin:0 0 16px 0; color:#444;">A new message was submitted on thinkficus.com.</p>
      <p><strong>Name:</strong> ${safe(name)}</p>
      <p><strong>Email:</strong> ${safe(email)}</p>
      <p><strong>Message:</strong></p>
      <div style="white-space:pre-wrap;border:1px solid #eee;padding:12px;border-radius:8px;background:#fafafa;">${safe(message)}</div>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      reply_to: email || undefined,
      subject,
      html,
    } as any);

    if (error) return { ok: false, error: error.message || 'Failed to send' };
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Failed to send' };
  }
}


