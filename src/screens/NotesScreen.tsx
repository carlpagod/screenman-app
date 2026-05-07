import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Notes'>;
};

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

const SAMPLE_NOTES: Note[] = [
  {
    id: '1',
    title: 'Daily Productivity Plan',
    content: 'A structured plan to organize daily tasks and boost overall productivity.',
    createdAt: new Date('2026-05-01'),
  },
  {
    id: '2',
    title: 'Study Notes and Key Lessons',
    content: 'A collection of important learnings and frameworks for personal growth.',
    createdAt: new Date('2026-05-03'),
  },
  {
    id: '3',
    title: 'Personal Goals and Progress Tracker',
    content: 'A system for setting meaningful goals and monitoring progress over time.',
    createdAt: new Date('2026-05-05'),
  },
];

export default function NotesScreen({ navigation }: Props) {
  const [notes, setNotes] = useState<Note[]>(SAMPLE_NOTES);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a title for your note.');
      return;
    }
    if (editingId) {
      setNotes(prev =>
        prev.map(n => (n.id === editingId ? { ...n, title: title.trim(), content: content.trim() } : n))
      );
      setEditingId(null);
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date(),
      };
      setNotes(prev => [newNote, ...prev]);
    }
    setTitle('');
    setContent('');
    setShowForm(false);
  };

  const handleEdit = (note: Note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setNotes(prev => prev.filter(n => n.id !== id)),
      },
    ]);
  };

  const handleCancel = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
    setShowForm(false);
  };

  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1050" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Notes</Text>
        <TouchableOpacity
          onPress={() => {
            setShowForm(true);
            setEditingId(null);
            setTitle('');
            setContent('');
          }}
          style={styles.addBtn}
        >
          <Text style={styles.addBtnText}>＋</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Note Form */}
          {showForm && (
            <View style={styles.formCard}>
              <Text style={styles.formTitle}>{editingId ? 'Edit Note' : 'New Note'}</Text>
              <TextInput
                style={styles.inputTitle}
                placeholder="Note title..."
                placeholderTextColor="#7a6fa8"
                value={title}
                onChangeText={setTitle}
              />
              <TextInput
                style={styles.inputContent}
                placeholder="Write your note here..."
                placeholderTextColor="#7a6fa8"
                value={content}
                onChangeText={setContent}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
              <View style={styles.formActions}>
                <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                  <Text style={styles.saveBtnText}>{editingId ? 'Update' : 'Save'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Notes List */}
          {notes.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>📝</Text>
              <Text style={styles.emptyTitle}>No notes yet</Text>
              <Text style={styles.emptySubtitle}>Tap ＋ to create your first note</Text>
            </View>
          ) : (
            notes.map(note => (
              <View key={note.id} style={styles.noteCard}>
                <View style={styles.noteLeft}>
                  <Text style={styles.noteTitle}>{note.title}</Text>
                  {note.content ? (
                    <Text style={styles.noteContent} numberOfLines={2}>
                      {note.content}
                    </Text>
                  ) : null}
                  <Text style={styles.noteDate}>{formatDate(note.createdAt)}</Text>
                </View>
                <View style={styles.noteActions}>
                  <TouchableOpacity onPress={() => handleEdit(note)} style={styles.noteActionBtn}>
                    <Text style={styles.noteActionIcon}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDelete(note.id)} style={styles.noteActionBtn}>
                    <Text style={styles.noteActionIcon}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Wave decoration */}
      <View style={styles.wave} />
    </SafeAreaView>
  );
}

const PURPLE_DARK = '#1a1050';
const PURPLE_MID = '#2d1f7a';
const PURPLE_ACCENT = '#5b3fd4';
const INPUT_BG = '#2a1e72';
const TEXT_PRIMARY = '#ffffff';
const TEXT_MUTED = '#9b8ec4';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: PURPLE_DARK },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: INPUT_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { color: TEXT_PRIMARY, fontSize: 24, fontWeight: '300', lineHeight: 28 },
  headerTitle: { color: TEXT_PRIMARY, fontSize: 18, fontWeight: '700', letterSpacing: 1 },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: PURPLE_ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: TEXT_PRIMARY, fontSize: 20, lineHeight: 24 },

  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },

  formCard: {
    backgroundColor: INPUT_BG,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(91,63,212,0.4)',
  },
  formTitle: { color: TEXT_PRIMARY, fontSize: 16, fontWeight: '700', marginBottom: 12 },
  inputTitle: {
    backgroundColor: PURPLE_MID,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: TEXT_PRIMARY,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
  },
  inputContent: {
    backgroundColor: PURPLE_MID,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: TEXT_PRIMARY,
    fontSize: 14,
    minHeight: 120,
    marginBottom: 14,
  },
  formActions: { flexDirection: 'row', gap: 10 },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
  },
  cancelBtnText: { color: TEXT_MUTED, fontSize: 14, fontWeight: '600' },
  saveBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: PURPLE_ACCENT,
    alignItems: 'center',
  },
  saveBtnText: { color: TEXT_PRIMARY, fontSize: 14, fontWeight: '700' },

  emptyState: { alignItems: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { color: TEXT_PRIMARY, fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptySubtitle: { color: TEXT_MUTED, fontSize: 14 },

  noteCard: {
    backgroundColor: INPUT_BG,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(91,63,212,0.2)',
  },
  noteLeft: { flex: 1, marginRight: 10 },
  noteTitle: { color: TEXT_PRIMARY, fontSize: 15, fontWeight: '700', marginBottom: 4 },
  noteContent: { color: TEXT_MUTED, fontSize: 13, lineHeight: 18, marginBottom: 6 },
  noteDate: { color: 'rgba(155,142,196,0.6)', fontSize: 11 },
  noteActions: { gap: 8 },
  noteActionBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteActionIcon: { fontSize: 14 },

  wave: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: PURPLE_MID,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    zIndex: -1,
    opacity: 0.35,
  },
});
