import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet, SafeAreaView, Alert } from 'react-native';
import * as Speech from 'expo-speech';
import { useSettings } from '@/store/settingsStore';

const ADMIN_PIN = process.env.EXPO_PUBLIC_ADMIN_PIN ?? '0000';

export default function SettingsScreen() {
  const settings = useSettings();
  const [voices, setVoices] = useState<Speech.Voice[]>([]);
  const [adminMode, setAdminMode] = useState(false);
  const [pinAttempt, setPinAttempt] = useState('');

  useEffect(() => {
    Speech.getAvailableVoicesAsync().then(all =>
      setVoices(all.filter(v => v.language.startsWith('es')))
    );
  }, []);

  const enterAdmin = () => {
    Alert.prompt('Admin', 'Introduce el PIN', (pin) => {
      if (pin === ADMIN_PIN) setAdminMode(true);
      else Alert.alert('PIN incorrecto');
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>

        {/* VOZ */}
        <SectionTitle>Voz sintetizada</SectionTitle>
        <Group>
          <Row label="Voz">
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {voices.map(v => (
                <TouchableOpacity
                  key={v.identifier}
                  onPress={() => settings.set({ voiceId: v.identifier })}
                  style={[styles.voiceChip, settings.voiceId === v.identifier && styles.voiceChipActive]}
                >
                  <Text style={[styles.voiceChipText, settings.voiceId === v.identifier && styles.voiceChipTextActive]}>
                    {v.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Row>
          <SliderRow
            label="Velocidad"
            value={settings.speechRate}
            min={0.4} max={2} step={0.1}
            format={v => `${v.toFixed(1)}×`}
            onChange={v => settings.set({ speechRate: v })}
          />
          <SliderRow
            label="Tono"
            value={settings.speechPitch}
            min={0.5} max={2} step={0.1}
            format={v => `${v.toFixed(1)}`}
            onChange={v => settings.set({ speechPitch: v })}
          />
          <SliderRow
            label="Volumen"
            value={settings.speechVolume}
            min={0} max={1} step={0.1}
            format={v => `${Math.round(v * 100)}%`}
            onChange={v => settings.set({ speechVolume: v })}
          />
          <Row label="Probar voz">
            <TouchableOpacity style={styles.testBtn} onPress={() => Speech.speak('Hola, esta es mi voz.', { language: 'es-ES', voice: settings.voiceId || undefined, rate: settings.speechRate, pitch: settings.speechPitch })}>
              <Text style={styles.testBtnText}>▶ Escuchar</Text>
            </TouchableOpacity>
          </Row>
        </Group>

        {/* ENTRADA */}
        <SectionTitle>Entrada · control motor</SectionTitle>
        <Group>
          <SliderRow
            label="Doble clic"
            value={settings.doubleClickMs}
            min={200} max={1500} step={50}
            format={v => `${v} ms`}
            onChange={v => settings.set({ doubleClickMs: v })}
            desc="Ventana para distinguir clic simple de doble clic"
          />
          <SliderRow
            label="Permanencia"
            value={settings.dwellTimeMs}
            min={300} max={3000} step={100}
            format={v => `${v} ms`}
            onChange={v => settings.set({ dwellTimeMs: v })}
            desc="Tiempo sobre un botón para activarlo sin clicar"
          />
          <ToggleRow
            label="Modo barrido"
            icon="⇄"
            desc="Compatible con Switch Control (iOS) y AccessibilityService (Android)"
            value={settings.scanningMode}
            onChange={v => settings.set({ scanningMode: v })}
          />
        </Group>

        {/* PANTALLA */}
        <SectionTitle>Pantalla</SectionTitle>
        <Group>
          <Row label="Tamaño de botones" value={settings.buttonSize === 'compact' ? 'Compacto' : settings.buttonSize === 'large' ? 'Grande' : 'Normal'}>
            <View style={styles.segmented}>
              {(['compact', 'normal', 'large'] as const).map(s => (
                <TouchableOpacity key={s} style={[styles.seg, settings.buttonSize === s && styles.segActive]} onPress={() => settings.set({ buttonSize: s })}>
                  <Text style={[styles.segText, settings.buttonSize === s && styles.segTextActive]}>{s === 'compact' ? 'S' : s === 'normal' ? 'M' : 'L'}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Row>
          <ToggleRow
            label="Alto contraste"
            icon="◑"
            value={settings.highContrast}
            onChange={v => settings.set({ highContrast: v })}
          />
        </Group>

        {/* IA */}
        <SectionTitle>IA y privacidad</SectionTitle>
        <Group>
          <ToggleRow
            label="Grabar conversaciones"
            icon="🎙"
            desc="Transcripción local. No sale del dispositivo."
            value={settings.recordConversations}
            onChange={v => settings.set({ recordConversations: v })}
          />
          <ToggleRow
            label="Guardar historial"
            icon="📁"
            desc="Para mejorar sugerencias. Solo en este dispositivo."
            value={settings.saveHistory}
            onChange={v => settings.set({ saveHistory: v })}
          />
        </Group>

        {/* ADMIN — solo visible si adminMode */}
        {!adminMode && (
          <TouchableOpacity style={styles.adminEntry} onPress={enterAdmin}>
            <Text style={styles.adminEntryText}>···</Text>
          </TouchableOpacity>
        )}

        {adminMode && (
          <>
            <SectionTitle>Admin 🔒</SectionTitle>
            <Group>
              <Row label="Easter egg" desc="Activo · cada 5 conversaciones. Editar en constants/easter-eggs.ts y publicar nueva versión.">
                <View style={{ width: 51, height: 31, borderRadius: 100, backgroundColor: '#34C759', justifyContent: 'center', paddingLeft: 22 }}>
                  <View style={{ width: 27, height: 27, borderRadius: 14, backgroundColor: '#fff' }} />
                </View>
              </Row>
            </Group>
          </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

// ── Sub-components ──

function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

function Group({ children }: { children: React.ReactNode }) {
  return <View style={styles.group}>{children}</View>;
}

function Row({ label, value, desc, children }: { label: string; value?: string; desc?: string; children?: React.ReactNode }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowTop}>
        <Text style={styles.rowLabel}>{label}</Text>
        {value && <Text style={styles.rowValue}>{value}</Text>}
        {children}
      </View>
      {desc && <Text style={styles.rowDesc}>{desc}</Text>}
    </View>
  );
}

function ToggleRow({ label, icon, desc, value, onChange }: { label: string; icon?: string; desc?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowTop}>
        <Text style={styles.rowLabel}>{icon ? `${icon}  ` : ''}{label}</Text>
        <Switch value={value} onValueChange={onChange} trackColor={{ true: '#34C759' }} />
      </View>
      {desc && <Text style={styles.rowDesc}>{desc}</Text>}
    </View>
  );
}

function SliderRow({ label, value, min, max, step, format, onChange, desc }: {
  label: string; value: number; min: number; max: number; step: number;
  format: (v: number) => string; onChange: (v: number) => void; desc?: string;
}) {
  // React Native no tiene Slider nativo — en producción usar @react-native-community/slider
  return (
    <View style={styles.row}>
      <View style={styles.rowTop}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{format(value)}</Text>
      </View>
      {desc && <Text style={styles.rowDesc}>{desc}</Text>}
      {/* TODO: <Slider value={value} minimumValue={min} maximumValue={max} step={step} onValueChange={onChange} /> */}
      <Text style={styles.sliderPlaceholder}>— instalar @react-native-community/slider —</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  scroll: { padding: 16, paddingBottom: 40, gap: 6 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: '#8E8E93', textTransform: 'uppercase', letterSpacing: 0.5, paddingHorizontal: 4, paddingTop: 10, paddingBottom: 4 },
  group: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.1)', overflow: 'hidden', marginBottom: 4 },
  row: { padding: 14, borderTopWidth: 0.5, borderTopColor: 'rgba(0,0,0,0.08)', gap: 6 },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowLabel: { fontSize: 15, color: '#000', flex: 1 },
  rowValue: { fontSize: 14, color: '#007AFF', fontWeight: '600' },
  rowDesc: { fontSize: 13, color: '#8E8E93', lineHeight: 18 },
  sliderPlaceholder: { fontSize: 11, color: '#C7C7CC', fontStyle: 'italic', marginTop: 2 },
  voiceChip: { height: 34, paddingHorizontal: 14, borderRadius: 100, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.12)', backgroundColor: '#F2F2F7', justifyContent: 'center', marginRight: 6 },
  voiceChipActive: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  voiceChipText: { fontSize: 13, fontWeight: '500', color: '#666' },
  voiceChipTextActive: { color: '#fff' },
  testBtn: { height: 34, paddingHorizontal: 16, borderRadius: 10, backgroundColor: 'rgba(0,122,255,0.1)', borderWidth: 0.5, borderColor: '#007AFF', justifyContent: 'center' },
  testBtnText: { fontSize: 13, fontWeight: '600', color: '#007AFF' },
  segmented: { flexDirection: 'row', backgroundColor: '#F2F2F7', borderRadius: 10, overflow: 'hidden', borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.1)' },
  seg: { paddingHorizontal: 16, paddingVertical: 6 },
  segActive: { backgroundColor: '#007AFF' },
  segText: { fontSize: 14, fontWeight: '500', color: '#666' },
  segTextActive: { color: '#fff' },
  adminEntry: { alignSelf: 'center', padding: 16, marginTop: 8 },
  adminEntryText: { fontSize: 18, color: '#C7C7CC', letterSpacing: 4 },
});
