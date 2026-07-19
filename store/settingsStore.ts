import { create } from 'zustand';
import { Settings } from '@/lib/mmkv';

interface SettingsState {
  // Voz
  voiceId: string;
  speechRate: number;   // 0.1 – 2.0
  speechPitch: number;  // 0.5 – 2.0
  speechVolume: number; // 0.0 – 1.0

  // Entrada / accesibilidad
  doubleClickMs: number;   // ventana para doble clic (ms)
  dwellTimeMs: number;     // tiempo de permanencia (ms)
  scanningMode: boolean;   // modo barrido
  buttonSize: 'compact' | 'normal' | 'large';
  highContrast: boolean;

  // IA
  recordConversations: boolean;
  saveHistory: boolean;

  // Setters
  set: (patch: Partial<Omit<SettingsState, 'set'>>) => void;
}

const DEFAULTS = {
  voiceId: '',
  speechRate: 1.0,
  speechPitch: 1.0,
  speechVolume: 0.9,
  doubleClickMs: 450,
  dwellTimeMs: 800,
  scanningMode: false,
  buttonSize: 'normal' as const,
  highContrast: false,
  recordConversations: true,
  saveHistory: true,
};

export const useSettings = create<SettingsState>((set) => ({
  ...DEFAULTS,
  // Rehydrate desde MMKV al arrancar
  voiceId:             Settings.get('voiceId', DEFAULTS.voiceId),
  speechRate:          Settings.get('speechRate', DEFAULTS.speechRate),
  speechPitch:         Settings.get('speechPitch', DEFAULTS.speechPitch),
  speechVolume:        Settings.get('speechVolume', DEFAULTS.speechVolume),
  doubleClickMs:       Settings.get('doubleClickMs', DEFAULTS.doubleClickMs),
  dwellTimeMs:         Settings.get('dwellTimeMs', DEFAULTS.dwellTimeMs),
  scanningMode:        Settings.get('scanningMode', DEFAULTS.scanningMode),
  buttonSize:          Settings.get('buttonSize', DEFAULTS.buttonSize),
  highContrast:        Settings.get('highContrast', DEFAULTS.highContrast),
  recordConversations: Settings.get('recordConversations', DEFAULTS.recordConversations),
  saveHistory:         Settings.get('saveHistory', DEFAULTS.saveHistory),

  set: (patch) => {
    // Persiste cada clave en MMKV
    Object.entries(patch).forEach(([k, v]) => Settings.set(k, v));
    set(patch as Partial<SettingsState>);
  },
}));
