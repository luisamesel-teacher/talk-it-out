// Talk It Out · speak-feedback (Supabase Edge Function)
// The page sends what the student said (text from the browser's speech recognition).
// The API key stays here, on the server (secret ANTHROPIC_API_KEY). Audio is never sent or stored.
import { createClient } from "jsr:@supabase/supabase-js@2";

const ALLOWED = [
  "https://talk-it-out.pages.dev",
  "https://talkitout.com.br",
  "https://www.talkitout.com.br",
  "https://luisamesel-teacher.github.io",
];

function cors(origin: string | null) {
  const o = origin && (ALLOWED.includes(origin) || origin.endsWith(".talk-it-out.pages.dev")) ? origin : ALLOWED[0];
  return {
    "Access-Control-Allow-Origin": o,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function json(body: unknown, status: number, h: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers: { ...h, "Content-Type": "application/json" } });
}

const SYSTEM = `You are the speaking coach of Talk It Out, an online English course for Brazilian adults created by the teacher Luisa Mesel.
You receive a transcript of what a student said out loud (from automatic speech recognition: ignore punctuation, capital letters and words that look like recognition mistakes).
Your feedback style:
- Warm, specific and short. Strengths come first.
- Correct only CLEAR errors that matter for communication or are classic Brazilian mistakes (e.g. "I have 30 years", "people is", missing subject "is good", "make a question"). Never more than 2 corrections.
- Every correction shows the student's words, the better version and a one-line reason with a complete example.
- Never invent things the student did not say.
Estimate the CEFR level shown by THIS answer only (A1, A2, B1, B2 or C1), considering range, accuracy, fluency (length, linking words) and task completion.
Answer ONLY with JSON, no other text:
{"cefr":"B1","strengths":["short point","short point"],"fix":[{"said":"...","better":"...","why":"..."}],"tip":"one short next step"}`;

Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin"));
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  if (req.method !== "POST") return json({ error: "method" }, 405, h);
  try {
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || Deno.env.get("SUPABASE_ANON_KEY") || "";
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, key);
    const { data } = await sb.auth.getUser(token);
    if (!data || !data.user) return json({ error: "login" }, 401, h);

    const b = await req.json().catch(() => ({}));
    const said = String(b.transcript || "").slice(0, 1500).trim();
    const task = String(b.task || "").slice(0, 300);
    const level = String(b.level || "").slice(0, 4);
    const mode = b.mode === "placement" ? "placement test" : "lesson practice";
    if (said.split(/\s+/).filter(Boolean).length < 3) return json({ tooShort: true }, 200, h);

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": Deno.env.get("ANTHROPIC_API_KEY")!,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-haiku-5-5",
        max_tokens: 1500,
        thinking: { type: "disabled" },
        system: SYSTEM,
        messages: [{ role: "user", content: `Mode: ${mode}\nTask: ${task}\nLevel of the lesson: ${level || "unknown"}\nStudent said: """${said}"""` }],
      }),
    });
    if (!r.ok) return json({ error: "ai", status: r.status, raw: (await r.text()).slice(0, 300) }, 502, h);
    const out = await r.json();
    const text = (out.content || []).map((c: { text?: string }) => c.text || "").join("");
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return json({ error: "format", raw: JSON.stringify(out).slice(0, 400) }, 502, h);
    let fb;
    try { fb = JSON.parse(m[0]); } catch (_p) { return json({ error: "parse", raw: text.slice(0, 600) }, 502, h); }
    return json({ cefr: fb.cefr, strengths: (fb.strengths || []).slice(0, 2), fix: (fb.fix || []).slice(0, 2), tip: fb.tip || "" }, 200, h);
  } catch (e) {
    return json({ error: "server", msg: String(e).slice(0, 300) }, 500, h);
  }
});
