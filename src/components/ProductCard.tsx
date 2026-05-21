import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Product } from '../data/products';
import { colors, radii, shadows, spacing, typography } from '../constants/theme';
import { CustomButton } from './CustomButton';
import { RatingBadge } from './RatingBadge';

type ProductCardProps = {
  product: Product;
  width: number;
};

export function ProductCard({ product, width }: ProductCardProps) {
  return (
    <View style={[styles.card, { width }]}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.imageUrl }} style={styles.image} />
        <View style={styles.rating}>
          <RatingBadge value={product.rating} />
        </View>
      </View>
      <Text numberOfLines={2} style={styles.title}>
        {product.title}
      </Text>
      <Text style={styles.category}>{product.category}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>{product.price}</Text>
        <CustomButton title="Buy" icon="+" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows,
  },
  imageWrap: {
    aspectRatio: 1.05,
    overflow: 'hidden',
    borderRadius: radii.md,
    backgroundColor: colors.chip,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  rating: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  title: {
    minHeight: 40,
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '800',
    marginTop: spacing.md,
  },
  category: {
    color: colors.muted,
    fontSize: typography.caption,
    marginTop: spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  price: {
    color: colors.text,
    fontSize: typography.subtitle,
    fontWeight: '900',
  },
});
