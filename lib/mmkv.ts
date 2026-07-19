import { MMKV } from 'react-native-mmkv';

// Instancia global — rápida, síncrona, persiste en disco
export const storage = new MMKV({ id: 'tavo-settings' });

// Helpers tipados
export const Settings = {
  get<T>(key: string, fallback: T): T {
    const raw = storage.getString(key);
    if (raw === undefined) return fallback;
    try { return JSON.parse(raw) as T; } catch { return fallback; }
  },
  set<T>(key: string, value: T): void {
    storage.set(key, JSON.stringify(value));
  },
  delete(key: string): void {
    storage.delete(key);
  },
};
