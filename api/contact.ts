import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";

interface ContactPayload {
  type?: "contact" | "package-inquiry" | "audit";
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  businessName?: string;
  sector?: string;
  packageName?: string;
  packagePrice?: string;
  subject?: string;
}

function escapeHtml(str = ""): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = (process.env.EMAIL_PASS || "").replace(/\s+/g, "");
  const emailTo = process.env.EMAIL_TO || emailUser;
  const fromName = process.env.EMAIL_FROM_NAME || "Optiverse IT Solution Pvt. Ltd.";

  if (!emailUser || !emailPass || !emailTo) {
    return res.status(500).json({
      success: false,
      message: "Email service is not configured on the server.",
    });
  }

  const body: ContactPayload =
    typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

  const fullName = String(body.fullName || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const service = String(body.service || "General Inquiry").trim();
  const message = String(body.message || "").trim();

  if (!fullName || !phone) {
    return res.status(400).json({
      success: false,
      message: "Full name and phone number are required.",
    });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

  const subject =
    body.subject ||
    (body.type === "audit"
      ? `Audit Request: ${fullName} (${body.businessName || phone})`
      : body.type === "package-inquiry"
      ? `Package Inquiry: ${body.packageName || service} - ${fullName} (${phone})`
      : `New Connect Inquiry from ${fullName} (${service})`);

  const rows: Array<[string, string]> = [
    ["Full Name", fullName],
    ["Phone / WhatsApp", phone],
    ["Email Address", email || "Not provided"],
  ];

  if (body.businessName) rows.push(["Business Name", body.businessName]);
  if (body.sector) rows.push(["Industry / Sector", body.sector]);
  if (body.packageName) rows.push(["Selected Package", body.packageName]);
  if (body.packagePrice) rows.push(["Package Price", body.packagePrice]);
  if (service && !body.packageName) rows.push(["Requested Service", service]);
  rows.push(["Message / Notes", message || "No additional notes"]);

  const htmlRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#1e293b;width:180px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;color:#334155;white-space:pre-wrap;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;">
      <div style="background:#166534;color:#ffffff;padding:18px 24px;">
        <h2 style="margin:0;font-size:18px;">${escapeHtml(subject)}</h2>
        <p style="margin:4px 0 0;font-size:12px;opacity:0.9;">Submitted via optiverseits.com.np</p>
      </div>
      <div style="padding:20px 24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${htmlRows}
        </table>
      </div>
    </div>
  `;

  const text = rows.map(([label, val]) => `${label}: ${val}`).join("\n");

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${emailUser}>`,
      to: emailTo,
      ...(email ? { replyTo: email } : {}),
      subject,
      text,
      html,
    });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error("SMTP sendMail error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send email. Please try again later.",
    });
  }
}
