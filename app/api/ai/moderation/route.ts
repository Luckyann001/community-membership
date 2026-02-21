import { NextRequest, NextResponse } from "next/server";
import { moderateContent } from "@/lib/community/moderation";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const text = body.text ? String(body.text) : "";

  if (!text) {
    return NextResponse.json({ error: "text is required." }, { status: 400 });
  }

  const moderation = await moderateContent(text);
  return NextResponse.json(moderation);
}
