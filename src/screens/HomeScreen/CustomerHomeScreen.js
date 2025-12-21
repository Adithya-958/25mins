import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Text,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCategory, setShops } from '../../redux/slices/shopsSlice';

export default function CustomerHomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const { categories, selectedCategory, shops } = useSelector(
    (state) => state.shops
  );
  const { items } = useSelector((state) => state.cart);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    // Load shops from Firebase or API
    // For now, mock data
    const mockShops = [
      { id: '1', name: 'Apollo Pharmacy', category: 'Medical', rating: 4.8 },
      { id: '2', name: 'Stationary Hub', category: 'Stationery', rating: 4.5 },
      { id: '3', name: 'Oil Express', category: 'Oil', rating: 4.7 },
      { id: '4', name: 'Flour Mills', category: 'Flour', rating: 4.6 },
      { id: '5', name: 'Snack Zone', category: 'Snacks', rating: 4.9 },
      { id: '6', name: 'Dairy Fresh', category: 'Dairy', rating: 4.8 },
    ];
    dispatch(setShops(mockShops));
  }, []);

  const filteredShops = selectedCategory
    ? shops.filter((shop) => shop.category === selectedCategory)
    : shops;

  const searchFilteredShops = filteredShops.filter(
    (shop) =>
      shop.name.toLowerCase().includes(searchText.toLowerCase()) ||
      shop.category.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        selectedCategory === item.name && styles.categoryChipSelected,
      ]}
      onPress={() =>
        dispatch(
          setSelectedCategory(
            selectedCategory === item.name ? null : item.name
          )
        )
      }
    >
      <Text style={styles.categoryEmoji}>{item.icon}</Text>
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item.name && styles.categoryTextSelected,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderShop = ({ item }) => (
    <TouchableOpacity
      style={styles.shopCard}
      onPress={() =>
        navigation.navigate('ShopDetail', {
          shopId: item.id,
          shopName: item.name,
          category: item.category,
        })
      }
    >
      <View style={styles.shopHeader}>
        <Text style={styles.shopName}>{item.name}</Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {item.rating}</Text>
        </View>
      </View>
      <Text style={styles.shopCategory}>{item.category}</Text>
      <Text style={styles.shopDelivery}>🚚 20 min delivery</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello 👋</Text>
        <Text style={styles.subGreeting}>Order from your favorite shops</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search shops or categories..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCategory}
        contentContainerStyle={styles.categoriesContainer}
      />

      <View style={styles.shopsHeader}>
        <Text style={styles.shopsTitle}>Available Shops</Text>
        {items.length > 0 && (
          <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{items.length}</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={searchFilteredShops}
        keyExtractor={(item) => item.id}
        renderItem={renderShop}
        contentContainerStyle={styles.shopsContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    color: '#666',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
    fontSize: 14,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 10,
  },
  categoryChipSelected: {
    backgroundColor: '#FF6B6B',
  },
  categoryEmoji: {
    fontSize: 16,
    marginRight: 4,
  },
  categoryText: {
    fontSize: 12,
    color: '#333',
  },
  categoryTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  shopsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  shopsTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cartBadge: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  shopsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  shopCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  shopHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  shopName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  ratingBadge: {
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
  },
  shopCategory: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  shopDelivery: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: '500',
  },
});
