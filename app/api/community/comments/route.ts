import { NextRequest, NextResponse } from "next/server";
import { getRequestRole, getRequestUserId } from "@/lib/community/auth";
import { addComment, listComments } from "@/lib/community/store";

export async function GET(req: NextRequest) {
  const postId = req.nextUrl.searchParams.get("postId") ?? undefined;
  return NextResponse.json({ comments: listComments(postId) });
}

export async function POST(req: NextRequest) {
  const role = await getRequestRole();
  const userId = await getRequestUserId();
  const body = await req.json();

  if (!body.postId || !body.content) {
    return NextResponse.json({ error: "postId and content are required." }, { status: 400 });
  }

  const comment = addComment({
    postId: String(body.postId),
    content: String(body.content),
    authorId: userId,
    authorRole: role
  });

  return NextResponse.json({ comment }, { status: 201 });
}
