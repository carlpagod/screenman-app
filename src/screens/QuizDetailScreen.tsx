import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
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
import { RootStackParamList } from '../navigation/AppNavigator';
import { QUIZZES } from './QuizScreen';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'QuizDetail'>;
  route: RouteProp<RootStackParamList, 'QuizDetail'>;
};

export default function QuizDetailScreen({ navigation, route }: Props) {
  const { quizId } = route.params;
  const quiz = QUIZZES.find(q => q.id === quizId);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | string)[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [textAnswer, setTextAnswer] = useState<string>('');

  if (!quiz) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ color: '#fff', textAlign: 'center', marginTop: 100 }}>Quiz not found.</Text>
      </SafeAreaView>
    );
  }

  const question = quiz.questions[currentIndex];
  const isLast = currentIndex === quiz.questions.length - 1;
  const isEnum = question.type === 'enumeration';

  const handleSelectChoice = (index: number) => {
    setSelectedChoice(index);
  };

  const handleNext = () => {
    if (!isEnum && selectedChoice === null) return;
    if (isEnum && !textAnswer.trim()) return;

    const newAnswers = [...selectedAnswers];
    newAnswers[currentIndex] = isEnum ? textAnswer.trim() : (selectedChoice as number);
    setSelectedAnswers(newAnswers);

    if (isLast) {
      const score = newAnswers.reduce<number>((acc, ans, i) => {
        const q = quiz.questions[i];
        if (!q) return acc;
        if (q.type === 'enumeration') {
          return acc + (ans ? 1 : 0); // Assume any text input is correct for now or just skip scoring
        }
        return ans === q.correctIndex ? acc + 1 : acc;
      }, 0);

      navigation.replace('QuizScore', {
        quizId,
        score,
        total: quiz.questions.length,
      });
    } else {
      setCurrentIndex(prev => prev + 1);
      const nextAns = newAnswers[currentIndex + 1];
      if (quiz.questions[currentIndex + 1]?.type === 'enumeration') {
        setTextAnswer(typeof nextAns === 'string' ? nextAns : '');
        setSelectedChoice(null);
      } else {
        setSelectedChoice(typeof nextAns === 'number' ? nextAns : null);
        setTextAnswer('');
      }
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevAns = selectedAnswers[currentIndex - 1];
      if (quiz.questions[currentIndex - 1]?.type === 'enumeration') {
        setTextAnswer(typeof prevAns === 'string' ? prevAns : '');
        setSelectedChoice(null);
      } else {
        setSelectedChoice(typeof prevAns === 'number' ? prevAns : null);
        setTextAnswer('');
      }
      setCurrentIndex(prev => prev - 1);
    }
  };

  const canProceed = isEnum ? textAnswer.trim().length > 0 : selectedChoice !== null;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1050" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {quiz.title}
        </Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Progress bar */}
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${((currentIndex + 1) / quiz.questions.length) * 100}%` },
          ]}
        />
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
          {/* Question number */}
          <Text style={styles.questionNum}>
            Question {currentIndex + 1} of {quiz.questions.length}
          </Text>

          {/* Question */}
          <View style={styles.questionCard}>
            <Text style={styles.questionText}>{question.text}</Text>
          </View>

          {/* Choices or Text Input */}
          {isEnum ? (
            <TextInput
              style={styles.textInput}
              placeholder="Answer Here"
              placeholderTextColor="#7a6fa8"
              value={textAnswer}
              onChangeText={setTextAnswer}
              multiline
              textAlignVertical="top"
            />
          ) : (
            <>
              <Text style={styles.choicesLabel}>Select one answer:</Text>
              {question.choices?.map((choice, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.choiceBtn,
                    selectedChoice === idx && styles.choiceBtnSelected,
                  ]}
                  onPress={() => handleSelectChoice(idx)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.choiceCircle, selectedChoice === idx && styles.choiceCircleSelected]}>
                    <Text style={styles.choiceLetter}>
                      {String.fromCharCode(65 + idx)}
                    </Text>
                  </View>
                  <Text style={[styles.choiceText, selectedChoice === idx && styles.choiceTextSelected]}>
                    {choice}
                  </Text>
                </TouchableOpacity>
              ))}
            </>
          )}

          <View style={{ height: 20 }} />

          {/* Navigation */}
          <View style={styles.navRow}>
            <TouchableOpacity
              style={[styles.navBtn, styles.navBtnPrev, currentIndex === 0 && styles.navBtnDisabled]}
              onPress={handlePrevious}
              disabled={currentIndex === 0}
            >
              <Text style={styles.navBtnText}>Previous</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.navBtn, styles.navBtnNext, !canProceed && styles.navBtnDisabled]}
              onPress={handleNext}
              disabled={!canProceed}
            >
              <Text style={styles.navBtnText}>{isLast ? 'Finish' : 'Next'}</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>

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

  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  progressFill: {
    height: '100%',
    backgroundColor: PURPLE_ACCENT,
    borderRadius: 2,
  },

  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20 },

  questionNum: {
    color: TEXT_MUTED,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 0.5,
  },

  questionCard: {
    backgroundColor: INPUT_BG,
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(91,63,212,0.3)',
  },
  questionText: { color: TEXT_PRIMARY, fontSize: 15, fontWeight: '600', lineHeight: 22 },

  choicesLabel: { color: TEXT_MUTED, fontSize: 12, marginBottom: 10, letterSpacing: 0.5 },

  choiceBtn: {
    backgroundColor: INPUT_BG,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(91,63,212,0.2)',
    gap: 12,
  },
  choiceBtnSelected: {
    borderColor: PURPLE_ACCENT,
    backgroundColor: 'rgba(91,63,212,0.25)',
  },
  choiceCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  choiceCircleSelected: {
    backgroundColor: PURPLE_ACCENT,
    borderColor: PURPLE_ACCENT,
  },
  choiceLetter: { color: TEXT_PRIMARY, fontSize: 13, fontWeight: '700' },
  choiceText: { color: TEXT_MUTED, fontSize: 13, flex: 1, lineHeight: 18 },
  choiceTextSelected: { color: TEXT_PRIMARY, fontWeight: '600' },

  textInput: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: TEXT_PRIMARY,
    fontSize: 15,
    minHeight: 120,
    borderWidth: 1,
    borderColor: 'rgba(91,63,212,0.2)',
  },

  navRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  navBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  navBtnPrev: { backgroundColor: INPUT_BG, borderWidth: 1, borderColor: 'rgba(91,63,212,0.3)' },
  navBtnNext: { backgroundColor: PURPLE_ACCENT },
  navBtnDisabled: { opacity: 0.4 },
  navBtnText: { color: TEXT_PRIMARY, fontSize: 14, fontWeight: '700' },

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
