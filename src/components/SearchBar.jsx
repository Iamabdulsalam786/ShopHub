import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Colors } from '../constants/colors';
import { getResponsiveFontSize, getSpacing, isIOS } from '../utils/responsive';

const SearchBar = ({ onSearch, onClear, placeholder = "Search products..." }) => {
  const [searchText, setSearchText] = useState('');

  const handleSearch = (text) => {
    setSearchText(text);
    onSearch(text);
  };

  const handleClear = () => {
    setSearchText('');
    onClear();
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          value={searchText}
          onChangeText={handleSearch}
          placeholder={placeholder}
          placeholderTextColor={Colors.textSecondary}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {searchText.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: getSpacing(16),
    paddingVertical: getSpacing(12),
    backgroundColor: Colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: getSpacing(12),
    paddingHorizontal: getSpacing(16),
    paddingVertical: getSpacing(12),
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
    ...Platform.select({
      ios: {
        paddingVertical: getSpacing(4),
      },
    }),
  },
  clearButton: {
    padding: getSpacing(4),
    marginLeft: getSpacing(8),
  },
  clearIcon: {
    fontSize: getResponsiveFontSize(16),
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});

export default SearchBar;
