import { NextRequest, NextResponse } from "next/server";
import { getRequestRole } from "@/lib/community/auth";
import { addChannel, listChannels } from "@/lib/community/store";

export async function GET() {
  return NextResponse.json({ channels: listChannels() });
}

export async function POST(req: NextRequest) {
  const role = await getRequestRole();
  if (role !== "admin") {
    return NextResponse.json({ error: "Only admins can create channels." }, { status: 403 });
  }

  const body = await req.json();
  if (!body.name || !body.description) {
    return NextResponse.json({ error: "name and description are required." }, { status: 400 });
  }

  const channel = addChannel({
    id: String(body.name).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: String(body.name),
    description: String(body.description),
    requiresMembership: Boolean(body.requiresMembership)
  });

  return NextResponse.json({ channel }, { status: 201 });
}
