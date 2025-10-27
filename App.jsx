import React, { useState, useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Colors } from './src/constants/colors';
import Header from './src/components/Header';
import HomeScreen from './src/screens/HomeScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import useFavorites from './src/hooks/useFavorites';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { favoritesCount } = useFavorites([]);

  const handleProductPress = useCallback((product) => {
    setSelectedProduct(product);
    setCurrentScreen('detail');
  }, []);

  const handleBackPress = useCallback(() => {
    setCurrentScreen('home');
    setSelectedProduct(null);
  }, []);

  const handleFavoritesPress = useCallback(() => {
    setCurrentScreen('favorites');
  }, []);

  const handleFavoritesBackPress = useCallback(() => {
    setCurrentScreen('home');
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={Colors.statusBar} 
        backgroundColor={Colors.headerBackground} 
        translucent={false}
      />
      
      {currentScreen === 'detail' && selectedProduct ? (
        <ProductDetailScreen 
          product={selectedProduct} 
          onBack={handleBackPress}
        />
      ) : currentScreen === 'favorites' ? (
        <FavoritesScreen 
          onProductPress={handleProductPress}
          onBack={handleFavoritesBackPress}
        />
      ) : (
        <HomeScreen 
          onProductPress={handleProductPress}
          onFavoritesPress={handleFavoritesPress}
          favoritesCount={favoritesCount}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default App;