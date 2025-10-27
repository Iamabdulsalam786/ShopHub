import { Dimensions, Platform, PixelRatio } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Responsive dimensions
export const getResponsiveWidth = (percentage) => {
  return (screenWidth * percentage) / 100;
};

export const getResponsiveHeight = (percentage) => {
  return (screenHeight * percentage) / 100;
};

// Font scaling
export const getResponsiveFontSize = (size) => {
  const scale = screenWidth / 375; // Base width (iPhone X)
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Platform-specific values
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

// Safe area values
export const getStatusBarHeight = () => {
  return isIOS ? 44 : 24;
};

export const getHeaderHeight = () => {
  return isIOS ? 88 : 64;
};

// Screen size categories
export const isSmallScreen = screenWidth < 375;
export const isMediumScreen = screenWidth >= 375 && screenWidth < 414;
export const isLargeScreen = screenWidth >= 414;

// Card dimensions based on screen size
export const getCardWidth = () => {
  const padding = 32; // Total horizontal padding
  const gap = 16; // Gap between cards
  const availableWidth = screenWidth - padding;
  const cardWidth = (availableWidth - gap) / 2;
  return cardWidth;
};

// Responsive spacing
export const getSpacing = (baseSpacing) => {
  if (isSmallScreen) return baseSpacing * 0.8;
  if (isLargeScreen) return baseSpacing * 1.2;
  return baseSpacing;
};
