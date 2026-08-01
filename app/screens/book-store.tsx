import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Heart, Star, ShoppingCart } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { SearchBar } from '../../src/components/input/SearchBar';
import { GoldButton } from '../../src/components/common/GoldButton';
import { mockBooks } from '../../src/constants/mockData';
import { useCartStore } from '../../src/store/useCartStore';
import { useTheme } from '../../src/store/useThemeStore';

export default function BookStoreScreen() {
  const router = useRouter();
  const { cart, addToCart, toggleWishlist } = useCartStore();
  const [search, setSearch] = useState('');
  const { colors } = useTheme();

  const handleBuy = (book: any) => {
    addToCart(book);
    Alert.alert('Added to Cart', `"${book.title}" added to your study cart.`, [
      { text: 'Proceed to Checkout', onPress: () => router.push('/screens/payments') },
      { text: 'Continue Shopping', style: 'cancel' },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="A/L Science Book Store"
        subtitle="Past Papers, Formula Guides & Revision Books"
        onBack={() => router.back()}
        rightAction={
          <Pressable onPress={() => router.push('/screens/payments')} style={styles.cartBtn}>
            <ShoppingCart color={colors.primary} size={20} />
            {cart.length > 0 && <View style={[styles.cartBadge, { backgroundColor: colors.error }]} />}
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.content}>
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search A/L books, past paper packs..." />

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Revision Guides</Text>

        {mockBooks.map((book) => (
          <GlassCard key={book.id} style={styles.bookCard}>
            <View style={styles.bookRow}>
              <Image source={{ uri: book.coverImage }} style={styles.coverImage} />

              <View style={styles.bookMetaCol}>
                <View style={styles.titleRow}>
                  <Text style={[styles.bookTitle, { color: colors.text }]}>{book.title}</Text>
                  <Pressable onPress={() => toggleWishlist(book)}>
                    <Heart
                      color={book.isWishlisted ? colors.error : colors.textMuted}
                      fill={book.isWishlisted ? colors.error : 'transparent'}
                      size={18}
                    />
                  </Pressable>
                </View>
                <Text style={[styles.author, { color: colors.textSecondary }]}>{book.author}</Text>

                <View style={styles.ratingRow}>
                  <Star color={colors.warning} fill={colors.warning} size={14} />
                  <Text style={[styles.ratingText, { color: colors.textSecondary }]}>{book.rating} Rating</Text>
                </View>

                <View style={styles.priceActionRow}>
                  <Text style={[styles.price, { color: colors.primary }]}>LKR {book.priceLKR.toLocaleString()}</Text>
                  <GoldButton title="Add to Cart" onPress={() => handleBuy(book)} style={{ minWidth: 100 }} />
                </View>
              </View>
            </View>
          </GlassCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cartBtn: {
    padding: 6,
    position: 'relative',
  },
  cartBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    top: 4,
    right: 4,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 14,
  },
  bookCard: {
    marginBottom: 14,
  },
  bookRow: {
    flexDirection: 'row',
  },
  coverImage: {
    width: 80,
    height: 110,
    borderRadius: 10,
  },
  bookMetaCol: {
    marginLeft: 14,
    flex: 1,
    justifyContent: 'space-between',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bookTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    flex: 1,
    marginRight: 6,
  },
  author: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 10,
    marginLeft: 4,
  },
  priceActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  price: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
});
