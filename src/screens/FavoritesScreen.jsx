import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { Colors } from '../constants/colors';
import { getResponsiveFontSize, getSpacing, isIOS } from '../utils/responsive';
import useFavorites from '../hooks/useFavorites';
import ProductCard from '../components/ProductCard';

const FavoritesScreen = ({ onProductPress, onBack }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { 
    favoriteProducts, 
    favoritesCount, 
    toggleFavorite, 
    isFavorite,
    loading: favoritesLoading,
    error: favoritesError 
  } = useFavorites(allProducts);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://fakestoreapi.com/products');
      const fetchedProducts = await response.json();
      setAllProducts(fetchedProducts);
    } catch (err) {
      setError(err.message);
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (productId) => {
    try {
      await toggleFavorite(productId);
    } catch (err) {
      console.error('Error toggling favorite:', err);
    }
  };

  const renderProduct = ({ item }) => (
    <ProductCard
      id={item.id}
      title={item.title}
      price={item.price}
      image={item.image}
      isFavorite={isFavorite(item.id)}
      onPress={() => onProductPress(item)}
      onToggleFavorite={handleToggleFavorite}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>💔</Text>
      <Text style={styles.emptyTitle}>No Favorites Yet</Text>
      <Text style={styles.emptySubtitle}>
        Start adding products to your favorites by tapping the heart icon on any product!
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <View style={styles.headerContent}>
        <Text style={styles.headerTitle}>My Favorites</Text>
        <Text style={styles.headerSubtitle}>
          {favoritesCount} {favoritesCount === 1 ? 'item' : 'items'}
        </Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  if (loading || favoritesLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar 
          barStyle={Colors.statusBar} 
          backgroundColor={Colors.headerBackground} 
          translucent={false}
        />
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading favorites...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || favoritesError) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar 
          barStyle={Colors.statusBar} 
          backgroundColor={Colors.headerBackground} 
          translucent={false}
        />
        {renderHeader()}
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error || favoritesError}</Text>
          <TouchableOpacity onPress={loadProducts} style={styles.retryButton}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={Colors.statusBar} 
        backgroundColor={Colors.headerBackground} 
        translucent={false}
      />
      
      {renderHeader()}
      
      {favoritesCount === 0 ? (
        renderEmptyState()
      ) : (
        <View style={styles.content}>
          <FlatList
            data={favoriteProducts}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            columnWrapperStyle={styles.row}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            style={styles.flatList}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.headerBackground,
    paddingHorizontal: getSpacing(16),
    paddingVertical: getSpacing(12),
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    minHeight: getSpacing(60),
  },
  backButton: {
    padding: getSpacing(8),
    marginRight: getSpacing(8),
  },
  backButtonText: {
    color: 'white',
    fontSize: getResponsiveFontSize(16),
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: getResponsiveFontSize(20),
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: getResponsiveFontSize(14),
    marginTop: getSpacing(2),
    textAlign: 'center',
  },
  headerRight: {
    width: getSpacing(60), // Same width as back button for centering
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: getResponsiveFontSize(16),
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: getSpacing(20),
  },
  errorText: {
    fontSize: getResponsiveFontSize(16),
    color: Colors.error,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: getSpacing(40),
  },
  emptyIcon: {
    fontSize: getResponsiveFontSize(64),
    marginBottom: getSpacing(20),
  },
  emptyTitle: {
    fontSize: getResponsiveFontSize(24),
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: getSpacing(12),
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: getResponsiveFontSize(16),
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: getResponsiveFontSize(24),
  },
  content: {
    flex: 1,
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
  retryButton: {
    marginTop: getSpacing(16),
    paddingHorizontal: getSpacing(20),
    paddingVertical: getSpacing(10),
    backgroundColor: Colors.primary,
    borderRadius: getSpacing(8),
  },
  retryText: {
    fontSize: getResponsiveFontSize(16),
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default FavoritesScreen;
