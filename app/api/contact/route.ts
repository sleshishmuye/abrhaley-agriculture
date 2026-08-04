import nodemailer from "nodemailer"
import { NextResponse } from "next/server"

/**
 * Contact form submission payload.
 * All fields are validated on the server regardless of client-side checks.
 */
interface ContactFormData {
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
  company?: string
}

/**
 * Lightweight email format check.
 * Matches the common `local-part@domain.tld` pattern.
 */
const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

/**
 * POST handler for the contact form.
 *
 * Flow:
 *   1. Parse and validate the JSON body.
 *   2. Create a Nodemailer transporter configured for Gmail SMTP.
 *   3. Send a professionally formatted HTML email to EMAIL_TO
 *      with the sender's email set as Reply-To.
 *   4. Return a success or error JSON response.
 *
 * Environment variables (server-side only — never exposed to the browser):
 *   - EMAIL_USER: Gmail address used as the SMTP account / "from" address.
 *   - EMAIL_PASS: Gmail App Password (not the regular account password).
 *   - EMAIL_TO:   Destination address that receives submitted inquiries.
 */
export async function POST(request: Request) {
  try {
    // ── 1. Parse & validate the request body ──────────────────────────
    const body = (await request.json()) as Partial<ContactFormData>

    const { name, email, phone, subject, message, company } = body

    console.log("[contact] Received submission:", {
      name: name?.trim(),
      email: email?.trim(),
      company: company?.trim(),
      hasPhone: !!phone?.trim(),
      hasSubject: !!subject?.trim(),
      messageLength: message?.trim().length,
    })

    // Required field checks
    const requiredFields = [
      { key: "name", value: name },
      { key: "email", value: email },
      { key: "message", value: message },
    ]

    for (const { key, value } of requiredFields) {
      if (!value || value.trim().length === 0) {
        return NextResponse.json(
          { error: `${key.charAt(0).toUpperCase()}${key.slice(1)} is required.` },
          { status: 400 }
        )
      }
    }

    // Email format validation
    if (!email || !isValidEmail(email.trim())) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 })
    }

    // ── 2. Verify environment configuration ───────────────────────────
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
      console.error("Missing EMAIL_USER, EMAIL_PASS, or EMAIL_TO environment variable.")
      return NextResponse.json(
        { error: "Server email configuration is missing." },
        { status: 500 }
      )
    }

    // ── 3. Create a Gmail SMTP transporter ────────────────────────────
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // ── 4. Build a professionally formatted HTML email ────────────────
    const emailSubject = subject?.trim() || "Contact Form Submission"

    const html = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${emailSubject}</title>
    <style>
      body { margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f3f4f6; color: #1f2937; }
      .wrapper { max-width: 640px; margin: 0 auto; padding: 32px 24px; }
      .card { background: #ffffff; border-radius: 12px; padding: 32px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
      .header { border-bottom: 2px solid #059669; padding-bottom: 16px; margin-bottom: 24px; }
      .header h1 { margin: 0; font-size: 24px; color: #065f46; }
      .field { margin-bottom: 16px; }
      .field label { display: block; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6b7280; margin-bottom: 4px; }
      .field value { font-size: 15px; color: #1f2937; line-height: 1.5; }
      .message-box { margin-top: 8px; padding: 16px; background: #f9fafb; border-radius: 8px; border: 1px solid #e5e7eb; font-size: 15px; line-height: 1.6; color: #1f2937; white-space: pre-wrap; }
      .footer { margin-top: 24px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; text-align: center; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="card">
        <div class="header">
          <h1>New Contact Form Submission</h1>
        </div>

        <div class="field">
          <label>From</label>
          <div class="value">${name?.trim()} &lt;${email?.trim()}&gt;</div>
        </div>

        ${company?.trim() ? `<div class="field"><label>Company / Organization</label><div class="value">${company.trim()}</div></div>` : ""}

        ${phone?.trim() ? `<div class="field"><label>Phone</label><div class="value">${phone.trim()}</div></div>` : ""}

        <div class="field">
          <label>Subject</label>
          <div class="value">${emailSubject}</div>
        </div>

        <div class="field">
          <label>Message</label>
          <div class="message-box">${message?.trim().replace(/\n/g, "<br/>")}</div>
        </div>

        <div class="footer">
          This message was sent via the Abrhaley Yideg website contact form.
        </div>
      </div>
    </div>
  </body>
</html>
`

    // ── 5. Send the email ─────────────────────────────────────────────
    // Gmail requires the "from" address to be the authenticated account
    // (or a verified alias). The sender's name is preserved as a display
    // name, and replyTo ensures replies go to the visitor, not the Gmail
    // account.
    const info = await transporter.sendMail({
      from: `"${name?.trim()}" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: emailSubject,
      html,
      replyTo: email.trim(),
    })

    console.log("[contact] Email sent successfully:", {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    })

    // ── 6. Return success response ────────────────────────────────────
    return NextResponse.json({
      success: true,
      message: "Message sent successfully.",
    })
  } catch (error) {
    console.error("[contact] Error sending email:", error)
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    )
  }
}
