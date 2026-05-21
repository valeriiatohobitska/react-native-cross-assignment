import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Category } from '../data/products';
import { colors, radii, spacing, typography } from '../constants/theme';

type CategoryListProps = {
  categories: Category[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function CategoryList({
  categories,
  selectedId,
  onSelect,
}: CategoryListProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}>
      {categories.map(category => {
        const isSelected = category.id === selectedId;

        return (
          <TouchableOpacity
            accessibilityRole="button"
            key={category.id}
            activeOpacity={0.8}
            onPress={() => onSelect(category.id)}
            style={[styles.chip, isSelected && styles.selectedChip]}>
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>
              {category.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.chip,
  },
  selectedChip: {
    backgroundColor: colors.primary,
  },
  label: {
    color: colors.primaryDark,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  selectedLabel: {
    color: colors.surface,
  },
});
