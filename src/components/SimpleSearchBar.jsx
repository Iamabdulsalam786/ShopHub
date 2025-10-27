import React, { useState, useEffect, useCallback } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { getResponsiveFontSize, getSpacing, isIOS } from '../utils/responsive';

const SimpleSearchBar = ({ onSearch, placeholder = "Search products..." }) => {
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedSearchText);
    }
  }, [debouncedSearchText, onSearch]);

  const handleTextChange = useCallback((text) => {
    setSearchText(text);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.searchIcon}>🔍</Text>
      <TextInput
        style={styles.input}
        value={searchText}
        onChangeText={handleTextChange}
        placeholder={placeholder}
        placeholderTextColor={Colors.textSecondary}
        returnKeyType="search"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: getSpacing(12),
    paddingHorizontal: getSpacing(16),
    paddingVertical: getSpacing(12),
    marginHorizontal: getSpacing(16),
    marginVertical: getSpacing(8),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: isIOS ? 2 : 1 },
    shadowOpacity: isIOS ? 0.08 : 0.12,
    shadowRadius: isIOS ? 8 : 4,
    elevation: isIOS ? 0 : 3,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  searchIcon: {
    fontSize: getResponsiveFontSize(18),
    marginRight: getSpacing(8),
    color: Colors.textSecondary,
  },
  input: {
    flex: 1,
    fontSize: getResponsiveFontSize(16),
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
});

export default SimpleSearchBar;
