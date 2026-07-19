import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export interface SuggestionContext {
  contactName: string;
  contactType: 'person' | 'place';
  recentTranscript: Array<{ who: 'me' | 'them'; text: string }>;
}

/**
 * Genera 3 respuestas cortas y naturales para el usuario
 * basándose en el contexto de la conversación y el interlocutor.
 * Devuelve strings vacíos en caso de error para no bloquear la UI.
 */
export async function getSuggestions(ctx: SuggestionContext): Promise<string[]> {
  if (!API_KEY) {
    console.warn('[Gemini] No API key — usando sugerencias de ejemplo');
    return [];
  }

  const lastLines = ctx.recentTranscript
    .slice(-6)
    .map(l => `${l.who === 'them' ? ctx.contactName : 'Yo'}: ${l.text}`)
    .join('\n');

  const prompt = `
Eres un asistente de comunicación aumentativa y alternativa (CAA/AAC).
El usuario no puede hablar y usa una app para comunicarse.
Contexto: está hablando con "${ctx.contactName}" (${ctx.contactType === 'place' ? 'un lugar / establecimiento' : 'una persona'}).

Conversación reciente:
${lastLines}

Genera exactamente 3 respuestas cortas, naturales y directas que el usuario podría querer decir AHORA.
Reglas:
- Máximo 10 palabras cada una
- En español, tono natural, no robótico
- Adaptadas al contexto (si es una tienda, respuestas de cliente; si es un amigo, tono informal)
- Solo las 3 frases, una por línea, sin numeración ni explicaciones
`.trim();

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    return text
      .split('\n')
      .map(l => l.replace(/^[-\d.)\s]+/, '').trim())
      .filter(Boolean)
      .slice(0, 3);
  } catch (err) {
    console.error('[Gemini] Error:', err);
    return [];
  }
}
