/**
 * LÓGICA DE EASTER EGG — transparente para el usuario.
 * Se monta en el layout raíz y escucha el contador de conversaciones.
 * Cuando toca, muestra el popup y reproduce la frase en voz alta
 * (salvo que sea horario silencioso).
 */
import { useCallback } from 'react';
import { Settings } from '@/lib/mmkv';
import {
  EASTER_EGG_ENABLED,
  TRIGGER_EVERY_N_CONVERSATIONS,
  pickEasterEgg,
  isSilentHour,
  EasterEgg,
} from '@/constants/easter-eggs';
import db from '@/lib/db';

const KEY_COUNT = 'ee_conversation_count';
const KEY_LAST_ID = 'ee_last_egg_id';

export function useEasterEgg() {
  /**
   * Llamar al terminar cada conversación.
   * Devuelve el easter egg a mostrar, o null si no toca todavía.
   */
  const onConversationEnd = useCallback((): EasterEgg | null => {
    if (!EASTER_EGG_ENABLED) return null;

    const count = Settings.get<number>(KEY_COUNT, 0) + 1;
    Settings.set(KEY_COUNT, count);

    if (count % TRIGGER_EVERY_N_CONVERSATIONS !== 0) return null;

    const lastId = Settings.get<string>(KEY_LAST_ID, '');
    const egg = pickEasterEgg(lastId);
    Settings.set(KEY_LAST_ID, egg.id);

    // Log en DB para estadísticas admin
    try {
      db.runSync(
        'INSERT INTO easter_egg_log (egg_id) VALUES (?)',
        [egg.id]
      );
    } catch { /* no bloquear si la DB falla */ }

    return egg;
  }, []);

  const silent = isSilentHour;

  return { onConversationEnd, isSilentHour: silent };
}
