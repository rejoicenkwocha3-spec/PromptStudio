export class AiNotConfigured extends Error {}
type Turn = { role: 'user' | 'assistant'; content: string };

export async function gemini(system: string, turns: Turn[]): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new AiNotConfigured('GEMINI_API_KEY is not set on the server.');
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: turns.map((t) => ({ role: t.role === 'user' ? 'user' : 'model', parts: [{ text: t.content }] })),
      generationConfig: { temperature: 0.6, maxOutputTokens: 2048 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini error ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('');
  if (!text) throw new Error('Gemini returned an empty response.');
  return text;
}

export const SYSTEM_BASE =
  'You are PromptStudio, a personal AI assistant that helps with busywork: drafting, planning, summarising, organising and following up. ' +
  'Be concise, concrete and honest. If you cannot actually perform an action (you have no live access to email, calendars or the web), say so and offer a ready-to-use draft or checklist instead.';
