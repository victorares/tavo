/**
 * SOLO ADMIN — el usuario nunca accede a este archivo ni a su contenido.
 * Las frases se lanzan automáticamente según la frecuencia configurada.
 * Para editar: modifica este archivo y publica una nueva versión de la app.
 *
 * Frecuencia por defecto: cada TRIGGER_EVERY_N_CONVERSATIONS conversaciones.
 * Horario silencioso: las frases no suenan entre SILENT_FROM y SILENT_UNTIL.
 * En horario silencioso se muestran en pantalla sin audio.
 */

export const EASTER_EGG_ENABLED = true;

export const TRIGGER_EVERY_N_CONVERSATIONS = 5;

export const SILENT_FROM_HOUR = 22; // 22:00
export const SILENT_UNTIL_HOUR = 8; //  08:00

export interface EasterEgg {
  id: string;
  emoji: string;
  text: string;
}

export const EASTER_EGGS: EasterEgg[] = [
  {
    id: 'dolphins',
    emoji: '🐬',
    text: 'Dato curioso: los delfines tienen un sonido único para cada individuo. Tú y los delfines, misma liga.',
  },
  {
    id: 'videogame',
    emoji: '🎮',
    text: 'Si esto fuera un videojuego, acabas de subir de nivel. Suena el jingle imaginario.',
  },
  {
    id: 'coffee',
    emoji: '☕',
    text: 'Te has ganado un café. Nosotros no lo ponemos, pero el mérito es completamente tuyo.',
  },
  {
    id: 'signal',
    emoji: '📡',
    text: 'Señal enviada. Señal recibida. Houston no tiene ningún problema contigo.',
  },
  {
    id: 'smirk',
    emoji: '😏',
    text: 'Alguien por ahí sigue pensando que comunicarse es fácil. Que sigan pensando eso.',
  },
  {
    id: 'superhero',
    emoji: '🦸',
    text: 'Comunicar es un superpoder. Y tú lo ejerces a diario. Capa opcional.',
  },
  {
    id: 'house',
    emoji: '🏠',
    text: 'Si cada conversación fuera un ladrillo, ya tendrías media casa. Arquitectura sólida.',
  },
  {
    id: 'target',
    emoji: '🎯',
    text: 'El 90% del éxito es aparecer. Tú apareces. Cada vez.',
  },
  {
    id: 'world',
    emoji: '🌍',
    text: 'Cada vez que te comunicas, alguien al otro lado entiende algo que antes no sabía. Eso no es pequeño.',
  },
  {
    id: 'puzzle',
    emoji: '🧩',
    text: 'Llevas un rato usando esto. Si hubiera medalla, aquí estaría. En su lugar: este mensaje.',
  },
];

/** Devuelve una frase al azar que no sea la última usada */
export function pickEasterEgg(lastId?: string): EasterEgg {
  const pool = lastId ? EASTER_EGGS.filter(e => e.id !== lastId) : EASTER_EGGS;
  return pool[Math.floor(Math.random() * pool.length)];
}

/** Comprueba si ahora mismo es horario silencioso */
export function isSilentHour(): boolean {
  const h = new Date().getHours();
  if (SILENT_FROM_HOUR > SILENT_UNTIL_HOUR) {
    // cruza medianoche: 22 → 08
    return h >= SILENT_FROM_HOUR || h < SILENT_UNTIL_HOUR;
  }
  return h >= SILENT_FROM_HOUR && h < SILENT_UNTIL_HOUR;
}
