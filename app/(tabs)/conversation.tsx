import { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useContacts } from '@/store/contactsStore';
import { useConversation } from '@/store/conversationStore';
import { useGemini } from '@/hooks/useGemini';
import { useSTT } from '@/hooks/useSTT';
import { useTTS } from '@/hooks/useTTS';
import { router } from 'expo-router';

export default function ConversationScreen() {
  const { activeContact } = useContacts();
  const { transcript, isRecording, startRecording, stopRecording, addTurn, setSuggestions } = useConversation();
  const { suggestions, loading, fetchSuggestions } = useGemini();
  const { speak } = useTTS();
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  const { start: startSTT, stop: stopSTT } = useSTT((text) => {
    addTurn({ who: 'them', text, ts: Date.now() });
    // Pedir sugerencias al detectar nuevo turno del interlocutor
    if (activeContact) {
      fetchSuggestions({
        contactName: activeContact.name,
        contactType: activeContact.type,
        recentTranscript: [...transcript, { who: 'them', text }],
      });
    }
  });

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
      startSTT();
    } else {
      clearInterval(timerRef.current);
      stopSTT();
    }
    return () => clearInterval(timerRef.current);
  }, [isRecording]);

  useEffect(() => {
    setSuggestions(suggestions);
  }, [suggestions]);

  const toggleRecording = () => {
    isRecording ? stopRecording() : startRecording();
  };

  const useSuggestion = (text: string) => {
    speak(text);
    addTurn({ who: 'me', text, ts: Date.now() });
    router.push('/(tabs)/speak');
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <SafeAreaView style={styles.safe}>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.avatar, { backgroundColor: activeContact?.bg ?? '#f0f0f0' }]}>
            <Text style={[styles.avatarText, { color: activeContact?.color ?? '#888' }]}>
              {activeContact?.emoji ?? '?'}
            </Text>
          </View>
          <View>
            <Text style={styles.headerName}>{activeContact?.name ?? '—'}</Text>
            <View style={styles.recRow}>
              <View style={[styles.recDot, isRecording && styles.recDotLive]} />
              <Text style={styles.recTime}>{fmt(elapsed)} · {isRecording ? 'Grabando' : 'En pausa'}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.stopBtn} onPress={toggleRecording}>
          <Ionicons name={isRecording ? 'stop-circle-outline' : 'play-circle-outline'} size={16} color="#666" />
          <Text style={styles.stopBtnText}>{isRecording ? 'Parar' : 'Reanudar'}</Text>
        </TouchableOpacity>
      </View>

      {/* Transcript */}
      <ScrollView style={styles.transcript} contentContainerStyle={{ padding: 16, gap: 10 }}>
        {transcript.length === 0 && (
          <Text style={styles.emptyTranscript}>La conversación aparecerá aquí…</Text>
        )}
        {transcript.map((turn, i) => (
          <View key={i} style={turn.who === 'them' ? styles.bubbleThem : styles.bubbleMe}>
            <Text style={styles.bubbleWho}>{turn.who === 'them' ? activeContact?.name ?? 'Ellos' : 'Tú'}</Text>
            <Text style={turn.who === 'them' ? styles.bubbleTextThem : styles.bubbleTextMe}>{turn.text}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Sugerencias IA */}
      <View style={styles.aiDock}>
        <View style={styles.aiLabel}>
          <Ionicons name="sparkles-outline" size={13} color="#8E8E93" />
          <Text style={styles.aiLabelText}>SUGERENCIAS</Text>
          {activeContact && <Text style={styles.aiCtxTag}>{activeContact.name}</Text>}
        </View>
        {loading && <Text style={styles.aiLoading}>Pensando…</Text>}
        {suggestions.map((s, i) => (
          <TouchableOpacity key={i} style={styles.suggRow} onPress={() => useSuggestion(s)}>
            <Text style={styles.suggText}>{s}</Text>
            <Ionicons name="return-down-back-outline" size={17} color="#007AFF" />
          </TouchableOpacity>
        ))}
        {!loading && suggestions.length === 0 && (
          <Text style={styles.noSugg}>Las sugerencias aparecerán cuando el interlocutor hable.</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, backgroundColor: '#fff', borderBottomWidth: 0.5, borderBottomColor: 'rgba(0,0,0,0.1)' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 13, fontWeight: '600' },
  headerName: { fontSize: 15, fontWeight: '600', color: '#000' },
  recRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 1 },
  recDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#FF3B30', opacity: 0.3 },
  recDotLive: { opacity: 1 },
  recTime: { fontSize: 12, color: '#8E8E93' },
  stopBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, height: 34, paddingHorizontal: 14, borderRadius: 100, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.15)' },
  stopBtnText: { fontSize: 13, fontWeight: '500', color: '#666' },
  transcript: { flex: 1 },
  emptyTranscript: { color: '#C7C7CC', fontSize: 15, textAlign: 'center', marginTop: 40 },
  bubbleThem: { alignSelf: 'flex-start', maxWidth: '78%' },
  bubbleMe: { alignSelf: 'flex-end', maxWidth: '78%' },
  bubbleWho: { fontSize: 10, fontWeight: '500', color: '#8E8E93', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.3 },
  bubbleTextThem: { backgroundColor: '#fff', borderRadius: 16, borderBottomLeftRadius: 4, padding: 12, fontSize: 15, color: '#000', borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.1)' },
  bubbleTextMe: { backgroundColor: '#007AFF', borderRadius: 16, borderBottomRightRadius: 4, padding: 12, fontSize: 15, color: '#fff', fontWeight: '500' },
  aiDock: { backgroundColor: '#fff', borderTopWidth: 0.5, borderTopColor: 'rgba(0,0,0,0.1)', padding: 14 },
  aiLabel: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 10 },
  aiLabelText: { fontSize: 11, fontWeight: '600', color: '#8E8E93', letterSpacing: 0.5 },
  aiCtxTag: { fontSize: 10, fontWeight: '600', color: '#007AFF', backgroundColor: 'rgba(0,122,255,0.1)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 100 },
  aiLoading: { color: '#8E8E93', fontSize: 14, fontStyle: 'italic', marginBottom: 6 },
  suggRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, backgroundColor: '#F2F2F7', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11, marginBottom: 6, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.08)' },
  suggText: { flex: 1, fontSize: 15, fontWeight: '500', color: '#000' },
  noSugg: { color: '#C7C7CC', fontSize: 13, lineHeight: 18 },
});
