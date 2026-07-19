import { useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { EasterEgg, isSilentHour } from '@/constants/easter-eggs';
import { useTTS } from '@/hooks/useTTS';

interface Props {
  egg: EasterEgg | null;
  onClose: () => void;
}

export function EasterEggOverlay({ egg, onClose }: Props) {
  const { speak, stop } = useTTS();

  useEffect(() => {
    if (egg && !isSilentHour()) {
      speak(egg.text);
    }
    return () => stop();
  }, [egg]);

  if (!egg) return null;

  return (
    <Modal transparent animationType="fade" visible={!!egg}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.emoji}>{egg.emoji}</Text>
          <Text style={styles.text}>{egg.text}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => { stop(); onClose(); }}>
            <Text style={styles.btnText}>Seguir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', padding: 28 },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 28, alignItems: 'center', gap: 16, width: '100%' },
  emoji: { fontSize: 56, lineHeight: 64 },
  text: { fontSize: 17, fontWeight: '500', color: '#000', textAlign: 'center', lineHeight: 24 },
  btn: { height: 50, width: '100%', borderRadius: 14, backgroundColor: '#007AFF', alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  btnText: { fontSize: 16, fontWeight: '600', color: '#fff' },
});
