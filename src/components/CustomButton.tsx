import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors, radii, spacing, typography } from '../constants/theme';

type CustomButtonProps = {
  title: string;
  icon?: string;
  onPress?: () => void;
};

export function CustomButton({ title, icon, onPress }: CustomButtonProps) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.button}>
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.sm,
    backgroundColor: colors.primary,
  },
  icon: {
    color: colors.surface,
    fontSize: typography.body,
    fontWeight: '800',
  },
  title: {
    color: colors.surface,
    fontSize: typography.caption,
    fontWeight: '800',
  },
});
