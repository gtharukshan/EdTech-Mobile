import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Sparkles, Send, Camera, Bookmark, Trash2, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { GlassInput } from '../../src/components/input/GlassInput';
import { Badge } from '../../src/components/common/Badge';
import { useAIStore } from '../../src/store/useAIStore';
import { mockAIPrompts } from '../../src/constants/mockData';
import { SubjectId } from '../../src/types';
import { useTheme } from '../../src/store/useThemeStore';

export default function AITutorScreen() {
  const { messages, isThinking, sendMessage, clearHistory, bookmarkSolution } = useAIStore();
  const [inputQuery, setInputQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('combined-maths');
  const { colors } = useTheme();

  const handleSend = async () => {
    if (!inputQuery.trim()) return;
    const queryText = inputQuery;
    setInputQuery('');
    await sendMessage(queryText, selectedSubject);
  };

  const handleCameraScan = () => {
    Alert.alert('Camera Math Scanner', 'Scanning Sri Lanka A/L Past Paper question via OCR camera...', [
      { text: 'Simulate OCR Question Scan', onPress: () => sendMessage('Solve: ∫ x e^(2x) dx for A/L Pure Maths', 'combined-maths') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="SciEnce AI Problem Solver"
        subtitle="Gemini 1.5 Pro Physics, Chemistry & Maths Solver"
        rightAction={
          <Pressable onPress={clearHistory} style={styles.clearBtn}>
            <Trash2 color={colors.textSecondary} size={18} />
          </Pressable>
        }
      />

      {/* Subject Filter Pills */}
      <View style={styles.subjectPillsRow}>
        {[
          { id: 'combined-maths', label: 'Maths Solver' },
          { id: 'physics', label: 'Physics Solver' },
          { id: 'chemistry', label: 'Chemistry Solver' },
          { id: 'biology', label: 'Biology AI' },
        ].map((sub) => (
          <Pressable
            key={sub.id}
            onPress={() => setSelectedSubject(sub.id as SubjectId)}
            style={[
              styles.pillBtn,
              { backgroundColor: colors.card, borderColor: colors.border },
              selectedSubject === sub.id && { backgroundColor: colors.primary, borderColor: colors.primary },
            ]}
          >
            <Text
              style={[
                styles.pillText,
                { color: colors.textSecondary },
                selectedSubject === sub.id && { color: '#FFFFFF', fontWeight: typography.weights.bold },
              ]}
            >
              {sub.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Suggested Prompt Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.promptsRow}>
        {mockAIPrompts.map((promptText, idx) => (
          <Pressable
            key={idx}
            onPress={() => sendMessage(promptText, selectedSubject)}
            style={[styles.promptChip, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Sparkles color={colors.primary} size={12} style={{ marginRight: 4 }} />
            <Text style={[styles.promptText, { color: colors.textSecondary }]}>{promptText}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Chat Messages Log */}
        <ScrollView contentContainerStyle={styles.messagesContent} style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <View key={msg.id} style={[styles.msgContainer, isUser ? styles.userMsgAlign : styles.aiMsgAlign]}>
                <View
                  style={[
                    styles.msgBubble,
                    isUser
                      ? [styles.userBubble, { backgroundColor: colors.primary }]
                      : [styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.border }],
                  ]}
                >
                  {!isUser && (
                    <View style={styles.aiBadgeRow}>
                      <Sparkles color={colors.primary} size={14} />
                      <Text style={[styles.aiBadgeLabel, { color: colors.primary }]}>SciEnce AI Engine</Text>
                    </View>
                  )}

                  <Text style={[styles.msgText, isUser ? styles.userText : [styles.aiText, { color: colors.text }]]}>
                    {msg.text}
                  </Text>

                  {msg.solution && (
                    <View style={[styles.solutionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                      <Text style={[styles.stepTitle, { color: colors.primary }]}>Step-By-Step Solution:</Text>
                      {msg.solution.stepByStep.map((step: string, sIdx: number) => (
                        <Text key={sIdx} style={[styles.stepText, { color: colors.textSecondary }]}>
                          • {step}
                        </Text>
                      ))}

                      {msg.solution.finalAnswer && (
                        <View style={[styles.finalAnsBox, { backgroundColor: `${colors.primary}18`, borderColor: colors.primary }]}>
                          <Text style={[styles.finalAnsLabel, { color: colors.primary }]}>FINAL ANSWER:</Text>
                          <Text style={[styles.finalAnsValue, { color: colors.text }]}>{msg.solution.finalAnswer}</Text>
                        </View>
                      )}

                      <Pressable
                        onPress={() => msg.solution && bookmarkSolution(msg.solution)}
                        style={[styles.bookmarkBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
                      >
                        <Bookmark color={colors.primary} size={14} />
                        <Text style={[styles.bookmarkText, { color: colors.primary }]}>Save to Vault</Text>
                      </Pressable>
                    </View>
                  )}
                </View>
              </View>
            );
          })}

          {isThinking && (
            <View style={styles.aiMsgAlign}>
              <View style={[styles.msgBubble, styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.thinkingRow}>
                  <ActivityIndicator color={colors.primary} size="small" />
                  <Text style={[styles.thinkingText, { color: colors.primary }]}>SciEnce AI analyzing problem physics & math...</Text>
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input Bar */}
        <View style={[styles.inputBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
          <Pressable onPress={handleCameraScan} style={[styles.cameraBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Camera color={colors.primary} size={20} />
          </Pressable>

          <View style={{ flex: 1, marginHorizontal: 8 }}>
            <GlassInput
              placeholder="Ask any A/L Physics, Chemistry or Maths question..."
              value={inputQuery}
              onChangeText={setInputQuery}
            />
          </View>

          <Pressable onPress={handleSend} style={[styles.sendBtn, { backgroundColor: colors.primary }]}>
            <Send color="#FFFFFF" size={18} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  clearBtn: {
    padding: 6,
  },
  subjectPillsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  pillBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  pillText: {
    fontSize: 10,
    fontWeight: typography.weights.semibold,
  },
  promptsRow: {
    paddingHorizontal: 20,
    marginVertical: 10,
    maxHeight: 36,
  },
  promptChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  promptText: {
    fontSize: 10,
  },
  messagesContent: {
    padding: 20,
    paddingBottom: 20,
  },
  msgContainer: {
    marginBottom: 16,
    flexDirection: 'row',
  },
  userMsgAlign: {
    justifyContent: 'flex-end',
  },
  aiMsgAlign: {
    justifyContent: 'flex-start',
  },
  msgBubble: {
    maxWidth: '85%',
    borderRadius: 18,
    padding: 14,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  aiBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  aiBadgeLabel: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
    marginLeft: 6,
  },
  msgText: {
    fontSize: typography.sizes.sm,
    lineHeight: 20,
  },
  userText: {
    color: '#FFFFFF',
    fontWeight: typography.weights.medium,
  },
  aiText: {
    fontWeight: typography.weights.regular,
  },
  solutionBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  stepTitle: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    marginBottom: 6,
  },
  stepText: {
    fontSize: typography.sizes.xs,
    marginBottom: 4,
  },
  finalAnsBox: {
    marginTop: 8,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  finalAnsLabel: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  finalAnsValue: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.heavy,
    marginTop: 2,
  },
  bookmarkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  bookmarkText: {
    fontSize: 10,
    fontWeight: typography.weights.semibold,
    marginLeft: 6,
  },
  thinkingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thinkingText: {
    fontSize: typography.sizes.xs,
    marginLeft: 10,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  cameraBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
