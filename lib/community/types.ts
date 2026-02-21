export type Role = "member" | "admin";

export type PostStatus =
  | "published"
  | "pending_moderation"
  | "flagged"
  | "approved"
  | "rejected";

export type Channel = {
  id: string;
  name: string;
  description: string;
  requiresMembership: boolean;
};

export type Post = {
  id: string;
  channelId: string;
  authorId: string;
  authorRole: Role;
  content: string;
  status: PostStatus;
  moderationFlags: string[];
  createdAt: string;
};

export type Comment = {
  id: string;
  postId: string;
  authorId: string;
  authorRole: Role;
  content: string;
  createdAt: string;
};

export type ModerationResult = {
  flagged: boolean;
  labels: string[];
  score: number;
};
