import OpenAI from "openai";
import { ModerationResult, Post } from "@/lib/community/types";

function heuristicModeration(text: string): ModerationResult {
  const lower = text.toLowerCase();
  const labels: string[] = [];

  if (/(buy now|free money|guaranteed returns|click this link)/i.test(lower)) {
    labels.push("spam");
  }
  if (/(idiot|hate you|kill yourself)/i.test(lower)) {
    labels.push("toxicity");
  }

  return {
    flagged: labels.length > 0,
    labels,
    score: labels.length > 0 ? 0.82 : 0.05
  };
}

export async function moderateContent(text: string): Promise<ModerationResult> {
  if (!process.env.OPENAI_API_KEY) {
    return heuristicModeration(text);
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const model = process.env.OPENAI_MODEL_MODERATION ?? "omni-moderation-latest";

  try {
    const moderation = await client.moderations.create({
      model,
      input: text
    });

    const result = moderation.results[0];
    const labels = Object.entries(result.categories)
      .filter(([, flagged]) => flagged)
      .map(([label]) => label);
    const maxScore = Math.max(0, ...Object.values(result.category_scores));

    return {
      flagged: result.flagged,
      labels: labels.length ? labels : [],
      score: Number(maxScore.toFixed(3))
    };
  } catch {
    return heuristicModeration(text);
  }
}

export async function summarizeTrendingDiscussions(posts: Post[]): Promise<string> {
  if (posts.length === 0) return "No posts available this week.";

  if (!process.env.OPENAI_API_KEY) {
    return `Top activity includes ${posts
      .slice(0, 3)
      .map((post) => post.content.slice(0, 60))
      .join("; ")}.`;
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const model = process.env.OPENAI_MODEL_SUMMARY ?? "gpt-4.1-mini";
  const corpus = posts.map((p) => `- [${p.channelId}] ${p.content}`).join("\n");

  try {
    const response = await client.responses.create({
      model,
      input: [
        {
          role: "system",
          content:
            "You summarize weekly community discussion trends in concise product language."
        },
        {
          role: "user",
          content: `Summarize the top trends and notable questions from this week:\n${corpus}`
        }
      ]
    });

    return response.output_text || "Weekly summary unavailable.";
  } catch {
    return "Weekly summary unavailable due to model error.";
  }
}
