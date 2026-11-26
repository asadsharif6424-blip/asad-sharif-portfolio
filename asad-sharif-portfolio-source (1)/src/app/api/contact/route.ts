import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactBody = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot — real visitors leave this empty
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: ContactBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam protection: honeypot field must be empty.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!subject) {
    return NextResponse.json({ error: "Please enter a subject." }, { status: 400 });
  }
  if (!message || message.length < 10) {
    return NextResponse.json({ error: "Please write a message of at least 10 characters." }, { status: 400 });
  }

  const entry = {
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  };

  // Store the message. On Vercel this file is ephemeral (serverless), so for
  // production use, connect an email service or database — see README.md.
  // The endpoint only reports success AFTER the store succeeds.
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "messages.json");
    let existing: unknown[] = [];
    try {
      existing = JSON.parse(await fs.readFile(file, "utf-8"));
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }
    existing.push(entry);
    await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf-8");
    console.log("Contact message received:", entry);
  } catch (err) {
    console.error("Failed to store contact message:", err);
    return NextResponse.json(
      { error: "Your message could not be saved. Please try again or contact Asad on WhatsApp." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, message: "Message sent. Asad will get back to you soon." });
}
