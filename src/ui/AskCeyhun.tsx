import { useRef, useState, type FormEvent } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What do you do at Planned?",
  "Best thing you've built?",
  "What are you into outside work?",
  "Are you open to new roles?",
];

const GREETING: Message = {
  role: "assistant",
  content: "Hey! I'm Ceyhun's AI twin. Ask me about my work, my side projects, or life in Montréal.",
};

/** Chat with an AI twin that only knows what's on this site. */
export function AskCeyhun() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const list = useRef<HTMLDivElement>(null);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    const history: Message[] = [...messages, { role: "user", content: q }];
    setMessages(history);
    setDraft("");
    setBusy(true);
    let reply: string;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // the greeting is ours, not the model's
        body: JSON.stringify({ messages: history.slice(1) }),
      });
      reply = (await res.text()) || "Hmm, I lost my train of thought. Try again?";
    } catch {
      reply = "I can't reach my twin right now. The phone in my room still works!";
    }
    setMessages([...history, { role: "assistant", content: reply }]);
    setBusy(false);
    requestAnimationFrame(() => list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(draft);
  };

  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.content));

  return (
    <div className="flex min-h-[460px] flex-col gap-3 rounded-[22px] bg-[#f6ead8] p-5 sm:p-6">
      <div className="flex items-baseline gap-3">
        <h3 className="text-2xl font-black tracking-tight">Ask Ceyhun</h3>
        <span className="font-hand text-xl text-[#5f8f5a]">my AI twin</span>
      </div>
      <p className="text-[13.5px] leading-normal text-ink-faint">
        It only knows what's on this site and can be wrong. For anything important, call the phone in my room.
      </p>

      <div ref={list} className="flex max-h-[340px] flex-1 flex-col gap-2.5 overflow-y-auto py-2" aria-live="polite">
        {messages.map((m, i) => (
          <p
            key={i}
            className={`max-w-[85%] rounded-[20px] px-4 py-2.5 text-[15px] leading-normal ${
              m.role === "user" ? "self-end bg-ink text-paper" : "self-start bg-paper text-ink"
            }`}
          >
            {m.content}
          </p>
        ))}
        {busy && <p className="self-start rounded-[20px] bg-paper px-4 py-2.5 text-ink-faint">…</p>}
      </div>

      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.filter((s) => !asked.has(s)).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => void ask(s)}
            disabled={busy}
            className="min-h-9 cursor-pointer rounded-full border border-ink/20 bg-paper px-3.5 text-[13.5px] font-bold disabled:opacity-50"
          >
            {s}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex gap-2.5">
        <label htmlFor="ask-ceyhun" className="sr-only">
          Ask a question
        </label>
        <input
          id="ask-ceyhun"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={400}
          placeholder="Ask about my work or projects…"
          className="min-h-12 min-w-0 flex-1 rounded-full border border-ink/20 bg-paper px-[18px] text-[15px] font-semibold text-ink outline-none placeholder:text-ink-faint focus:border-rust"
        />
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          className="min-h-12 cursor-pointer rounded-full bg-ink px-5 font-extrabold text-paper disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
