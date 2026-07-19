/**
 * Hook de Speech-to-Text usando la API nativa del dispositivo.
 * En producción: integrar expo-speech-recognition o @react-native-voice/voice.
 * Esta implementación sirve como contrato de interfaz para el resto de la app.
 */
import { useState, useCallback } from 'react';

interface STTState {
  isListening: boolean;
  transcript: string;
  error: string | null;
}

export function useSTT(onResult: (text: string) => void) {
  const [state, setState] = useState<STTState>({
    isListening: false,
    transcript: '',
    error: null,
  });

  const start = useCallback(async () => {
    setState(s => ({ ...s, isListening: true, error: null }));
    // TODO: iniciar reconocimiento nativo
    // Voice.start('es-ES');
    console.log('[STT] Reconocimiento iniciado');
  }, []);

  const stop = useCallback(async () => {
    setState(s => ({ ...s, isListening: false }));
    // TODO: Voice.stop();
    console.log('[STT] Reconocimiento detenido');
  }, []);

  return { ...state, start, stop };
}
