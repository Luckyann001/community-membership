"use client";

import { useEffect, useMemo, useState } from "react";
import { Channel, Post, PostStatus, Role } from "@/lib/community/types";
import { ChannelList } from "@/components/community/ChannelList";
import { ModerationQueue } from "@/components/community/ModerationQueue";
import { PostComposer } from "@/components/community/PostComposer";
import { PostFeed } from "@/components/community/PostFeed";
import { WeeklySummaryCard } from "@/components/community/WeeklySummaryCard";

export function CommunityShell() {
  const [role, setRole] = useState<Role>("member");
  const [channels, setChannels] = useState<Channel[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [queue, setQueue] = useState<Post[]>([]);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);

  const visiblePosts = useMemo(
    () =>
      posts.filter((post) => {
        if (role === "admin") return true;
        return post.status === "published" || post.status === "approved";
      }),
    [posts, role]
  );

  async function loadChannels() {
    const response = await fetch("/api/community/channels");
    const payload = await response.json();
    setChannels(payload.channels ?? []);
    if (!activeChannelId && payload.channels?.length) {
      setActiveChannelId(payload.channels[0].id);
    }
  }

  async function loadPosts(channelId: string | null) {
    const query = channelId ? `?channelId=${channelId}` : "";
    const response = await fetch(`/api/community/posts${query}`);
    const payload = await response.json();
    setPosts(payload.posts ?? []);
  }

  async function loadQueue() {
    if (role !== "admin") {
      setQueue([]);
      return;
    }

    const response = await fetch("/api/community/moderation/queue", {
      headers: {
        "x-community-role": role
      }
    });
    const payload = await response.json();
    setQueue(response.ok ? (payload.queue ?? []) : []);
  }

  async function setPostStatus(postId: string, status: PostStatus) {
    await fetch("/api/community/posts", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-community-role": role
      },
      body: JSON.stringify({ postId, status })
    });
    await Promise.all([loadPosts(activeChannelId), loadQueue()]);
  }

  useEffect(() => {
    void loadChannels();
  }, []);

  useEffect(() => {
    void loadPosts(activeChannelId);
  }, [activeChannelId]);

  useEffect(() => {
    void loadQueue();
  }, [role, posts.length]);

  return (
    <main className="container stack">
      <header className="header">
        <div>
          <h1>AI Community Membership Kit</h1>
          <p className="muted">
            Channels, posting, moderation queue, and role-based controls.
          </p>
        </div>
        <div style={{ minWidth: 180 }}>
          <label className="muted" htmlFor="role-switch">
            Demo Role
          </label>
          <select
            id="role-switch"
            value={role}
            onChange={(event) => setRole(event.target.value as Role)}
          >
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </header>

      <section className="grid">
        <ChannelList
          channels={channels}
          activeChannelId={activeChannelId}
          role={role}
          onSelect={setActiveChannelId}
        />
        <div className="stack">
          <PostComposer channelId={activeChannelId} role={role} onPostCreated={() => loadPosts(activeChannelId)} />
          <PostFeed posts={visiblePosts} role={role} onStatusChange={setPostStatus} />
        </div>
      </section>

      {role === "admin" ? (
        <section className="grid">
          <ModerationQueue queue={queue} onStatusChange={setPostStatus} />
          <WeeklySummaryCard role={role} />
        </section>
      ) : null}
    </main>
  );
}
