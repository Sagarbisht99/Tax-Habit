import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const state = String(body?.state ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const source = String(body?.source ?? "Website");

    if (!name || !email || !phone || !service) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, phone number and service." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    const html = `
      <div style="font-family:Arial,sans-serif;color:#14213d;max-width:600px">
        <h2 style="color:#0b2b5c">New enquiry — Tax Habit Advisory</h2>
        <p><strong>Source:</strong> ${source}</p>
        <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">
          <tr><td style="background:#f4f8fc"><strong>Name</strong></td><td>${name}</td></tr>
          <tr><td style="background:#f4f8fc"><strong>Email</strong></td><td>${email}</td></tr>
          <tr><td style="background:#f4f8fc"><strong>Phone</strong></td><td>${phone}</td></tr>
          <tr><td style="background:#f4f8fc"><strong>State</strong></td><td>${state || "-"}</td></tr>
          <tr><td style="background:#f4f8fc"><strong>Service</strong></td><td>${service}</td></tr>
        </table>
        <p style="margin-top:18px"><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>") || "-"}</p>
        <p style="margin-top:20px;color:#666;font-size:12px">Sent from taxhabit.in — Small Habit, Big Impact.</p>
      </div>
    `;

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.log("[contact-form] SMTP not configured. Enquiry received:", { name, email, phone, service, source });
      return NextResponse.json({ ok: true, demo: true });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT || 587) === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    const recipients = (process.env.TO_EMAILS || process.env.CONTACT_EMAIL || smtpUser)
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    const cc = (process.env.CC_EMAIL || "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);

    await transporter.sendMail({
      from: `"Tax Habit Advisory" <${smtpUser}>`,
      to: recipients,
      cc: cc.length > 0 ? cc : undefined,
      replyTo: email,
      subject: `New enquiry: ${service} — ${name}`,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact-form] failed:", error);
    return NextResponse.json({ ok: false, error: "Could not send your message. Please try again." }, { status: 500 });
  }
}
