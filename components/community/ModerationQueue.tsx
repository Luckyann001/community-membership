"use client";

import { Post, PostStatus } from "@/lib/community/types";

type ModerationQueueProps = {
  queue: Post[];
  onStatusChange: (postId: string, status: PostStatus) => Promise<void>;
};

export function ModerationQueue({ queue, onStatusChange }: ModerationQueueProps) {
  return (
    <section className="card stack">
      <h3>Moderation Queue</h3>
      {queue.length === 0 ? <p className="muted">No flagged posts.</p> : null}
      {queue.map((item) => (
        <article key={item.id} className="feed-item stack">
          <div className="split">
            <span className="badge flagged">{item.status}</span>
            <span className="feed-meta">{new Date(item.createdAt).toLocaleString()}</span>
          </div>
          <p>{item.content}</p>
          <div className="feed-meta">Flags: {item.moderationFlags.join(", ") || "manual review"}</div>
          <div className="row">
            <button className="button primary" onClick={() => onStatusChange(item.id, "approved")}>
              Approve
            </button>
            <button className="button warn" onClick={() => onStatusChange(item.id, "rejected")}>
              Reject
            </button>
            <button className="button" onClick={() => onStatusChange(item.id, "published")}>
              Publish
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
