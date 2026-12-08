import nodemailer from 'nodemailer';
import { config } from '../config.js';

const { mail } = config;
// All three are needed to log in; with any missing, email counts as off instead of failing every send.
const transport = mail.host && mail.user && mail.pass
  ? nodemailer.createTransport({
      host: mail.host,
      port: mail.port,
      secure: mail.port === 465,
      auth: { user: mail.user, pass: mail.pass },
    })
  : null;

export const mailEnabled = Boolean(transport);

/** Sends an email. Without SMTP settings it prints the email to the log instead, so local dev still works. */
export async function sendMail({ to, subject, text, replyTo }) {
  if (!transport) {
    console.log(`[mail:dev] to=${to} subject="${subject}"\n${text}\n`);
    return;
  }
  await transport.sendMail({ from: mail.from, to, subject, text, replyTo });
}

/** Notifies the editors. Never throws: a failed notification must not fail the visitor's request. */
export async function notifyEditors(subject, text, replyTo) {
  if (!mail.notify) return;
  try {
    await sendMail({ to: mail.notify, subject: `[Etno Macedonia] ${subject}`, text, replyTo });
  } catch (err) {
    console.error('[mail] notify failed:', err.message);
  }
}
