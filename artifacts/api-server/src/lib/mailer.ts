import nodemailer from "nodemailer";
import { logger } from "./logger.js";

const SMTP_HOST  = process.env["SMTP_HOST"]  || "";
const SMTP_PORT  = Number(process.env["SMTP_PORT"] || 587);
const SMTP_USER  = process.env["SMTP_USER"]  || "";
const SMTP_PASS  = process.env["SMTP_PASS"]  || "";
const FROM_EMAIL = process.env["FROM_EMAIL"] || "noreply@bookmysquad.in";
const ADMIN_EMAIL  = "bookmysquad0@gmail.com";
const NOTIFY_EMAIL = process.env["NOTIFY_EMAIL"] || "bookmysquad@gmail.com";

const isConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

const transporter = isConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

if (isConfigured) {
  logger.info("Email service configured");
} else {
  logger.info("Email service not configured — set SMTP_HOST, SMTP_USER, SMTP_PASS to enable");
}

export async function sendBookingConfirmation(to: string, booking: {
  name: string;
  vendorName: string;
  packageName: string;
  eventDate: string;
  eventType: string;
  advancePaid: boolean;
  advanceAmount: number;
}) {
  if (!transporter) return;
  try {
    await transporter.sendMail({
      from: `Book My Squad <${FROM_EMAIL}>`,
      to,
      subject: `Booking Confirmed — ${booking.vendorName}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;background:#080604;color:#fff;padding:32px;border:1px solid rgba(212,175,55,0.3);border-radius:4px;">
          <div style="margin-bottom:24px;">
            <span style="font-family:serif;font-size:22px;color:#d4af37;letter-spacing:0.1em;">Book My Squad</span>
          </div>
          <h2 style="color:#d4af37;font-size:20px;margin:0 0 8px;">Booking Confirmed ✦</h2>
          <p style="color:#aaa;margin:0 0 24px;font-size:14px;">Hi ${booking.name}, your booking has been received. Here's a summary:</p>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
            <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
              <td style="padding:10px 0;color:#888;font-size:13px;width:40%;">Vendor</td>
              <td style="padding:10px 0;color:#d4af37;font-size:13px;font-weight:600;">${booking.vendorName}</td>
            </tr>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
              <td style="padding:10px 0;color:#888;font-size:13px;">Package</td>
              <td style="padding:10px 0;color:#fff;font-size:13px;">${booking.packageName}</td>
            </tr>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
              <td style="padding:10px 0;color:#888;font-size:13px;">Event Type</td>
              <td style="padding:10px 0;color:#fff;font-size:13px;">${booking.eventType}</td>
            </tr>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
              <td style="padding:10px 0;color:#888;font-size:13px;">Event Date</td>
              <td style="padding:10px 0;color:#fff;font-size:13px;">${booking.eventDate}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#888;font-size:13px;">Advance</td>
              <td style="padding:10px 0;font-size:13px;color:${booking.advancePaid ? "#50e3c2" : "#aaa"};">${booking.advancePaid ? `₹${booking.advanceAmount.toLocaleString("en-IN")} paid (refundable)` : "Not paid — pending confirmation"}</td>
            </tr>
          </table>
          <p style="color:#666;font-size:12px;border-top:1px solid rgba(255,255,255,0.06);padding-top:16px;">
            Questions? Reply to this email or visit <a href="https://bookmysquad.in" style="color:#d4af37;">bookmysquad.in</a>
          </p>
        </div>
      `,
    });
    logger.info({ to, vendorName: booking.vendorName }, "Booking confirmation email sent");

    // Admin notification
    await transporter.sendMail({
      from: `Book My Squad <${FROM_EMAIL}>`,
      to: ADMIN_EMAIL,
      subject: `[New Booking] ${booking.vendorName} — ${booking.name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;background:#0d0b08;color:#e5e0d8;padding:32px;border:1px solid rgba(212,175,55,0.3);">
          <h2 style="color:#d4af37;margin:0 0 16px;">New Booking Received</h2>
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <tr><td style="padding:8px 0;color:#a89880;width:35%;">Customer</td><td>${booking.name} &lt;${to}&gt;</td></tr>
            <tr><td style="padding:8px 0;color:#a89880;">Vendor</td><td>${booking.vendorName}</td></tr>
            <tr><td style="padding:8px 0;color:#a89880;">Package</td><td>${booking.packageName}</td></tr>
            <tr><td style="padding:8px 0;color:#a89880;">Event Type</td><td>${booking.eventType}</td></tr>
            <tr><td style="padding:8px 0;color:#a89880;">Event Date</td><td>${booking.eventDate}</td></tr>
            <tr><td style="padding:8px 0;color:#a89880;">Advance</td><td style="color:${booking.advancePaid ? "#50e3c2" : "#aaa"}">${booking.advancePaid ? `₹${booking.advanceAmount.toLocaleString("en-IN")} PAID` : "Not paid"}</td></tr>
          </table>
        </div>`,
    });
    logger.info({ admin: ADMIN_EMAIL }, "Admin booking alert sent");
  } catch (err) {
    logger.error({ err, to }, "Failed to send booking confirmation email");
  }
}

