# AI Community Membership Kit

Template for a community membership product with channels, posts, comments, subscriptions, and AI moderation.

## Features

- Community channels with member-facing navigation
- Post composer and post feed
- Role-aware UI for `member` and `admin`
- AI moderation endpoint for toxicity/spam flags
- Moderation queue with post status controls
- Weekly AI summary endpoint for trending discussions
- Subscription/payment integration points

## Suggested Structure

- `app/community/page.tsx`
- `components/community/ChannelList.tsx`
- `components/community/PostComposer.tsx`
- `components/community/PostFeed.tsx`
- `components/community/ModerationQueue.tsx`
- `components/community/WeeklySummaryCard.tsx`
- `app/api/community/posts/route.ts`
- `app/api/community/channels/route.ts`
- `app/api/community/comments/route.ts`
- `app/api/community/moderation/queue/route.ts`
- `app/api/ai/moderation/route.ts`
- `app/api/ai/summary/route.ts`

## Required Environment Variables

Copy `.env.example` to `.env.local`.

- `OPENAI_API_KEY`: OpenAI API key used by moderation and weekly summary endpoints
- `OPENAI_MODEL_MODERATION`: Moderation model ID (default: `omni-moderation-latest`)
- `OPENAI_MODEL_SUMMARY`: Summary model ID (default: `gpt-4.1-mini`)
- `NEXT_PUBLIC_APP_URL`: Public app URL (used by integrations and links)
- `PAYMENTS_PROVIDER`: Payment provider key (`stripe`, `paddle`, etc.)
- `PAYMENTS_WEBHOOK_SECRET`: Webhook secret placeholder for subscription lifecycle

## Auth and Role Integration Notes

This kit includes role-based behavior via request headers/query fallbacks to keep it runnable as a template. Replace integration points in `lib/community/auth.ts` with your auth provider:

- NextAuth
- Clerk
- Supabase Auth

Use server session data to map users to roles: `member` or `admin`.

## Payment/Subscription Integration Points

Subscription hooks are intentionally separated in `lib/community/subscriptions.ts`:

- `createCheckoutSession`
- `syncSubscriptionStatus`
- `hasActiveMembership`

Wire these into Stripe/Paddle and your webhook route.

## Running

1. Install dependencies:
   - `npm install`
2. Start:
   - `npm run dev`
3. Open:
   - `/community`

## Deliverables Included

- Member and admin views
- Content posting and channel structure
- AI moderation labels and queue
- Weekly AI summary of trending discussions
