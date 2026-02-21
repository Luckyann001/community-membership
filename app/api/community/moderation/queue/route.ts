import { NextResponse } from "next/server";
import { getRequestRole } from "@/lib/community/auth";
import { listModerationQueue } from "@/lib/community/store";

export async function GET() {
  const role = await getRequestRole();
  if (role !== "admin") {
    return NextResponse.json({ error: "Only admins can view moderation queue." }, { status: 403 });
  }
  return NextResponse.json({ queue: listModerationQueue() });
}
