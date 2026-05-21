import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ListRenderItemInfo,
  StatusBar,
  StyleSheet,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { AppHeader } from './src/components/AppHeader';
import { CategoryList } from './src/components/CategoryList';
import { ProductCard } from './src/components/ProductCard';
import { PromoBanner } from './src/components/PromoBanner';
import { SearchField } from './src/components/SearchField';
import { SectionHeader } from './src/components/SectionHeader';
import { colors, spacing } from './src/constants/theme';
import { Product, categories, products } from './src/data/products';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);

  const columns = width >= 760 ? 3 : width >= 420 ? 2 : 1;
  const horizontalPadding = width >= 760 ? spacing.xxl : spacing.lg;
  const cardGap = spacing.md;
  const cardWidth =
    (width - horizontalPadding * 2 - cardGap * (columns - 1)) / columns;

  const visibleProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return products;
    }

    const category = categories.find(item => item.id === selectedCategory);
    return products.filter(product => product.category === category?.title);
  }, [selectedCategory]);

  const renderProduct = ({ item }: ListRenderItemInfo<Product>) => (
    <View
      style={[
        styles.cardSlot,
        {
          width: cardWidth,
        },
      ]}>
      <ProductCard product={item} width={cardWidth} />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        key={columns}
        data={visibleProducts}
        numColumns={columns}
        columnWrapperStyle={columns > 1 ? styles.productRow : undefined}
        keyExtractor={item => item.id}
        renderItem={renderProduct}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingLeft: horizontalPadding,
            paddingRight: horizontalPadding,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        ListHeaderComponent={
          <View style={styles.headerContent}>
            <AppHeader title="Home Studio" subtitle="Furniture store" />
            <SearchField placeholder="Search sofa, lamp, table..." />
            <PromoBanner
              title="Create your calm corner"
              description="Selected pieces for a warm, practical living room."
              imageUrl="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80"
            />
            <SectionHeader title="Categories" actionLabel="See all" />
            <CategoryList
              categories={categories}
              selectedId={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <SectionHeader title="Popular products" actionLabel="4 items" />
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: spacing.lg,
  },
  headerContent: {
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  cardSlot: {
    marginBottom: spacing.md,
  },
  productRow: {
    gap: spacing.md,
  },
});

export default App;
