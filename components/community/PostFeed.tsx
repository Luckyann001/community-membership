"use client";

import { Post, PostStatus, Role } from "@/lib/community/types";

type PostFeedProps = {
  posts: Post[];
  role: Role;
  onStatusChange: (postId: string, status: PostStatus) => Promise<void>;
};

function statusClass(status: PostStatus) {
  if (status === "flagged") return "badge flagged";
  if (status === "published" || status === "approved") return "badge approved";
  return "badge";
}

export function PostFeed({ posts, role, onStatusChange }: PostFeedProps) {
  return (
    <section className="card stack">
      <h3>Post Feed</h3>
      {posts.length === 0 ? <p className="muted">No posts yet in this channel.</p> : null}
      {posts.map((post) => (
        <article key={post.id} className="feed-item stack">
          <header className="feed-header">
            <div>
              <div className="feed-meta">
                {post.authorRole} • {new Date(post.createdAt).toLocaleString()}
              </div>
              <span className={statusClass(post.status)}>{post.status}</span>
            </div>
            {post.moderationFlags.length > 0 ? (
              <div className="badge flagged">{post.moderationFlags.join(", ")}</div>
            ) : null}
          </header>
          <p>{post.content}</p>
          {role === "admin" ? (
            <div className="row">
              <button
                className="button"
                onClick={() => onStatusChange(post.id, "approved")}
                disabled={post.status === "approved"}
              >
                Approve
              </button>
              <button
                className="button warn"
                onClick={() => onStatusChange(post.id, "rejected")}
                disabled={post.status === "rejected"}
              >
                Reject
              </button>
              <button
                className="button"
                onClick={() => onStatusChange(post.id, "published")}
                disabled={post.status === "published"}
              >
                Publish
              </button>
            </div>
          ) : null}
        </article>
      ))}
    </section>
  );
}
