import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';
import { getResponsiveFontSize, getSpacing, getStatusBarHeight, isIOS } from '../utils/responsive';

const Header = ({ title, subtitle, onFavoritesPress, favoritesCount = 0 }) => {
  return (
    <View style={styles.container}>
      <View style={styles.statusBar} />
      <View style={styles.headerContent}>
        <View style={styles.brandSection}>
          <Text style={styles.brandName}>{title}</Text>
          {subtitle && <Text style={styles.tagline}>{subtitle}</Text>}
        </View>
        
        <View style={styles.rightSection}>
          <TouchableOpacity 
            style={styles.favoritesButton} 
            onPress={onFavoritesPress}
            activeOpacity={0.7}
          >
            <Text style={styles.heartIcon}>❤️</Text>
            {favoritesCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {favoritesCount > 99 ? '99+' : favoritesCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.headerBackground,
    shadowColor: 'rgba(0, 0, 0, 0.08)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  statusBar: {
    height: getStatusBarHeight(),
    backgroundColor: Colors.headerBackground,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: getSpacing(24),
    paddingVertical: getSpacing(18),
    minHeight: getSpacing(72),
  },
  brandSection: {
    flex: 1,
    alignItems: 'flex-start',
    paddingRight: getSpacing(20),
  },
  brandName: {
    fontSize: getResponsiveFontSize(24),
    fontWeight: '800',
    color: 'white',
    letterSpacing: 0.8,
    marginBottom: getSpacing(2),
  },
  tagline: {
    fontSize: getResponsiveFontSize(13),
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '400',
    letterSpacing: 0.4,
    fontStyle: 'italic',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  favoritesButton: {
    padding: getSpacing(10),
    borderRadius: getSpacing(12),
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: 'rgba(255, 107, 107, 0.2)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  heartIcon: {
    fontSize: getResponsiveFontSize(20),
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#ff4757',
    borderRadius: getSpacing(10),
    minWidth: getSpacing(18),
    height: getSpacing(18),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
    shadowColor: '#ff4757',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  badgeText: {
    color: 'white',
    fontSize: getResponsiveFontSize(10),
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Header;
