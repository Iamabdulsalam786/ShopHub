import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { Colors } from '../constants/colors';
import { getSpacing, isIOS } from '../utils/responsive';
import { searchProducts } from '../utils/simpleSearch';
import { fetchProductsByCategory } from '../services/api';
import useFavorites from '../hooks/useFavorites';
import ProductCard from './ProductCard';

const ProductList = ({ onProductPress, searchText = '', selectedCategory = 'all' }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [productsCache, setProductsCache] = useState({});

  const { 
    favorites, 
    toggleFavorite, 
    isFavorite, 
    loading: favoritesLoading 
  } = useFavorites(allProducts);

  useEffect(() => {
    loadProducts();
  }, [selectedCategory]);

  const filteredProductsMemo = useMemo(() => {
    if (allProducts.length > 0) {
      return searchProducts(allProducts, searchText);
    }
    return [];
  }, [allProducts, searchText]);

  useEffect(() => {
    setFilteredProducts(filteredProductsMemo);
  }, [filteredProductsMemo]);

  const loadProducts = useCallback(async () => {
    try {
      if (productsCache[selectedCategory]) {
        setAllProducts(productsCache[selectedCategory]);
        setFilteredProducts(productsCache[selectedCategory]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      
      let fetchedProducts;
      if (selectedCategory === 'all') {
        const response = await fetch('https://fakestoreapi.com/products');
        fetchedProducts = await response.json();
      } else {
        fetchedProducts = await fetchProductsByCategory(selectedCategory);
      }
      
      setProductsCache(prev => ({ ...prev, [selectedCategory]: fetchedProducts }));
      setAllProducts(fetchedProducts);
      setFilteredProducts(fetchedProducts);
    } catch (err) {
      setError(err.message);
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  const handleProductPress = useCallback((product) => {
    if (onProductPress) {
      onProductPress(product);
    }
  }, [onProductPress]);

  const handleToggleFavorite = useCallback(async (productId) => {
    try {
      await toggleFavorite(productId);
    } catch (err) {
      console.error('Error toggling favorite:', err);
    }
  }, [toggleFavorite]);

  const renderProduct = useCallback(({ item }) => (
    <ProductCard
      id={item.id}
      title={item.title}
      price={item.price}
      image={item.image}
      isFavorite={isFavorite(item.id)}
      onPress={() => handleProductPress(item)}
      onToggleFavorite={handleToggleFavorite}
    />
  ), [handleProductPress, handleToggleFavorite, isFavorite]);

  const keyExtractor = useCallback((item) => item.id.toString(), []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.retryText} onPress={loadProducts}>
          Tap to retry
        </Text>
      </View>
    );
  }

  if (!filteredProducts || filteredProducts.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          {searchText ? 'No products found' : 'No products available'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        style={styles.flatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flatList: {
    backgroundColor: Colors.background,
  },
  list: {
    paddingHorizontal: getSpacing(12),
    paddingVertical: getSpacing(16),
    paddingBottom: getSpacing(32),
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: getSpacing(4),
  },
  separator: {
    height: getSpacing(12),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    color: Colors.error,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default ProductList;
