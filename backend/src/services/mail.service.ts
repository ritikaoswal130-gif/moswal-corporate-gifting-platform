import "dotenv/config";
import { Resend } from "resend";

const { RESEND_API_KEY, MAIL_FROM, NOTIFY_EMAIL } = process.env;

// Real Resend keys look like re_xxxxxxxx. Anything else (placeholder text, stray characters)
// would crash the constructor, so treat it as "not configured" instead of taking the server down.
const keyLooksValid = /^re_[A-Za-z0-9_]{10,}$/.test(RESEND_API_KEY ?? "");
if (RESEND_API_KEY && !keyLooksValid) {
  console.warn("[mail] RESEND_API_KEY in .env is not a valid Resend key (expected re_...). Email is disabled.");
}

export const isMailConfigured = Boolean(keyLooksValid && MAIL_FROM);

const resend = isMailConfigured ? new Resend(RESEND_API_KEY) : null;

// Until your own domain is verified in Resend, mail can only be sent from
// onboarding@resend.dev and only to the Resend account owner's address.
const domainVerified = Boolean(MAIL_FROM && !/resend\.dev/i.test(MAIL_FROM));

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

interface MailInput { to: string; subject: string; html: string; replyTo?: string }

/** Sends an email. Never throws: a mail problem must not fail a customer's request. */
export async function sendMail({ to, subject, html, replyTo }: MailInput): Promise<boolean> {
  if (!resend || !MAIL_FROM) {
    console.warn(`[mail] Resend not configured - skipped: "${subject}"`);
    return false;
  }
  try {
    const { error } = await resend.emails.send({ from: MAIL_FROM, to, subject, html, replyTo });
    if (error) {
      console.error("[mail] Resend rejected the email:", error);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[mail] send failed:", error);
    return false;
  }
}

const owner = () => NOTIFY_EMAIL || "";

const table = (rows: [string, unknown][]) =>
  `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#64748b;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#0f172a"><b>${esc(v)}</b></td></tr>`
    )
    .join("")}</table>`;

export async function notifyNewRFQ(rfq: {
  rfq_number: string;
  guest_company: string | null;
  guest_email: string | null;
  guest_phone: string | null;
  items: { product_name: string; quantity: number }[];
}) {
  const items = rfq.items
    .map((i) => `<li>${esc(i.product_name)} &times; <b>${esc(i.quantity)}</b></li>`)
    .join("");
  await sendMail({
    to: owner(),
    replyTo: rfq.guest_email || undefined,
    subject: `New quote request ${rfq.rfq_number}${rfq.guest_company ? ` - ${rfq.guest_company}` : ""}`,
    html:
      `<h2 style="font-family:Arial,sans-serif">New quote request ${esc(rfq.rfq_number)}</h2>` +
      table([
        ["Company", rfq.guest_company],
        ["Email", rfq.guest_email],
        ["Phone", rfq.guest_phone],
      ]) +
      `<h3 style="font-family:Arial,sans-serif">Products</h3><ul style="font-family:Arial,sans-serif;font-size:14px">${items}</ul>`,
  });

  // acknowledgement to the customer (only once your own domain is verified in Resend)
  if (rfq.guest_email && domainVerified) {
    await sendMail({
      to: rfq.guest_email,
      subject: `We received your quote request ${rfq.rfq_number} - M Oswal Marketing`,
      html:
        `<p style="font-family:Arial,sans-serif;font-size:14px">Thank you for your enquiry. Your reference number is <b>${esc(rfq.rfq_number)}</b>. ` +
        `Our team will contact you shortly with a quotation.</p>` +
        `<p style="font-family:Arial,sans-serif;font-size:14px">M Oswal Marketing, Pune</p>`,
    });
  }
}

export async function notifyContact(c: {
  name: string; company_name?: string | null; email: string; phone: string; message: string; preferred_contact: string;
}) {
  await sendMail({
    to: owner(),
    replyTo: c.email,
    subject: `Website enquiry from ${c.name}`,
    html:
      `<h2 style="font-family:Arial,sans-serif">New website enquiry</h2>` +
      table([
        ["Name", c.name],
        ["Company", c.company_name],
        ["Email", c.email],
        ["Phone", c.phone],
        ["Prefers", c.preferred_contact],
      ]) +
      `<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(c.message)}</p>`,
  });
}
