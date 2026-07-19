import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Contact } from '@/constants/contacts';

interface Props {
  visible: boolean;
  contacts: Contact[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function ContactPicker({ visible, contacts, activeId, onSelect, onClose }: Props) {
  const persons = contacts.filter(c => c.type === 'person');
  const places = contacts.filter(c => c.type === 'place');

  return (
    <Modal transparent animationType="slide" visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
          <View style={styles.handle} />
          <Text style={styles.title}>¿Con quién hablas?</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {persons.length > 0 && <GroupLabel>Personas</GroupLabel>}
            {persons.map(c => <ContactRow key={c.id} contact={c} active={c.id === activeId} onSelect={onSelect} />)}
            {places.length > 0 && <GroupLabel>Lugares</GroupLabel>}
            {places.map(c => <ContactRow key={c.id} contact={c} active={c.id === activeId} onSelect={onSelect} />)}
          </ScrollView>
          <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function GroupLabel({ children }: { children: string }) {
  return <Text style={styles.groupLabel}>{children}</Text>;
}

function ContactRow({ contact: c, active, onSelect }: { contact: Contact; active: boolean; onSelect: (id: string) => void }) {
  return (
    <TouchableOpacity style={styles.row} onPress={() => onSelect(c.id)}>
      <View style={[styles.avatar, { backgroundColor: c.bg }]}>
        <Text style={[styles.avatarText, { color: c.color }]}>{c.emoji}</Text>
      </View>
      <View style={styles.rowInfo}>
        <Text style={styles.rowName}>{c.name}</Text>
        <Text style={styles.rowSub}>{c.subtitle}</Text>
      </View>
      {active && <Ionicons name="checkmark-circle" size={22} color="#007AFF" />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#F2F2F7', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingBottom: 34, maxHeight: '80%' },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: 'rgba(0,0,0,0.2)', alignSelf: 'center', marginTop: 10 },
  title: { fontSize: 15, fontWeight: '600', color: '#000', textAlign: 'center', padding: 14 },
  groupLabel: { fontSize: 11, fontWeight: '600', color: '#8E8E93', textTransform: 'uppercase', letterSpacing: 0.5, paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, marginHorizontal: 16, marginBottom: 6, backgroundColor: '#fff', borderRadius: 14, padding: 12, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.08)' },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 14, fontWeight: '600' },
  rowInfo: { flex: 1 },
  rowName: { fontSize: 15, fontWeight: '500', color: '#000' },
  rowSub: { fontSize: 12, color: '#8E8E93' },
  cancelBtn: { marginHorizontal: 16, marginTop: 8, height: 52, backgroundColor: '#fff', borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.1)' },
  cancelText: { fontSize: 16, fontWeight: '500', color: '#666' },
});
