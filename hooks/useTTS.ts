import * as Speech from 'expo-speech';
import { useSettings } from '@/store/settingsStore';

export function useTTS() {
  const { speechRate, speechPitch, speechVolume, voiceId } = useSettings();

  const speak = (text: string, onDone?: () => void) => {
    Speech.stop();
    Speech.speak(text, {
      language: 'es-ES',
      rate: speechRate,
      pitch: speechPitch,
      volume: speechVolume,
      voice: voiceId || undefined,
      onDone,
      onError: (e) => console.warn('[TTS] Error:', e),
    });
  };

  const stop = () => Speech.stop();

  const isSpeaking = () => Speech.isSpeakingAsync();

  /** Devuelve las voces en español disponibles en el dispositivo */
  const getSpanishVoices = async (): Promise<Speech.Voice[]> => {
    const all = await Speech.getAvailableVoicesAsync();
    return all.filter(v => v.language.startsWith('es'));
  };

  return { speak, stop, isSpeaking, getSpanishVoices };
}
