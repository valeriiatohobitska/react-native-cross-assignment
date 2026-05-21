import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../constants/theme';

type RatingBadgeProps = {
  value: number;
};

export function RatingBadge({ value }: RatingBadgeProps) {
  return (
    <View style={styles.badge}>
      <Text style={styles.star}>★</Text>
      <Text style={styles.value}>{value.toFixed(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    backgroundColor: colors.surface,
  },
  star: {
    color: colors.rating,
    fontSize: typography.caption,
  },
  value: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: '700',
  },
});
