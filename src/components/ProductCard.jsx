import React, { useCallback, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Platform, ActivityIndicator } from 'react-native';
import { Colors } from '../constants/colors';
import { getCardWidth, getResponsiveFontSize, getSpacing, isIOS } from '../utils/responsive';

const ProductCard = ({ 
  id, 
  title, 
  price, 
  image, 
  onPress, 
  isFavorite = false, 
  onToggleFavorite 
}) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const handleFavoritePress = useCallback((event) => {
    event.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(id);
    }
  }, [id, onToggleFavorite]);

  const handleImageLoad = useCallback(() => {
    setImageLoading(false);
    setImageError(false);
  }, []);

  const handleImageError = useCallback(() => {
    setImageLoading(false);
    setImageError(true);
  }, []);

  return (
    <TouchableOpacity style={[styles.card, { width: getCardWidth() }]} onPress={onPress}>
      <View style={styles.imageContainer}>
        {imageLoading && (
          <View style={styles.imagePlaceholder}>
            <ActivityIndicator size="small" color={Colors.primary} />
          </View>
        )}
        {!imageError ? (
          <Image 
            source={{ uri: image }} 
            style={styles.image}
            onLoad={handleImageLoad}
            onError={handleImageError}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imageError}>
            <Text style={styles.errorText}>📷</Text>
          </View>
        )}
        <View style={styles.imageOverlay} />
        
        <TouchableOpacity 
          style={styles.favoriteButton} 
          onPress={handleFavoritePress}
          activeOpacity={0.7}
        >
          <View style={[
            styles.heartContainer,
            isFavorite && styles.heartContainerActive
          ]}>
            <Text style={[
              styles.heartIcon,
              isFavorite && styles.heartIconActive
            ]}>
              {isFavorite ? '❤️' : '🤍'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${price.toFixed(2)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: getSpacing(16),
    margin: getSpacing(8),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: isIOS ? 6 : 4 },
    shadowOpacity: isIOS ? 0.12 : 0.15,
    shadowRadius: isIOS ? 12 : 8,
    elevation: isIOS ? 0 : 6,
    overflow: 'hidden',
    borderWidth: isIOS ? 0 : 1,
    borderColor: Colors.borderLight,
  },
  imageContainer: {
    position: 'relative',
    backgroundColor: Colors.surfaceSecondary,
    height: getSpacing(160),
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  imagePlaceholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  imageError: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  errorText: {
    fontSize: getResponsiveFontSize(24),
    color: Colors.textSecondary,
  },
  content: {
    padding: getSpacing(16),
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: getResponsiveFontSize(15),
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: getResponsiveFontSize(20),
    marginBottom: getSpacing(12),
    letterSpacing: 0.2,
  },
  priceContainer: {
    alignItems: 'flex-start',
  },
  price: {
    fontSize: getResponsiveFontSize(18),
    color: Colors.price,
    fontWeight: '700',
    backgroundColor: Colors.priceBackground,
    paddingHorizontal: getSpacing(12),
    paddingVertical: getSpacing(6),
    borderRadius: getSpacing(8),
    borderWidth: 1,
    borderColor: Colors.successLight,
    letterSpacing: 0.3,
  },
  favoriteButton: {
    position: 'absolute',
    top: getSpacing(8),
    right: getSpacing(8),
    zIndex: 10,
  },
  heartContainer: {
    width: getSpacing(32),
    height: getSpacing(32),
    borderRadius: getSpacing(16),
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  heartContainerActive: {
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderWidth: 1,
    borderColor: '#ff6b6b',
  },
  heartIcon: {
    fontSize: getResponsiveFontSize(16),
    textAlign: 'center',
  },
  heartIconActive: {
    fontSize: getResponsiveFontSize(18),
  },
});

export default ProductCard;
