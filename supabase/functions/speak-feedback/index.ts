// Talk It Out · AI functions (Supabase Edge Function "speak-feedback")
// kind = "speak" (20 s speaking check) · "essay" (Writing Studio correction) · "chat" (conversation turn)
// The API key stays here, on the server (secret ANTHROPIC_API_KEY). Audio is never sent or stored.
// Daily limits per student (beta), counted in public.ai_usage via public.ai_use(); the teacher has no limit.
import { createClient } from "jsr:@supabase/supabase-js@2";

const LIMITS: Record<string, number> = { speak: 3, essay: 1, chat: 10, tts: 40 };
// Lume's voice (Google Chirp 3 HD, secret GOOGLE_TTS_KEY). Students always get LUME_VOICE; the teacher can try any Chirp voice.
const LUME_VOICE = "en-US-Chirp3-HD-Aoede";
async function tts(text: string, voice: string) {
  const lang = voice.split("-").slice(0, 2).join("-");
  const r = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize?key=" + Deno.env.get("GOOGLE_TTS_KEY"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ input: { text }, voice: { languageCode: lang, name: voice }, audioConfig: { audioEncoding: "MP3" } }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error("tts " + r.status + " " + JSON.stringify(j).slice(0, 200));
  return j.audioContent as string;
}
const MODEL = "claude-haiku-5-5";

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

