import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.post("/enquiry", async (req, res): Promise<void> => {
  const { name, phone, email, service, destination, travelDate, travelers, message } = req.body;

  if (!name || !phone || !email || !service) {
    res.status(400).json({ error: "Missing required fields." });
    return;
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailPass) {
    req.log.warn("Email credentials not configured — enquiry not sent.");
    res.status(503).json({ error: "Email service not configured." });
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailPass },
  });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #1f3b72; padding: 24px 32px;">
        <h1 style="color: #ffffff; margin: 0; font-size: 22px;">New Travel Enquiry</h1>
        <p style="color: #18a8d8; margin: 4px 0 0; font-size: 14px;">Received via Epic Travel Agent PLC website</p>
      </div>
      <div style="padding: 32px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px; width: 140px;">Full Name</td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #1f3b72;">${name}</td></tr>
          <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Phone</td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #1f3b72;">${phone}</td></tr>
          <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Email</td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #1f3b72;">${email}</td></tr>
          <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Service</td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #1f3b72;">${service}</td></tr>
          <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Destination</td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #333;">${destination || "—"}</td></tr>
          <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Travel Date</td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #333;">${travelDate || "—"}</td></tr>
          <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Travelers</td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #333;">${travelers || "1"}</td></tr>
          <tr><td style="padding: 10px 0; color: #888; font-size: 13px; vertical-align: top;">Notes</td><td style="padding: 10px 0; color: #333;">${message || "—"}</td></tr>
        </table>
      </div>
      <div style="background: #f8f9fa; padding: 16px 32px; font-size: 12px; color: #888; text-align: center;">
        Epic Travel Agent PLC • TIGIS BLDG 301 Bole Road, Addis Ababa, Ethiopia
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Epic Travel Website" <${gmailUser}>`,
    to: "epictravelagentplc@gmail.com, info@epictagent.com",
    replyTo: email,
    subject: `New Enquiry: ${service} — ${name}`,
    html,
  });

  req.log.info({ name, service }, "Enquiry email sent");
  res.status(200).json({ ok: true });
});

export default router;