export async function sendEnquiryReceipt(to: string, enquiry: {
  name: string;
  subject: string;
  message: string;
}) {
  if (!transporter) return;
  try {
    await transporter.sendMail({
      from: `Book My Squad <${FROM_EMAIL}>`,
      to,
      subject: `Enquiry Received — ${enquiry.subject}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;background:#080604;color:#fff;padding:32px;border:1px solid rgba(212,175,55,0.3);border-radius:4px;">
          <div style="margin-bottom:24px;">
            <span style="font-family:serif;font-size:22px;color:#d4af37;letter-spacing:0.1em;">Book My Squad</span>
          </div>
          <h2 style="color:#d4af37;font-size:20px;margin:0 0 8px;">Enquiry Received ✦</h2>
          <p style="color:#aaa;margin:0 0 20px;font-size:14px;">Hi ${enquiry.name}, we've received your enquiry and will get back to you within 24 hours.</p>
          <div style="background:rgba(212,175,55,0.05);border-left:2px solid #d4af37;padding:14px 18px;margin-bottom:24px;">
            <p style="color:#888;font-size:11px;margin:0 0 6px;text-transform:uppercase;letter-spacing:0.1em;">Your message</p>
            <p style="color:#ddd;font-size:13px;margin:0;line-height:1.6;">${enquiry.message}</p>
          </div>
          <p style="color:#666;font-size:12px;border-top:1px solid rgba(255,255,255,0.06);padding-top:16px;">
            Team Book My Squad · <a href="https://bookmysquad.in" style="color:#d4af37;">bookmysquad.in</a>
          </p>
        </div>
      `,
    });
    logger.info({ to, subject: enquiry.subject }, "Enquiry receipt email sent");

    // Admin notification
    await transporter.sendMail({
      from: `Book My Squad <${FROM_EMAIL}>`,
      to: ADMIN_EMAIL,
      subject: `[New Enquiry] ${enquiry.subject} — ${enquiry.name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;background:#0d0b08;color:#e5e0d8;padding:32px;border:1px solid rgba(212,175,55,0.3);">
          <h2 style="color:#d4af37;margin:0 0 16px;">New Enquiry Received</h2>
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <tr><td style="padding:8px 0;color:#a89880;width:30%;">From</td><td>${enquiry.name} &lt;${to}&gt;</td></tr>
            <tr><td style="padding:8px 0;color:#a89880;">Type</td><td>${enquiry.subject}</td></tr>
          </table>
          <div style="margin-top:16px;background:rgba(212,175,55,0.05);border-left:2px solid #d4af37;padding:14px 18px;">
            <p style="color:#ddd;font-size:13px;margin:0;line-height:1.6;">${enquiry.message}</p>
          </div>
        </div>`,
    });
    logger.info({ admin: ADMIN_EMAIL }, "Admin enquiry alert sent");
  } catch (err) {
    logger.error({ err, to }, "Failed to send enquiry receipt email");
  }
}

