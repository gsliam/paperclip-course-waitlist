import { NextRequest, NextResponse } from "next/server";

// Simple in-memory store for local dev.
// In production, swap this for a real DB or email provider (ConvertKit, Mailchimp, etc.)
const subscribers = new Set<string>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = (body.email || "").trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    if (subscribers.has(email)) {
      // Idempotent — treat already-subscribed as success
      return NextResponse.json({ ok: true, message: "Already subscribed." });
    }

    // --- Email provider integration ---
    // ConvertKit example (set CONVERTKIT_API_KEY + CONVERTKIT_FORM_ID in .env.local):
    //
    // if (process.env.CONVERTKIT_API_KEY && process.env.CONVERTKIT_FORM_ID) {
    //   await fetch(
    //     `https://api.convertkit.com/v3/forms/${process.env.CONVERTKIT_FORM_ID}/subscribe`,
    //     {
    //       method: "POST",
    //       headers: { "Content-Type": "application/json" },
    //       body: JSON.stringify({
    //         api_key: process.env.CONVERTKIT_API_KEY,
    //         email,
    //       }),
    //     }
    //   );
    // }
    //
    // Mailchimp example (set MAILCHIMP_API_KEY + MAILCHIMP_LIST_ID + MAILCHIMP_SERVER in .env.local):
    //
    // if (process.env.MAILCHIMP_API_KEY && process.env.MAILCHIMP_LIST_ID) {
    //   const server = process.env.MAILCHIMP_SERVER || "us1";
    //   await fetch(
    //     `https://${server}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_LIST_ID}/members`,
    //     {
    //       method: "POST",
    //       headers: {
    //         Authorization: `Bearer ${process.env.MAILCHIMP_API_KEY}`,
    //         "Content-Type": "application/json",
    //       },
    //       body: JSON.stringify({ email_address: email, status: "subscribed" }),
    //     }
    //   );
    // }

    subscribers.add(email);
    console.log(`[waitlist] new subscriber: ${email} (total: ${subscribers.size})`);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
