import { NextResponse } from "next/server";
import { profile, resumeText } from "@/lib/portfolio";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const text = resumeText();
  return new NextResponse(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.name.replace(/\s+/g, "-")}-Resume.txt"`,
    },
  });
}
