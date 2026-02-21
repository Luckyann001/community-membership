import { NextResponse } from "next/server";
import { getRequestRole } from "@/lib/community/auth";
import { summarizeTrendingDiscussions } from "@/lib/community/moderation";
import { listPosts } from "@/lib/community/store";

export async function GET() {
  const role = await getRequestRole();
  if (role !== "admin") {
    return NextResponse.json(
      { error: "Only admins can generate weekly summaries." },
      { status: 403 }
    );
  }

  const posts = listPosts();
  const summary = await summarizeTrendingDiscussions(posts);
  return NextResponse.json({
    summary,
    generatedAt: new Date().toISOString()
  });
}
