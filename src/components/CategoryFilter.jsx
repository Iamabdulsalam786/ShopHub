import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Colors } from '../constants/colors';
import { getResponsiveFontSize, getSpacing, isIOS } from '../utils/responsive';
import { fetchCategories } from '../services/api';

const CategoryFilter = ({ onCategoryChange, selectedCategory = 'all' }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedCategories = await fetchCategories();
      setCategories(['all', ...fetchedCategories]); // Add 'all' option
    } catch (err) {
      setError(err.message);
      console.error('Error loading categories:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryPress = (category) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    }
  };

  const renderCategory = (category) => {
    const isSelected = selectedCategory === category;
    const displayName = category === 'all' ? 'All Products' : 
                       category.charAt(0).toUpperCase() + category.slice(1);

    return (
      <TouchableOpacity
        key={category}
        style={[
          styles.categoryButton,
          isSelected && styles.categoryButtonSelected
        ]}
        onPress={() => handleCategoryPress(category)}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.categoryText,
          isSelected && styles.categoryTextSelected
        ]}>
          {displayName}
        </Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading categories...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load categories</Text>
        <TouchableOpacity onPress={loadCategories} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        {categories.map(renderCategory)}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  scrollView: {
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: getSpacing(16),
    paddingVertical: getSpacing(12),
    alignItems: 'center',
  },
  categoryButton: {
    paddingHorizontal: getSpacing(16),
    paddingVertical: getSpacing(8),
    marginRight: getSpacing(8),
    borderRadius: getSpacing(20),
    backgroundColor: Colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
    minWidth: getSpacing(80),
    alignItems: 'center',
  },
  categoryButtonSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryText: {
    fontSize: getResponsiveFontSize(14),
    fontWeight: '500',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  categoryTextSelected: {
    color: 'white',
    fontWeight: '600',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: getSpacing(16),
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginLeft: getSpacing(8),
    fontSize: getResponsiveFontSize(14),
    color: Colors.textSecondary,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: getSpacing(16),
    backgroundColor: Colors.background,
  },
  errorText: {
    fontSize: getResponsiveFontSize(14),
    color: Colors.error,
    marginRight: getSpacing(8),
  },
  retryButton: {
    paddingHorizontal: getSpacing(12),
    paddingVertical: getSpacing(4),
    backgroundColor: Colors.primary,
    borderRadius: getSpacing(4),
  },
  retryText: {
    fontSize: getResponsiveFontSize(12),
    color: 'white',
    fontWeight: '600',
  },
});

export default CategoryFilter;