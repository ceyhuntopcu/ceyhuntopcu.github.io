import { createHash } from "node:crypto";
import { generateText } from "ai";
import { twinSystemPrompt } from "./_twin.js";

const MODEL = "anthropic/claude-haiku-5.5";
const MAX_MESSAGE = 400;
const MAX_TURNS = 8;
const PER_MINUTE = 8;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

// Best effort: per-instance memory, so a determined visitor can still get through.
const recent = new Map<string, number[]>();

function tooMany(visitor: string): boolean {
  const cutoff = Date.now() - 60_000;
  const hits = (recent.get(visitor) ?? []).filter((t) => t > cutoff);
  hits.push(Date.now());
  recent.set(visitor, hits);
  return hits.length > PER_MINUTE;
}

function parse(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const messages = (body as { messages: unknown[] }).messages.slice(-MAX_TURNS);
  const clean: ChatMessage[] = [];
  for (const m of messages) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    if (!content.trim() || content.length > MAX_MESSAGE) return null;
    clean.push({ role, content });
  }
  return clean.length && clean[clean.length - 1].role === "user" ? clean : null;
}

const say = (text: string, status: number) =>
  new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

export async function POST(request: Request): Promise<Response> {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const visitor = createHash("sha256").update(ip).digest("hex").slice(0, 16);

  if (tooMany(visitor)) return say("I need a little breather. Try me again in a minute.", 429);

  const messages = parse(await request.json().catch(() => null));
  if (!messages) return say(`Keep questions under ${MAX_MESSAGE} characters, please.`, 400);

  try {
    const { text } = await generateText({
      model: MODEL,
      system: twinSystemPrompt,
      messages,
      maxOutputTokens: 300,
      temperature: 0.6,
      providerOptions: { gateway: { user: visitor, tags: ["feature:ask-ceyhun"] } },
    });
    return say(text, 200);
  } catch (error) {
    console.error("ask-ceyhun failed", error);
    return say("My twin is napping right now. The phone in my room still works!", 503);
  }
}
