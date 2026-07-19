import { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useContacts } from '@/store/contactsStore';
import { useTTS } from '@/hooks/useTTS';
import { useEasterEgg } from '@/hooks/useEasterEgg';
import { EasterEgg } from '@/constants/easter-eggs';
import { EasterEggOverlay } from '@/components/ui/EasterEggOverlay';
import { ContactPicker } from '@/components/ui/ContactPicker';

export default function SpeakScreen() {
  const { activeContact, contacts, setActiveContact, activeCategoryIndex, setActiveCategoryIndex } = useContacts();
  const { speak } = useTTS();
  const { onConversationEnd } = useEasterEgg();

  const [outputText, setOutputText] = useState('');
  const [typeText, setTypeText] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const [easterEgg, setEasterEgg] = useState<EasterEgg | null>(null);

  const categories = activeContact?.categories ?? [];
  const activeCategory = categories[activeCategoryIndex] ?? categories[0];
  const shortcuts = activeContact?.shortcuts[activeCategory] ?? [];

  const handleShortcut = (text: string) => {
    setOutputText(text);
  };

  const handleSpeak = () => {
    if (!outputText) return;
    speak(outputText, () => {
      // Al terminar de hablar, comprobar si toca easter egg
      const egg = onConversationEnd();
      if (egg) setEasterEgg(egg);
    });
  };

  const handleSend = () => {
    if (typeText.trim()) {
      setOutputText(typeText.trim());
      setTypeText('');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>

      {/* Contexto — con quién hablas */}
      <TouchableOpacity style={styles.contextBanner} onPress={() => setShowPicker(true)}>
        <View style={[styles.avatar, { backgroundColor: activeContact?.bg ?? '#f0f0f0' }]}>
          <Text style={[styles.avatarText, { color: activeContact?.color ?? '#888' }]}>
            {activeContact?.emoji ?? '?'}
          </Text>
        </View>
        <View style={styles.contextInfo}>
          <Text style={styles.contextLabel}>Hablando con</Text>
          <Text style={styles.contextName}>{activeContact?.name ?? 'Seleccionar…'}</Text>
        </View>
        <Text style={styles.changeBtn}>Cambiar</Text>
      </TouchableOpacity>

      {/* Output */}
      <View style={styles.outputCard}>
        <Text style={outputText ? styles.outputText : styles.outputPlaceholder}>
          {outputText || 'Lo que quiero decir…'}
        </Text>
        <View style={styles.outputActions}>
          <TouchableOpacity style={styles.ctlBtn} onPress={() => {
            const words = outputText.trim().split(' ');
            words.pop();
            setOutputText(words.join(' '));
          }}>
            <Ionicons name="backspace-outline" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.ctlBtn} onPress={() => setOutputText('')}>
            <Ionicons name="trash-outline" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.ctlBtn, styles.speakBtn]} onPress={handleSpeak}>
            <Ionicons name="volume-medium-outline" size={20} color="#fff" />
            <Text style={styles.speakBtnText}>Hablar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categorías */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={styles.catContent}>
        {categories.map((cat, i) => (
          <TouchableOpacity
            key={cat}
            style={[styles.catPill, i === activeCategoryIndex && styles.catPillActive]}
            onPress={() => setActiveCategoryIndex(i)}
          >
            <Text style={[styles.catPillText, i === activeCategoryIndex && styles.catPillTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Shortcuts */}
      <ScrollView style={styles.gridScroll} contentContainerStyle={styles.grid}>
        {shortcuts.map(sc => (
          <Pressable
            key={sc.id}
            style={({ pressed }) => [
              styles.scBtn,
              sc.urgent && styles.scBtnUrgent,
              sc.wide && styles.scBtnWide,
              pressed && styles.scBtnPressed,
            ]}
            onPress={() => handleShortcut(sc.text)}
          >
            <Text style={[styles.scText, sc.urgent && styles.scTextUrgent]}>{sc.text}</Text>
            <View style={styles.scFooter}>
              <Text style={[styles.scTag, sc.urgent && styles.scTagUrgent]}>{sc.trigger === 'long' ? 'Pulsar largo' : sc.trigger === 'double' ? '2 clics' : '1 clic'}</Text>
              <Ionicons name={sc.icon as any} size={18} color={sc.urgent ? '#FF3B30' : '#8E8E93'} />
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* Teclado */}
      <View style={styles.typeBar}>
        <TextInput
          style={styles.typeInput}
          value={typeText}
          onChangeText={setTypeText}
          placeholder="Escribe aquí…"
          returnKeyType="send"
          onSubmitEditing={handleSend}
          placeholderTextColor="#C7C7CC"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <ContactPicker
        visible={showPicker}
        contacts={contacts}
        activeId={activeContact?.id ?? null}
        onSelect={(id) => { setActiveContact(id); setShowPicker(false); }}
        onClose={() => setShowPicker(false)}
      />

      <EasterEggOverlay
        egg={easterEgg}
        onClose={() => setEasterEgg(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  contextBanner: { flexDirection: 'row', alignItems: 'center', margin: 12, padding: 12, backgroundColor: '#fff', borderRadius: 16, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.1)', gap: 10 },
  avatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 15, fontWeight: '600' },
  contextInfo: { flex: 1 },
  contextLabel: { fontSize: 11, color: '#8E8E93', fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.4 },
  contextName: { fontSize: 16, fontWeight: '600', color: '#000' },
  changeBtn: { fontSize: 14, color: '#007AFF', fontWeight: '500' },
  outputCard: { marginHorizontal: 12, marginBottom: 4, backgroundColor: '#fff', borderRadius: 18, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.1)', padding: 16 },
  outputText: { fontSize: 24, fontWeight: '500', color: '#000', lineHeight: 30, minHeight: 56 },
  outputPlaceholder: { fontSize: 22, color: '#C7C7CC', fontWeight: '400', minHeight: 56 },
  outputActions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  ctlBtn: { height: 44, minWidth: 44, borderRadius: 12, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.15)', backgroundColor: '#F2F2F7', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  speakBtn: { flex: 1, backgroundColor: '#007AFF', borderColor: '#007AFF', flexDirection: 'row', gap: 6 },
  speakBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  catScroll: { flexGrow: 0 },
  catContent: { paddingHorizontal: 12, paddingVertical: 10, gap: 7 },
  catPill: { height: 34, paddingHorizontal: 16, borderRadius: 100, backgroundColor: '#fff', borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.12)', justifyContent: 'center' },
  catPillActive: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  catPillText: { fontSize: 13, fontWeight: '500', color: '#666' },
  catPillTextActive: { color: '#fff' },
  gridScroll: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 9 },
  scBtn: { width: '47.5%', minHeight: 52, backgroundColor: '#fff', borderRadius: 16, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.1)', padding: 13, justifyContent: 'space-between' },
  scBtnUrgent: { backgroundColor: 'rgba(255,59,48,0.08)', borderColor: 'rgba(255,59,48,0.3)' },
  scBtnWide: { width: '100%' },
  scBtnPressed: { opacity: 0.6 },
  scText: { fontSize: 15, fontWeight: '500', color: '#000', lineHeight: 20 },
  scTextUrgent: { color: '#FF3B30' },
  scFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  scTag: { fontSize: 10, fontWeight: '600', color: '#8E8E93', backgroundColor: '#F2F2F7', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6, textTransform: 'uppercase' },
  scTagUrgent: { color: '#FF3B30', backgroundColor: 'rgba(255,59,48,0.1)' },
  typeBar: { flexDirection: 'row', gap: 8, padding: 12, paddingBottom: 8, borderTopWidth: 0.5, borderTopColor: 'rgba(0,0,0,0.1)', backgroundColor: '#F2F2F7' },
  typeInput: { flex: 1, height: 44, borderRadius: 12, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.15)', backgroundColor: '#fff', paddingHorizontal: 14, fontSize: 16, color: '#000' },
  sendBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#007AFF', alignItems: 'center', justifyContent: 'center' },
});
