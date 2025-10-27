import { Platform } from 'react-native';

export const Colors = {
  // Modern Primary Colors - Professional Blue
  primary: '#2563eb', // Blue-600
  primaryDark: '#1d4ed8', // Blue-700
  primaryLight: '#3b82f6', // Blue-500
  
  // Accent Colors - Warm Orange
  accent: '#f97316', // Orange-500
  accentDark: '#ea580c', // Orange-600
  accentLight: '#fb923c', // Orange-400
  
  // Background Colors - Clean & Modern
  background: '#fafbfc', // Very light gray
  surface: '#ffffff',
  surfaceSecondary: '#f8fafc',
  
  // Text Colors - High Contrast
  textPrimary: '#0f172a', // Slate-900
  textSecondary: '#475569', // Slate-600
  textLight: '#94a3b8', // Slate-400
  
  // Success & Price Colors
  success: '#059669', // Emerald-600
  successLight: '#d1fae5', // Emerald-100
  price: '#059669',
  priceBackground: '#ecfdf5',
  
  // Border & Shadow - Platform specific
  border: '#e2e8f0', // Slate-200
  borderLight: '#f1f5f9', // Slate-100
  shadow: Platform.OS === 'ios' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0.2)',
  shadowDark: Platform.OS === 'ios' ? 'rgba(0, 0, 0, 0.15)' : 'rgba(0, 0, 0, 0.25)',
  
  // Header Gradient
  headerStart: '#2563eb', // Blue-600
  headerEnd: '#7c3aed', // Violet-600
  
  // Card Colors
  cardBackground: '#ffffff',
  cardBorder: '#e2e8f0',
  
  // Status Colors
  warning: '#f59e0b', // Amber-500
  error: '#dc2626', // Red-600
  
  // Platform specific colors
  statusBar: Platform.OS === 'ios' ? 'light-content' : 'dark-content',
  headerBackground: Platform.OS === 'ios' ? '#2563eb' : '#1d4ed8',
};