export async function sendVendorEnquiryAlert(enquiry: {
  name: string;
  email: string;
  phone: string;
  vendorName: string;
  vendorCategory?: string;
  eventDate?: string;
  city?: string;
  message?: string;
}) {
  if (!transporter) return;
  const dateStr = enquiry.eventDate
    ? new Date(enquiry.eventDate).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })
    : "Not specified";

  try {
    // ── Notification to bookmysquad@gmail.com ──
    await transporter.sendMail({
      from: `Book My Squad <${FROM_EMAIL}>`,
      to: NOTIFY_EMAIL,
      subject: `✦ New Enquiry — ${enquiry.vendorName} | ${enquiry.name}`,
      html: `
        <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:#0d0a07;color:#e8e0d5;border:1px solid rgba(212,175,55,0.35);border-radius:4px;overflow:hidden;">
          <!-- Gold header bar -->
          <div style="height:4px;background:linear-gradient(90deg,transparent,#d4af37,transparent);"></div>
          <div style="padding:28px 32px 20px;">
            <div style="margin-bottom:20px;">
              <span style="font-size:11px;letter-spacing:0.3em;color:#d4af3799;text-transform:uppercase;">Book My Squad</span>
            </div>
            <h2 style="margin:0 0 4px;font-size:22px;color:#d4af37;font-weight:600;">New Enquiry Received ✦</h2>
            <p style="margin:0 0 24px;font-size:13px;color:#9a8f83;">A visitor has submitted an enquiry via the "Enquire Now" button.</p>

            <!-- Vendor highlight box -->
            <div style="background:rgba(212,175,55,0.07);border-left:3px solid #d4af37;padding:14px 18px;margin-bottom:24px;border-radius:2px;">
              <div style="font-size:10px;letter-spacing:0.25em;color:#d4af3780;text-transform:uppercase;margin-bottom:6px;">Enquiring About</div>
              <div style="font-size:18px;color:#d4af37;font-weight:700;">${enquiry.vendorName}</div>
              ${enquiry.vendorCategory ? `<div style="font-size:12px;color:#9a8f83;margin-top:3px;">${enquiry.vendorCategory}</div>` : ""}
            </div>

            <!-- Details table -->
            <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:24px;">
              <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
                <td style="padding:10px 0;color:#9a8f83;width:35%;vertical-align:top;">Name</td>
                <td style="padding:10px 0;color:#e8e0d5;font-weight:600;">${enquiry.name}</td>
              </tr>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
                <td style="padding:10px 0;color:#9a8f83;">Email</td>
                <td style="padding:10px 0;"><a href="mailto:${enquiry.email}" style="color:#d4af37;text-decoration:none;">${enquiry.email}</a></td>
              </tr>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
                <td style="padding:10px 0;color:#9a8f83;">Phone</td>
                <td style="padding:10px 0;"><a href="tel:${enquiry.phone}" style="color:#d4af37;text-decoration:none;">${enquiry.phone}</a></td>
              </tr>
              ${enquiry.city ? `
              <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
                <td style="padding:10px 0;color:#9a8f83;">City</td>
                <td style="padding:10px 0;color:#e8e0d5;">${enquiry.city}</td>
              </tr>` : ""}
              <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
                <td style="padding:10px 0;color:#9a8f83;">Event Date</td>
                <td style="padding:10px 0;color:#e8e0d5;">${dateStr}</td>
              </tr>
              ${enquiry.message ? `
              <tr>
                <td style="padding:10px 0;color:#9a8f83;vertical-align:top;">Message</td>
                <td style="padding:10px 0;color:#c8bfb5;line-height:1.6;">${enquiry.message}</td>
              </tr>` : ""}
            </table>

            <!-- CTA -->
            <a href="https://bookmysquad.in/portal/admin"
              style="display:inline-block;padding:11px 24px;background:#d4af37;color:#000;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;text-decoration:none;font-weight:700;border-radius:2px;">
              View in Admin Portal
            </a>
          </div>
          <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.2),transparent);"></div>
          <div style="padding:14px 32px;">
            <p style="margin:0;font-size:11px;color:#4a4035;">Book My Squad · bookmysquad.in · This is an automated notification.</p>
          </div>
        </div>
      `,
    });
    logger.info({ to: NOTIFY_EMAIL, vendorName: enquiry.vendorName }, "Vendor enquiry alert sent to admin");

    // ── Receipt to the enquirer ──
    await transporter.sendMail({
      from: `Book My Squad <${FROM_EMAIL}>`,
      to: enquiry.email,
      subject: `Your enquiry about ${enquiry.vendorName} — Book My Squad`,
      html: `
        <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:#080604;color:#e8e0d5;border:1px solid rgba(212,175,55,0.3);border-radius:4px;overflow:hidden;">
          <div style="height:4px;background:linear-gradient(90deg,transparent,#d4af37,transparent);"></div>
          <div style="padding:28px 32px;">
            <div style="margin-bottom:20px;">
              <span style="font-size:11px;letter-spacing:0.3em;color:#d4af3799;text-transform:uppercase;">Book My Squad</span>
            </div>
            <h2 style="margin:0 0 8px;font-size:20px;color:#d4af37;">Enquiry Received ✦</h2>
            <p style="margin:0 0 20px;font-size:14px;color:#aaa;">Hi ${enquiry.name}, we've received your enquiry for <strong style="color:#d4af37;">${enquiry.vendorName}</strong>. Our team will reach out within 24 hours.</p>
            <div style="background:rgba(212,175,55,0.05);border-left:2px solid #d4af37;padding:14px 18px;margin-bottom:24px;">
              <p style="color:#888;font-size:11px;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.1em;">Your event date</p>
              <p style="color:#ddd;font-size:14px;margin:0;">${dateStr}</p>
            </div>
            <p style="color:#666;font-size:12px;border-top:1px solid rgba(255,255,255,0.06);padding-top:16px;margin:0;">
              Questions? Email us at <a href="mailto:bookmysquad@gmail.com" style="color:#d4af37;">bookmysquad@gmail.com</a>
            </p>
          </div>
        </div>
      `,
    });
    logger.info({ to: enquiry.email }, "Vendor enquiry receipt sent to customer");
  } catch (err) {
    logger.error({ err, vendorName: enquiry.vendorName }, "Failed to send vendor enquiry alert");
  }
}
export async function sendOTPEmail(to: string, otp: string) {
  if (!transporter) return;

  try {
    await transporter.sendMail({
      from: `Book My Squad <${FROM_EMAIL}>`,
      to,
      subject: "Verify Your Email - Book My Squad",
      html: `
        <div style="font-family:sans-serif;padding:20px">
          <h2>Email Verification</h2>
          <p>Your verification code is:</p>
          <h1 style="color:#d4af37;">${otp}</h1>
          <p>This OTP expires in 10 minutes.</p>
        </div>
      `,
    });

    logger.info({ to }, "OTP email sent");
  } catch (err) {
    logger.error({ err, to }, "Failed to send OTP email");
  }
}