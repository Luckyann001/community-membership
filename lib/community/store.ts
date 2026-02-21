import { Channel, Comment, Post, PostStatus, Role } from "@/lib/community/types";

const channels: Channel[] = [
  {
    id: "general",
    name: "General",
    description: "Announcements and welcome threads",
    requiresMembership: false
  },
  {
    id: "builders",
    name: "Builders",
    description: "Product and engineering deep dives",
    requiresMembership: true
  },
  {
    id: "growth",
    name: "Growth",
    description: "Marketing, pricing, and conversion tactics",
    requiresMembership: true
  }
];

const posts: Post[] = [
  {
    id: "post_1",
    channelId: "general",
    authorId: "seed_admin",
    authorRole: "admin",
    content: "Welcome to the community. Please keep conversations constructive.",
    status: "published",
    moderationFlags: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  },
  {
    id: "post_2",
    channelId: "builders",
    authorId: "seed_member",
    authorRole: "member",
    content: "What is your preferred launch checklist for new features?",
    status: "published",
    moderationFlags: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString()
  }
];

const comments: Comment[] = [
  {
    id: "comment_1",
    postId: "post_2",
    authorId: "seed_admin",
    authorRole: "admin",
    content: "I use a staged rollout + error budget gate.",
    createdAt: new Date(Date.now() - 1000 * 60 * 70).toISOString()
  }
];

export function listChannels() {
  return channels;
}

export function addChannel(channel: Channel) {
  channels.push(channel);
  return channel;
}

export function listPosts(channelId?: string) {
  const filtered = channelId ? posts.filter((p) => p.channelId === channelId) : posts;
  return filtered.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function addPost(input: {
  channelId: string;
  content: string;
  authorId: string;
  authorRole: Role;
  status: PostStatus;
  moderationFlags?: string[];
}) {
  const post: Post = {
    id: `post_${Date.now()}`,
    channelId: input.channelId,
    authorId: input.authorId,
    authorRole: input.authorRole,
    content: input.content,
    status: input.status,
    moderationFlags: input.moderationFlags ?? [],
    createdAt: new Date().toISOString()
  };
  posts.push(post);
  return post;
}

export function updatePostStatus(postId: string, status: PostStatus) {
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.status = status;
  return post;
}

export function listModerationQueue() {
  return posts.filter(
    (post) => post.status === "pending_moderation" || post.status === "flagged"
  );
}

export function listComments(postId?: string) {
  const filtered = postId ? comments.filter((c) => c.postId === postId) : comments;
  return filtered.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function addComment(input: {
  postId: string;
  authorId: string;
  authorRole: Role;
  content: string;
}) {
  const comment: Comment = {
    id: `comment_${Date.now()}`,
    postId: input.postId,
    authorId: input.authorId,
    authorRole: input.authorRole,
    content: input.content,
    createdAt: new Date().toISOString()
  };
  comments.push(comment);
  return comment;
}
