import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { colors } from '../../theme';

interface AvatarProps {
  uri: string;
  size?: number;
  showOnline?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({ uri, size = 44, showOnline = false }) => {
  return (
    <View style={[styles.wrapper, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image source={{ uri }} style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]} />
      {showOnline && <View style={styles.onlineDot} />}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1.5,
    borderColor: colors.primaryGold,
    position: 'relative',
  },
  image: {
    backgroundColor: colors.cardBackground,
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: colors.background,
  },
});
