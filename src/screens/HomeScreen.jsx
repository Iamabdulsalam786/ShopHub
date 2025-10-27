import React, { useState, useCallback } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { Colors } from '../constants/colors';
import Header from '../components/Header';
import SimpleSearchBar from '../components/SimpleSearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductList from '../components/ProductList';

const HomeScreen = ({ onProductPress, onFavoritesPress, favoritesCount = 0 }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleProductPress = useCallback((product) => {
    if (onProductPress) {
      onProductPress(product);
    }
  }, [onProductPress]);

  const handleSearch = useCallback((text) => {
    setSearchText(text);
  }, []);

  const handleCategoryChange = useCallback((category) => {
    setSelectedCategory(category);
  }, []);

  return (
    <View style={styles.container}>
      <Header 
        title="ShopHub" 
        subtitle="Discover amazing products"
        onFavoritesPress={onFavoritesPress}
        favoritesCount={favoritesCount}
      />
      <SimpleSearchBar 
        onSearch={handleSearch}
        placeholder="Search products..."
      />
      <CategoryFilter 
        onCategoryChange={handleCategoryChange}
        selectedCategory={selectedCategory}
      />
      <ProductList 
        onProductPress={handleProductPress}
        searchText={searchText}
        selectedCategory={selectedCategory}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default HomeScreen;
