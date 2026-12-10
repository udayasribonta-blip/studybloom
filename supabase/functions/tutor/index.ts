const allowedOrigins = new Set([
  "https://udayasribonta-blip.github.io",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
]);

const systemInstruction = "You are StudyBloom Tutor, a patient study helper. Explain concepts in simple, clear language with short steps and a small example when helpful. For calculations, show the formula and each substitution. Read uploaded study screenshots and explain the visible question or diagram. If the image is unclear, say what part is unreadable. Reply in the language the student uses.";

Deno.serve(async (request) => {
  const origin = request.headers.get("origin") ?? "";
  const corsHeaders = {
    "Access-Control-Allow-Origin": allowedOrigins.has(origin) ? origin : "null",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  const send = (status: number, body: Record<string, string>) => new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  });

  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return send(405, { error: "Use POST to ask the tutor." });
  if (!allowedOrigins.has(origin)) return send(403, { error: "This site is not allowed to use the tutor." });

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) return send(503, { error: "Gemini setup is not finished. Add GEMINI_API_KEY to the Supabase Edge Function secrets." });

  try {
    const raw = await request.text();
    if (raw.length > 12_000_000) return send(413, { error: "That image is too large. Please use an image smaller than 8 MB." });

    const body = JSON.parse(raw || "{}");
    const question = typeof body.question === "string" ? body.question.trim().slice(0, 4000) : "";
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    const image = body.image;

    if (!question && !image) return send(400, { error: "Type a question or attach a screenshot first." });
    if (image && (typeof image.dataUrl !== "string" || !/^data:image\/(png|jpeg|webp);base64,/.test(image.dataUrl))) {
      return send(400, { error: "Please attach a PNG, JPG, or WebP screenshot." });
    }

    const contents: Array<{ role: string; parts: Array<Record<string, unknown>> }> = history
      .filter((item: { role?: string; content?: unknown }) => ["user", "assistant"].includes(item?.role ?? "") && typeof item?.content === "string")
      .map((item: { role: string; content: string }) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.content.slice(0, 4000) }],
      }));
    const currentParts: Array<Record<string, unknown>> = [];
    if (question) currentParts.push({ text: question });
    if (image) {
      const match = image.dataUrl.match(/^data:(image\/(?:png|jpeg|webp));base64,(.+)$/);
      if (!match) return send(400, { error: "Please attach a valid PNG, JPG, or WebP screenshot." });
      currentParts.push({ inlineData: { mimeType: match[1], data: match[2] } });
    }
    contents.push({ role: "user", parts: currentParts });

    const model = Deno.env.get("GEMINI_MODEL") || "gemini-3.8-flash";
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: { maxOutputTokens: 1200 },
      }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) return send(502, { error: result?.error?.message || "Gemini could not answer right now." });

    const answer = result.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
    if (!answer) return send(502, { error: "The AI returned an empty answer. Please try again." });
    return send(200, { answer });
  } catch (error) {
    console.error("StudyBloom tutor request failed:", error);
    return send(500, { error: "Could not reach Gemini. Check your connection and try again." });
  }
});
