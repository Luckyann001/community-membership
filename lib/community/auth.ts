import { headers } from "next/headers";
import { Role } from "@/lib/community/types";

export async function getRequestRole(): Promise<Role> {
  const h = await headers();
  const role = h.get("x-community-role");
  if (role === "admin") return "admin";
  return "member";
}

export async function getRequestUserId(): Promise<string> {
  const h = await headers();
  return h.get("x-community-user-id") ?? "member_demo_user";
}
