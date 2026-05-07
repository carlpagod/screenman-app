import React, { useState } from 'react';
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAuth } from '../context/AuthContext';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Quiz'>;
};

export interface QuizData {
  id: string;
  title: string;
  description: string;
  questionCount: number;
  questions: Question[];
}

export interface Question {
  id: string;
  type?: 'multiple-choice' | 'enumeration';
  text: string;
  choices?: string[];
  correctIndex?: number;
}

export const QUIZZES: QuizData[] = [
  {
    id: '1',
    title: 'Daily Productivity Plan',
    description: 'A structured guide to organize daily tasks and manage time effectively.',
    questionCount: 10,
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'What is the main purpose of a daily productivity plan?',
        choices: [
          'To play games and relax all day',
          'To organize tasks and manage time effectively',
          'To memorize random information',
          'To avoid doing any tasks',
        ],
        correctIndex: 1,
      },
      {
        id: 'q2',
        type: 'enumeration',
        text: 'List three important sections commonly found in a daily productivity plan.',
      },
      {
        id: 'q3',
        type: 'multiple-choice',
        text: 'Which technique divides work into 25-minute intervals?',
        choices: ['GTD Method', 'Pomodoro Technique', 'Time Blocking', 'Eisenhower Matrix'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: '2',
    title: 'Study Notes and Key Lessons',
    description: 'A collection of important learnings and summaries for easier review and understanding.',
    questionCount: 5,
    questions: [
      {
        id: 'q1',
        text: 'What is active recall?',
        choices: [
          'Re-reading notes multiple times',
          'Testing yourself on the material',
          'Highlighting important text',
          'Listening to lectures',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: '3',
    title: 'Personal Goals and Progress Tracker',
    description: 'A system for setting goals and monitoring your progress over time.',
    questionCount: 5,
    questions: [
      {
        id: 'q1',
        text: 'What does SMART stand for?',
        choices: [
          'Simple, Measurable, Achievable, Relevant, Timed',
          'Specific, Measurable, Achievable, Relevant, Time-bound',
          'Structured, Manageable, Applicable, Realistic, Timed',
          'Specific, Meaningful, Ambitious, Reasonable, Trackable',
        ],
        correctIndex: 1,
      },
    ],
  },
];

export default function QuizScreen({ navigation }: Props) {
  const { signOut } = useAuth();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [signOutModalVisible, setSignOutModalVisible] = useState(false);

  const handleSignOut = () => {
    setSignOutModalVisible(true);
  };

  const confirmSignOut = async () => {
    setSignOutModalVisible(false);
    await signOut();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1050" />

      {/* Header matching the design */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.canGoBack() ? navigation.goBack() : null} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.brand}>SCREENMAN</Text>
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.menuIconHeader}>☰</Text>
          <Text style={styles.sectionTitle}>My Quizes</Text>
        </View>

        {QUIZZES.map(quiz => (
          <TouchableOpacity
            key={quiz.id}
            style={[styles.quizCard, hoveredId === quiz.id && styles.quizCardHovered]}
            onPress={() => navigation.navigate('QuizDetail', { quizId: quiz.id })}
            onPressIn={() => setHoveredId(quiz.id)}
            onPressOut={() => setHoveredId(null)}
            activeOpacity={0.85}
          >
            <View style={styles.quizLeft}>
              <Text style={styles.quizTitle}>{quiz.title}</Text>
              <Text style={styles.quizDesc} numberOfLines={2}>
                {quiz.description}
              </Text>
            </View>
            <View style={styles.playBtn}>
              <Text style={styles.playIcon}>▶</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom FAB */}
      <View style={styles.fabRow}>
        <View style={styles.fabPill}>
          <TouchableOpacity
            style={styles.fabIconBtn}
            onPress={() => navigation.navigate('Landing')}
          >
            <Text style={styles.fabIcon}>＋</Text>
          </TouchableOpacity>
          <View style={styles.fabDivider} />
          <TouchableOpacity
            style={styles.fabIconBtn}
            onPress={() => {}} // already on Quiz screen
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

    </SafeAreaView>
  );
}

const PURPLE_DARK = '#20165e'; // Slightly lighter purple dark
const PURPLE_MID = '#2d1f7a';
const PURPLE_ACCENT = '#5b3fd4';
const INPUT_BG = 'rgba(255,255,255,0.08)';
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
  quizCard: {
    backgroundColor: INPUT_BG,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  quizCardHovered: { backgroundColor: 'rgba(255,255,255,0.12)' },
  quizLeft: { flex: 1, marginRight: 12 },
  quizTitle: { color: '#66b3ff', fontSize: 14, fontWeight: '700', marginBottom: 4 },
  quizDesc: { color: TEXT_PRIMARY, fontSize: 12, lineHeight: 17, opacity: 0.8 },
  playBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: PURPLE_DARK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: { color: TEXT_PRIMARY, fontSize: 10, marginLeft: 2 },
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
    backgroundColor: 'rgba(42,30,114,1)',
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
    backgroundColor: '#c0399e',
    alignItems: 'center',
  },
  modalBtnDangerText: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
});
