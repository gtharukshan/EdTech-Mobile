import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { PhoneOff, Mic, MicOff, Video, VideoOff } from 'lucide-react-native';
import { colors, typography } from '../../theme';
import { TeacherContact } from '../../types';

interface CallModalProps {
  visible: boolean;
  teacher: TeacherContact | null;
  callType: 'voice' | 'video';
  onClose: () => void;
}

export const CallModal: React.FC<CallModalProps> = ({ visible, teacher, callType, onClose }) => {
  const [isMuted, setIsMuted] = React.useState(false);
  const [isVideoOff, setIsVideoOff] = React.useState(false);

  if (!teacher) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.backdrop}>
        <View style={styles.callCard}>
          <Image source={{ uri: teacher.avatar }} style={styles.avatar} />
          <Text style={styles.teacherName}>{teacher.name}</Text>
          <Text style={styles.subject}>{teacher.subject} • Consultation</Text>

          <Text style={styles.callStatus}>
            {callType === 'video' ? 'Video Calling...' : 'Connected (00:45)'}
          </Text>

          <View style={styles.controlsRow}>
            <Pressable onPress={() => setIsMuted(!isMuted)} style={styles.controlBtn}>
              {isMuted ? <MicOff color={colors.error} size={24} /> : <Mic color={colors.textPrimary} size={24} />}
            </Pressable>

            <Pressable onPress={onClose} style={[styles.controlBtn, styles.endCallBtn]}>
              <PhoneOff color="#FFF" size={26} />
            </Pressable>

            {callType === 'video' && (
              <Pressable onPress={() => setIsVideoOff(!isVideoOff)} style={styles.controlBtn}>
                {isVideoOff ? (
                  <VideoOff color={colors.error} size={24} />
                ) : (
                  <Video color={colors.textPrimary} size={24} />
                )}
              </Pressable>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(10, 11, 14, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  callCard: {
    width: '100%',
    backgroundColor: colors.cardBackground,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    padding: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: colors.primaryGold,
    marginBottom: 16,
  },
  teacherName: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  subject: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: 4,
  },
  callStatus: {
    fontSize: typography.sizes.md,
    color: colors.champagneGold,
    marginVertical: 20,
    fontWeight: typography.weights.semibold,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 10,
  },
  controlBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endCallBtn: {
    backgroundColor: colors.error,
    width: 64,
    height: 64,
    borderRadius: 32,
  },
});
