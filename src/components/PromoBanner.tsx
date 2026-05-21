import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../constants/theme';
import { CustomButton } from './CustomButton';

type PromoBannerProps = {
  title: string;
  description: string;
  imageUrl: string;
};

export function PromoBanner({ title, description, imageUrl }: PromoBannerProps) {
  return (
    <ImageBackground
      source={{ uri: imageUrl }}
      imageStyle={styles.image}
      style={styles.banner}>
      <View style={styles.overlay}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.action}>
          <CustomButton title="Explore" icon="→" />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  banner: {
    minHeight: 164,
    overflow: 'hidden',
    borderRadius: radii.lg,
    backgroundColor: colors.text,
  },
  image: {
    borderRadius: radii.lg,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: 'rgba(31, 41, 51, 0.38)',
  },
  title: {
    maxWidth: 260,
    color: colors.surface,
    fontSize: typography.title,
    fontWeight: '900',
  },
  description: {
    maxWidth: 260,
    color: colors.surface,
    fontSize: typography.caption,
    lineHeight: 19,
    marginTop: spacing.sm,
  },
  action: {
    width: 132,
    marginTop: spacing.lg,
  },
});
