import { NextRequest, NextResponse } from "next/server";
import { getRequestRole, getRequestUserId } from "@/lib/community/auth";
import { moderateContent } from "@/lib/community/moderation";
import { addPost, listPosts, updatePostStatus } from "@/lib/community/store";
import { PostStatus } from "@/lib/community/types";

export async function GET(req: NextRequest) {
  const channelId = req.nextUrl.searchParams.get("channelId") ?? undefined;
  const posts = listPosts(channelId);
  return NextResponse.json({ posts });
}

export async function POST(req: NextRequest) {
  const role = await getRequestRole();
  const userId = await getRequestUserId();
  const body = await req.json();

  if (!body.channelId || !body.content) {
    return NextResponse.json({ error: "channelId and content are required." }, { status: 400 });
  }

  const moderation = await moderateContent(String(body.content));
  const status: PostStatus = moderation.flagged ? "flagged" : "published";

  const post = addPost({
    channelId: String(body.channelId),
    content: String(body.content),
    authorId: userId,
    authorRole: role,
    status,
    moderationFlags: moderation.labels
  });

  return NextResponse.json(
    {
      post,
      moderation
    },
    { status: 201 }
  );
}

export async function PATCH(req: NextRequest) {
  const role = await getRequestRole();
  if (role !== "admin") {
    return NextResponse.json({ error: "Only admins can update post status." }, { status: 403 });
  }

  const body = await req.json();
  if (!body.postId || !body.status) {
    return NextResponse.json({ error: "postId and status are required." }, { status: 400 });
  }

  const updated = updatePostStatus(String(body.postId), body.status as PostStatus);
  if (!updated) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  return NextResponse.json({ post: updated });
}
