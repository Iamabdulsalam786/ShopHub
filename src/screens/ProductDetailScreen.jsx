import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, StatusBar, ScrollView, Platform, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';
import { getResponsiveFontSize, getSpacing, getStatusBarHeight, isIOS } from '../utils/responsive';

const ProductDetailScreen = ({ product, onBack }) => {

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={Colors.statusBar} 
        backgroundColor={Colors.headerBackground} 
        translucent={false}
      />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
      </View>
      <ScrollView style={styles.scrollView}>
        <Image source={{ uri: product.image }} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>
              ⭐ {product.rating?.rate || 0} ({product.rating?.count || 0} reviews)
            </Text>
          </View>
          
          <Text style={styles.category}>Category: {product.category}</Text>
          
          <Text style={styles.description}>
            {product.description || 'No description available for this product.'}
          </Text>
        </View>
      </ScrollView>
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
  },
  backButton: {
    padding: getSpacing(8),
  },
  backButtonText: {
    color: 'white',
    fontSize: getResponsiveFontSize(16),
    fontWeight: '600',
  },
  headerTitle: {
    color: 'white',
    fontSize: getResponsiveFontSize(18),
    fontWeight: 'bold',
    marginLeft: getSpacing(16),
  },
  scrollView: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: getSpacing(300),
    resizeMode: 'cover',
  },
  content: {
    padding: getSpacing(20),
  },
  title: {
    fontSize: getResponsiveFontSize(24),
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: getSpacing(12),
    lineHeight: getResponsiveFontSize(30),
  },
  price: {
    fontSize: getResponsiveFontSize(28),
    color: Colors.price,
    fontWeight: 'bold',
    marginBottom: getSpacing(12),
  },
  ratingContainer: {
    marginBottom: getSpacing(12),
  },
  rating: {
    fontSize: getResponsiveFontSize(16),
    color: Colors.accent,
    fontWeight: '600',
  },
  category: {
    fontSize: getResponsiveFontSize(16),
    color: Colors.textSecondary,
    marginBottom: getSpacing(16),
    textTransform: 'capitalize',
  },
  description: {
    fontSize: getResponsiveFontSize(16),
    color: Colors.textSecondary,
    lineHeight: getResponsiveFontSize(24),
  },
});

export default ProductDetailScreen;
