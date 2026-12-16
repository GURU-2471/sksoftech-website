import nodemailer from "nodemailer";

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.warn("Email skipped: GMAIL_USER or GMAIL_APP_PASSWORD not configured.");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"SK Softech & Digital Marketing" <${user}>`,
      to,
      subject,
      html,
    });
    return true;
  } catch (err) {
    console.error("Non-blocking email send error:", err);
    return false;
  }
}

export function buildInquiryEmailHtml(data: {
  name: string;
  email: string;
  phone?: string | null;
  service?: string | null;
  message: string;
}): string {
  return `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #219EBC; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">New Website Inquiry — SK Softech</h2>
      </div>
      <div style="padding: 24px; color: #0f172a; line-height: 1.6;">
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
        <p><strong>Service Interest:</strong> ${data.service || "General Inquiry"}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #F4FAFC; border-left: 4px solid #FFB703; padding: 12px 16px; border-radius: 6px; white-space: pre-wrap;">${data.message}</div>
      </div>
    </div>
  `;
}
