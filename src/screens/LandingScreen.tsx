import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Modal,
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
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Landing'>;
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

export default function LandingScreen({ navigation }: Props) {
    const { signOut, user } = useAuth();
    const [notes, setNotes] = useState<Note[]>(SAMPLE_NOTES);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [signOutModalVisible, setSignOutModalVisible] = useState(false);
    const [noteToDelete, setNoteToDelete] = useState<string | null>(null);

    const handleSignOut = () => {
        setSignOutModalVisible(true);
    };

    const confirmSignOut = async () => {
        setSignOutModalVisible(false);
        await signOut();
    };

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
        setNoteToDelete(id);
    };

    const confirmDelete = () => {
        if (noteToDelete) {
            setNotes(prev => prev.filter(n => n.id !== noteToDelete));
        }
        setNoteToDelete(null);
    };

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor="#1a1050" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.canGoBack() ? navigation.goBack() : null} style={styles.backBtn}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.brand}>SCREENMAN</Text>
                <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
                    <Text style={styles.signOutText}>Sign Out</Text>
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Section title */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.menuIconHeader}>☰</Text>
                        <Text style={styles.sectionTitle}>My Notes</Text>
                    </View>

                    {/* Form */}
                    {showForm && (
                        <View style={styles.formCard}>
                            <TextInput
                                style={styles.inputTitle}
                                placeholder="Title here"
                                placeholderTextColor="#7a6fa8"
                                value={title}
                                onChangeText={setTitle}
                            />
                            <TextInput
                                style={styles.inputSubject}
                                placeholder="Subject here"
                                placeholderTextColor="#7a6fa8"
                                value={content}
                                onChangeText={setContent}
                                multiline
                                numberOfLines={5}
                                textAlignVertical="top"
                            />
                            <View style={styles.formActions}>
                                <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowForm(false)}>
                                    <Text style={styles.cancelBtnText}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                                    <Text style={styles.saveBtnText}>{editingId ? 'Update' : 'Add Note'}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* Notes List */}
                    {!showForm && notes.map(note => (
                        <View key={note.id} style={styles.noteCard}>
                            <View style={styles.noteLeft}>
                                <Text style={styles.noteTitle}>{note.title}</Text>
                                {note.content ? (
                                    <Text style={styles.noteDesc} numberOfLines={2}>
                                        {note.content}
                                    </Text>
                                ) : null}
                            </View>
                            <View style={styles.noteActions}>
                                <TouchableOpacity style={styles.actionBtn} onPress={() => handleEdit(note)}>
                                    <Text style={styles.actionIcon}>✏️</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.actionBtn} onPress={() => handleDelete(note.id)}>
                                    <Text style={styles.actionIcon}>🗑️</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}

                    <View style={{ height: 120 }} />
                </ScrollView>
            </KeyboardAvoidingView>

            {/* FAB */}
            <View style={styles.fabRow}>
                <View style={styles.fabPill}>
                    <TouchableOpacity
                        style={styles.fabIconBtn}
                        onPress={() => setShowForm(true)}
                    >
                        <Text style={styles.fabIcon}>＋</Text>
                    </TouchableOpacity>
                    <View style={styles.fabDivider} />
                    <TouchableOpacity
                        style={styles.fabIconBtn}
                        onPress={() => navigation.navigate('Quiz')}
                    >
                        <Text style={styles.fabIcon}>☰</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.wave} />

            {/* Sign Out Modal */}
            <Modal transparent visible={signOutModalVisible} animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Sign Out</Text>
                        <Text style={styles.modalText}>Are you sure you want to sign out of your account?</Text>
                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.modalBtnCancel} onPress={() => setSignOutModalVisible(false)}>
                                <Text style={styles.modalBtnCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.modalBtnDanger} onPress={confirmSignOut}>
                                <Text style={styles.modalBtnDangerText}>Sign Out</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Delete Note Modal */}
            <Modal transparent visible={noteToDelete !== null} animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Delete Note</Text>
                        <Text style={styles.modalText}>Are you sure you want to delete this note? This cannot be undone.</Text>
                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.modalBtnCancel} onPress={() => setNoteToDelete(null)}>
                                <Text style={styles.modalBtnCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.modalBtnDanger} onPress={confirmDelete}>
                                <Text style={styles.modalBtnDangerText}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    );
}

