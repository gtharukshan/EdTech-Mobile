import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Send, UserCheck, MessageSquare, Paperclip } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassInput } from '../../src/components/input/GlassInput';
import { Avatar } from '../../src/components/common/Avatar';
import { Badge } from '../../src/components/common/Badge';
import { useTheme } from '../../src/store/useThemeStore';

export default function TeacherChatScreen() {
  const router = useRouter();
  const [inputText, setInputText] = useState('');
  const { colors } = useTheme();

  const [chatLog, setChatLog] = useState([
    { id: '1', sender: 'teacher', text: 'Ayubowan Kavindu! How are your Combined Maths integration past papers coming along?', time: '10:14 AM' },
    { id: '2', sender: 'user', text: 'Sir, I have a doubt regarding Chapter 04 integration by parts question 12.', time: '10:16 AM' },
    { id: '3', sender: 'teacher', text: 'Send me a photo or formula sketch, I will review it before evening lecture!', time: '10:18 AM' },
  ]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    setChatLog((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: 'user', text: inputText, time: 'Just now' },
    ]);
    setInputText('');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Teacher Direct Chat" subtitle="Direct Q&A with Campus Subject Masters" onBack={() => router.back()} />

      {/* Teacher Profile Banner */}
      <View style={[styles.teacherBanner, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Avatar uri="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400" size={44} showOnline />
        <View style={styles.teacherMetaCol}>
          <Text style={[styles.teacherName, { color: colors.text }]}>Prof. K. Liyanage</Text>
          <Text style={[styles.teacherSub, { color: colors.textSecondary }]}>Combined Maths Head Master • Hatton Campus</Text>
        </View>
        <Badge label="ONLINE" variant="emerald" />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView contentContainerStyle={styles.chatContent} style={{ flex: 1 }}>
          {chatLog.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <View key={msg.id} style={[styles.msgWrapper, isUser ? styles.userAlign : styles.teacherAlign]}>
                <View
                  style={[
                    styles.msgBubble,
                    isUser
                      ? [styles.userBubble, { backgroundColor: colors.primary }]
                      : [styles.teacherBubble, { backgroundColor: colors.card, borderColor: colors.border }],
                  ]}
                >
                  <Text style={[styles.msgText, isUser ? styles.userText : [styles.teacherText, { color: colors.text }]]}>
                    {msg.text}
                  </Text>
                  <Text style={[styles.timeText, isUser ? styles.userTime : [styles.teacherTime, { color: colors.textSecondary }]]}>
                    {msg.time}
                  </Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Input Bar */}
        <View style={[styles.inputBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <GlassInput placeholder="Type your doubt to Prof. Liyanage..." value={inputText} onChangeText={setInputText} />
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
  teacherBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  teacherMetaCol: {
    marginLeft: 12,
    flex: 1,
  },
  teacherName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  teacherSub: {
    fontSize: 10,
    marginTop: 2,
  },
  chatContent: {
    padding: 20,
  },
  msgWrapper: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  userAlign: {
    justifyContent: 'flex-end',
  },
  teacherAlign: {
    justifyContent: 'flex-start',
  },
  msgBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  teacherBubble: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  msgText: {
    fontSize: typography.sizes.sm,
  },
  userText: {
    color: '#FFFFFF',
  },
  teacherText: {},
  timeText: {
    fontSize: 9,
    marginTop: 4,
    textAlign: 'right',
  },
  userTime: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  teacherTime: {},
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