const nz = (x: unknown) => String(x || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const STYLE = `You work for Talk It Out, an online English course for Brazilian adults created by the teacher Luisa Mesel.
Feedback style: warm, specific and short; strengths first; correct only CLEAR errors (wrong in context, or classic Brazilian mistakes such as "I have 30 years", "people is", missing subject "is good", "make a question", "since 3 years"). Never correct choices that are acceptable in the context. Every correction shows the student's words, a better version and a one-line reason with a complete example. Never invent things the student did not write or say.
Keep the reason SIMPLE. When the mistake comes from Portuguese, explain it by comparing the two languages in one short line, e.g. double negatives: "In Portuguese we say não quero nada (two negatives). In English, use only ONE negative: I don't want anything or I want nothing."`;

const SPEAK = `${STYLE}
You receive a transcript of what a student said out loud (automatic speech recognition: ignore punctuation, capital letters and words that look like recognition mistakes). STEP 1 (silent): speech recognition often writes sound-alike words. Before judging, mentally repair every phrase that makes no sense in the context but SOUNDS like a phrase that does (e.g. "how shorts" = "house chores", "for get" = "forget", "an ice" = "a nice"). Judge only the repaired text: a sound-alike is a recognition error, NEVER the student's mistake, and never appears in "fix". Write this repaired text in "heard". STEP 2: correct only real grammar or vocabulary errors, and copy "said" word for word FROM "heard". Never write a fix whose "better" is the same as "said".
Estimate the CEFR level shown by THIS answer only (A1, A2, B1, B2 or C1): range, accuracy, fluency (length, linking words), task completion.
The transcript has NO punctuation: never judge punctuation or capital letters.
Judge the level mainly by RANGE and what the student attempts (opinions with reasons, linking, conditionals, idioms, used to + -ing…), not by one small slip. The student may invent facts; never comment on content or truth.
Also score the answer like a Cambridge speaking examiner: control of simple forms and attempts at complex forms count more than small slips; errors in basic structures count more than slips; a single error costs little, the same error repeated costs more.
"score": {"simple": 0-5 = control of simple forms (verb tense, subject-verb agreement, question form, word order); "complex": 0-4 = attempts at complex forms (although/despite, conditionals, relative clauses, passives, past modals, verb patterns, used to…), counting attempts even with a small error inside; "slips": 1 if there are at most 2 small slips (articles, prepositions, some/any, plurals), else 0; "total": the sum, 0-10}.
"basic": the errors in basic structures, each {"said":"...","type":"tense|agreement|question form|word order|other","n":times it happened}. "slips": short list of the small slips. "complex": short labels of the complex forms the student used, with their words (e.g. "third conditional: if I had known"). "rep": true if the same basic error happens 2 or more times, else false.
"cefr" must agree with this picture of the answer.
In placement mode, also write "check": ONE short multiple-choice question that tests the grammar or word order behind your most serious BASIC error (a repeated one first; a slip only if there is no basic error), in a NEW sentence (not the student's), with "___" for the gap and 3 options of similar length; exactly one correct; the correct option first. If there is no clear grammar error, "check" is null.
Answer ONLY with JSON:
{"heard":"the transcript with recognition errors repaired","cefr":"B1","score":{"simple":4,"complex":2,"slips":1,"total":7},"basic":[{"said":"yesterday I go","type":"tense","n":1}],"slips":["some dinner"],"complex":["relative clause: the place where I…"],"rep":false,"strengths":["short point","short point"],"fix":[{"said":"...","better":"...","why":"..."}],"tip":"one short next step","check":{"q":"She ___ here since 2020.","o":["has lived","lives","is living"]}}
At most 2 strengths and 2 fixes.`;

const ESSAY = `${STYLE}
You are an experienced Cambridge examiner. You receive a Part 1 essay (B2 First or C1 Advanced) and its task.
Assess it with the four official criteria (Content, Communicative Achievement, Organisation, Language), each 0–5, using the public Cambridge assessment scales for that exam.
Then give: up to 2 strengths, up to 5 clear corrections, and up to 3 "upgrade" hints: point to a simple or repeated word (good, big, thing, very, important…) and ask the student to find a more precise word themselves — do NOT give the synonym.
Answer ONLY with JSON:
{"scores":{"content":4,"communicative":3,"organisation":4,"language":3},"strengths":["..."],"fix":[{"said":"...","better":"...","why":"..."}],"upgrade":[{"word":"good","hint":"Find a more precise adjective for a benefit (it starts with 'b')."}],"next":"one short next step"}`;

const CHAT = `${STYLE}
You are the friendly AI conversation partner of Talk It Out. You role-play the situation given below so the student can practise speaking.
Rules: stay in the situation; keep YOUR replies short (1–3 sentences, max 40 words) and at the student's level; always end with a question or a prompt that keeps the conversation going; be natural, never robotic; family friendly.
If the student's LAST message (the line after "Student:" at the end) has a clear error, add ONE gentle correction about THAT message only, quoting its exact words in "said"; never correct earlier messages; otherwise "fix" is null. In "why", put the key words in **bold** (e.g. I **don't want** anything or I **want** nothing).
Answer ONLY with JSON:
{"reply":"your next line in the conversation","fix":{"said":"...","better":"...","why":"..."}}`;

async function ask(system: string, content: string, maxTokens: number) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": Deno.env.get("ANTHROPIC_API_KEY")!,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, thinking: { type: "disabled" }, system, messages: [{ role: "user", content }] }),
  });
  if (!r.ok) throw new Error("ai " + r.status + " " + (await r.text()).slice(0, 200));
  const out = await r.json();
  const text = (out.content || []).map((c: { text?: string }) => c.text || "").join("");
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) throw new Error("format " + text.slice(0, 200));
  return JSON.parse(m[0]);
}

Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin"));
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  if (req.method !== "POST") return json({ error: "method" }, 405, h);
  try {
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const url = Deno.env.get("SUPABASE_URL")!;
    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data } = await admin.auth.getUser(token);
    const user = data && data.user;
    if (!user) return json({ error: "login" }, 401, h);

    const b = await req.json().catch(() => ({}));
    const kind = b.kind === "essay" ? "essay" : b.kind === "chat" ? "chat" : b.kind === "tts" ? "tts" : "speak";

    // the teacher has no daily limit
    let teacher = false;
    try {
      const asUser = createClient(url, Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
        global: { headers: { Authorization: "Bearer " + token } },
      });
      const r = await asUser.rpc("is_admin");
      teacher = r.data === true;
    } catch (_e) { teacher = false; }

    // validate the input BEFORE counting a use
    const task = String(b.task || "").slice(0, 1200);
    const level = String(b.level || "").slice(0, 8);
    let content = "", system = "", maxTokens = 800;
    if (kind === "tts") {
      // 07/12: never read emojis or flags aloud ("smile", "flag: Brazil")
      const text = String(b.text || "").replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200d\ufe0f\u20e3]/gu, "").replace(/\s{2,}/g, " ").slice(0, 500).trim();
      if (!text) return json({ tooShort: true }, 200, h);
      const want = String(b.voice || "");
      const voice = teacher && /^en-(US|GB|AU|IN)-Chirp3-HD-[A-Za-z]+$/.test(want) ? want : LUME_VOICE;
      if (!teacher) {
        const u = await admin.rpc("ai_use", { target: user.id, what: "tts", lim: LIMITS.tts });
        if (u.error) return json({ error: "usage", msg: u.error.message }, 500, h);
        if ((u.data as number) < 0) return json({ limit: true, kind, max: LIMITS.tts }, 200, h);
      }
      return json({ audio: await tts(text, voice), voice }, 200, h);
    }
    if (kind === "speak") {
      const said = String(b.transcript || "").slice(0, 1500).trim();
      if (said.split(/\s+/).filter(Boolean).length < 3) return json({ tooShort: true }, 200, h);
      system = SPEAK;
      content = `Mode: ${b.mode === "placement" ? "placement test" : "lesson practice"}\nTask: ${task}\nLevel of the lesson: ${level || "unknown"}\nStudent said: """${said}"""`;
    } else if (kind === "essay") {
      const essay = String(b.essay || "").slice(0, 4000).trim();
      if (essay.split(/\s+/).filter(Boolean).length < 60) return json({ tooShort: true }, 200, h);
      system = ESSAY; maxTokens = 1500;
      content = `Exam: ${level === "b2" ? "B2 First" : "C1 Advanced"}\nTask: ${task}\nEssay:\n"""${essay}"""`;
    } else {
      const hist = Array.isArray(b.history) ? b.history.slice(-10) : [];
      const last = String(b.message || "").slice(0, 600).trim();
      if (!last) return json({ tooShort: true }, 200, h);
      system = CHAT;
      const lines = hist.map((m: { who?: string; text?: string }) => (m.who === "ai" ? "Partner: " : "Student: ") + String(m.text || "").slice(0, 400)).join("\n");
      content = `Situation: ${task || "A friendly chat about the student's week."}\nStudent level: ${level || "unknown"}\nConversation so far:\n${lines}\nStudent: ${last}`;
    }

    let used = 0;
    if (!teacher) {
      const u = await admin.rpc("ai_use", { target: user.id, what: kind, lim: LIMITS[kind] });
      if (u.error) return json({ error: "usage", msg: u.error.message }, 500, h);
      used = u.data as number;
      if (used < 0) return json({ limit: true, kind, max: LIMITS[kind] }, 200, h);
    }

    const fb = await ask(system, content, kind === "speak" ? 1100 : maxTokens);
    const left = teacher ? null : LIMITS[kind] - used;
    if (kind === "speak") {
      const sc = fb.score && typeof fb.score === "object" ? { simple: +fb.score.simple || 0, complex: +fb.score.complex || 0, slips: +fb.score.slips || 0, total: +fb.score.total || 0 } : null;
      return json({ cefr: fb.cefr, score: sc, basic: Array.isArray(fb.basic) ? fb.basic.slice(0, 6) : [], slips: Array.isArray(fb.slips) ? fb.slips.slice(0, 6).map((x: unknown) => String(x).slice(0, 80)) : [], complex: Array.isArray(fb.complex) ? fb.complex.slice(0, 6).map((x: unknown) => String(x).slice(0, 100)) : [], rep: fb.rep === true, strengths: (fb.strengths || []).slice(0, 2), fix: (fb.fix || []).filter((x: { said?: string; better?: string }) => x && nz(x.said) !== nz(x.better) && (!fb.heard || nz(fb.heard).includes(nz(x.said)))).slice(0, 2), tip: fb.tip || "", check: b.mode === "placement" && fb.check && typeof fb.check.q === "string" && Array.isArray(fb.check.o) && fb.check.o.length === 3 ? { q: fb.check.q.slice(0, 200), o: fb.check.o.map((x: unknown) => String(x).slice(0, 60)) } : null, left }, 200, h);
    }
    if (kind === "essay") {
      return json({ scores: fb.scores || {}, strengths: (fb.strengths || []).slice(0, 2), fix: (fb.fix || []).slice(0, 5), upgrade: (fb.upgrade || []).slice(0, 3), next: fb.next || "", left }, 200, h);
    }
    return json({ reply: String(fb.reply || ""), fix: fb.fix && fb.fix.said && nz(fb.fix.said) !== nz(fb.fix.better) ? fb.fix : null, left }, 200, h);
  } catch (e) {
    return json({ error: "server", msg: String(e).slice(0, 300) }, 500, h);
  }
});