const PURPLE_DARK = '#20165e'; // Slightly lighter purple dark
const PURPLE_MID = '#2d1f7a';
const PURPLE_ACCENT = '#5b3fd4';
const PINK_ACCENT = '#c0399e';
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
        paddingBottom: 20,
    },
    backBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    backIcon: { color: TEXT_PRIMARY, fontSize: 24, fontWeight: '300', lineHeight: 28 },
    brand: {
        color: TEXT_PRIMARY,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: 3,
        textAlign: 'center',
        fontFamily: Platform.OS === 'ios' ? 'Times New Roman' : 'serif',
    },
    signOutBtn: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        width: 72,
        alignItems: 'center',
    },
    signOutText: { color: TEXT_PRIMARY, fontSize: 11, fontWeight: '700' },
    scroll: { flex: 1 },
    scrollContent: { paddingHorizontal: 20 },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 20,
    },
    menuIconHeader: { color: TEXT_MUTED, fontSize: 18 },
    sectionTitle: { color: TEXT_PRIMARY, fontSize: 20, fontWeight: '700' },
    formCard: {
        backgroundColor: INPUT_BG,
        borderRadius: 14,
        padding: 14,
        marginBottom: 20,
    },
    inputTitle: {
        backgroundColor: PURPLE_MID,
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        color: TEXT_PRIMARY,
        fontSize: 14,
        marginBottom: 10,
    },
    inputSubject: {
        backgroundColor: PURPLE_MID,
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        color: TEXT_PRIMARY,
        fontSize: 14,
        minHeight: 110,
        marginBottom: 10,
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
    noteCard: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    noteLeft: { flex: 1, marginRight: 12 },
    noteTitle: { color: TEXT_MUTED, fontSize: 13, fontWeight: '600', marginBottom: 4 },
    noteDesc: { color: TEXT_MUTED, fontSize: 12, lineHeight: 17, opacity: 0.8 },
    noteActions: { flexDirection: 'row', gap: 8 },
    actionBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionIcon: { fontSize: 12 },
    fabRow: {
        position: 'absolute',
        bottom: 32,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 10,
    },
    fabPill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0e0940',
        borderRadius: 36,
        paddingHorizontal: 28,
        paddingVertical: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.45,
        shadowRadius: 12,
        elevation: 12,
    },
    fabIconBtn: { paddingHorizontal: 16, paddingVertical: 4 },
    fabDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.15)' },
    fabIcon: { color: TEXT_PRIMARY, fontSize: 22, fontWeight: '300' },
    wave: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 90,
        backgroundColor: PURPLE_MID,
        borderTopLeftRadius: 80,
        borderTopRightRadius: 80,
        zIndex: -1,
        opacity: 0.45,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(32, 22, 94, 0.75)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalCard: {
        backgroundColor: INPUT_BG,
        borderRadius: 16,
        padding: 24,
        width: '85%',
        maxWidth: 340,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(91,63,212,0.4)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    modalTitle: { color: TEXT_PRIMARY, fontSize: 18, fontWeight: '700', marginBottom: 10 },
    modalText: { color: TEXT_MUTED, fontSize: 14, textAlign: 'center', marginBottom: 24, lineHeight: 20 },
    modalActions: { flexDirection: 'row', gap: 12, width: '100%' },
    modalBtnCancel: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.08)',
        alignItems: 'center',
    },
    modalBtnCancelText: { color: TEXT_PRIMARY, fontSize: 14, fontWeight: '600' },
    modalBtnDanger: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        backgroundColor: PINK_ACCENT,
        alignItems: 'center',
    },
    modalBtnDangerText: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
});
