"use client";

import { FormEvent, useState } from "react";
import { Role } from "@/lib/community/types";

type PostComposerProps = {
  channelId: string | null;
  role: Role;
  onPostCreated: () => Promise<void>;
};

export function PostComposer({ channelId, role, onPostCreated }: PostComposerProps) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastModeration, setLastModeration] = useState<string>("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!channelId || !content.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/community/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-community-role": role
        },
        body: JSON.stringify({
          channelId,
          content
        })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Failed to create post.");

      if (payload.moderation?.flagged) {
        setLastModeration(`Flagged: ${payload.moderation.labels.join(", ") || "reviewed"}`);
      } else {
        setLastModeration("Published.");
      }

      setContent("");
      await onPostCreated();
    } catch (error) {
      setLastModeration(error instanceof Error ? error.message : "Failed to submit.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="card stack">
      <div className="split">
        <h3>Post Composer</h3>
        <span className="badge">Role: {role}</span>
      </div>
      <form className="stack" onSubmit={onSubmit}>
        <textarea
          placeholder={
            channelId
              ? "Share an update, question, or insight..."
              : "Select a channel to start posting."
          }
          value={content}
          onChange={(event) => setContent(event.target.value)}
          disabled={!channelId || isSubmitting}
        />
        <div className="split">
          <small className="muted">{lastModeration}</small>
          <button className="button primary" disabled={!channelId || isSubmitting}>
            {isSubmitting ? "Posting..." : "Publish Post"}
          </button>
        </div>
      </form>
    </section>
  );
}
