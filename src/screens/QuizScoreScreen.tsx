import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { QUIZZES } from './QuizScreen';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'QuizScore'>;
  route: RouteProp<RootStackParamList, 'QuizScore'>;
};

export default function QuizScoreScreen({ navigation, route }: Props) {
  const { quizId, score, total } = route.params;
  const quiz = QUIZZES.find(q => q.id === quizId);
  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 60;

  const getMessage = () => {
    if (percentage === 100) return 'Perfect Score! 🎉';
    if (percentage >= 80) return 'Excellent Work! 🌟';
    if (percentage >= 60) return 'Passed the Quiz! ✅';
    return 'Keep Practicing! 💪';
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1050" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {quiz?.title ?? 'Quiz Result'}
        </Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.scoreCard}>
          <Text style={styles.totalScoreLabel}>Total Score</Text>
          <Text style={styles.scoreText}>
            {score}/{total}
          </Text>
          <View style={[styles.statusBadge, passed ? styles.statusPassed : styles.statusFailed]}>
            <Text style={styles.statusText}>{passed ? 'Passed the Quiz!' : 'Keep Practicing!'}</Text>
          </View>

          <View style={styles.ringContainer}>
            <View style={[styles.ring, { borderColor: passed ? '#5b3fd4' : '#c0399e' }]}>
              <Text style={styles.ringPercent}>{percentage}%</Text>
            </View>
          </View>
        </View>

        <Text style={styles.message}>{getMessage()}</Text>
        <Text style={styles.subMessage}>
          You answered {score} out of {total} questions correctly.
        </Text>

        <TouchableOpacity
          style={styles.retakeBtn}
          onPress={() => navigation.replace('QuizDetail', { quizId })}
        >
          <Text style={styles.retakeBtnText}>Retake Quiz</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backToListBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backToListBtnText}>Back to Quizzes</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scorePill}>
        <Text style={styles.scorePillText}>{score}/{total}</Text>
      </View>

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
  headerTitle: {
    color: TEXT_PRIMARY,
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },

  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 30,
  },

  scoreCard: {
    backgroundColor: INPUT_BG,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(91,63,212,0.35)',
  },
  totalScoreLabel: { color: TEXT_MUTED, fontSize: 13, marginBottom: 4, letterSpacing: 1 },
  scoreText: {
    color: TEXT_PRIMARY,
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 10,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  statusPassed: { backgroundColor: 'rgba(91,63,212,0.4)' },
  statusFailed: { backgroundColor: 'rgba(192,57,158,0.4)' },
  statusText: { color: TEXT_PRIMARY, fontSize: 13, fontWeight: '700' },

  ringContainer: { alignItems: 'center', justifyContent: 'center' },
  ring: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  ringPercent: { color: TEXT_PRIMARY, fontSize: 18, fontWeight: '800' },

  message: {
    color: TEXT_PRIMARY,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  subMessage: {
    color: TEXT_MUTED,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },

  retakeBtn: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: PURPLE_ACCENT,
    alignItems: 'center',
    marginBottom: 12,
  },
  retakeBtnText: { color: TEXT_PRIMARY, fontSize: 16, fontWeight: '700' },

  backToListBtn: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: INPUT_BG,
    borderWidth: 1,
    borderColor: 'rgba(148, 62, 228, 0.3)',
    alignItems: 'center',
  },
  backToListBtnText: { color: TEXT_MUTED, fontSize: 16, fontWeight: '700' },

  scorePill: {
    position: 'absolute',
    bottom: 100,
    left: 24,
    backgroundColor: 'rgba(10,8,50,0.7)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  scorePillText: { color: TEXT_MUTED, fontSize: 13, fontWeight: '600' },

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
