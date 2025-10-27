# ShopHub - React Native E-commerce App

A modern React Native application for browsing and managing product favorites with a clean, responsive design.

## Features

- **Product Catalog**: Browse products from FakeStore API with images, titles, and prices
- **Smart Search**: Real-time search functionality to find products by name
- **Category Filtering**: Filter products by categories (All, Electronics, Jewelry, Men's Clothing, Women's Clothing)
- **Favorites System**: Save favorite products with local persistence using AsyncStorage
- **Product Details**: Detailed view with full descriptions and high-quality images
- **Responsive Design**: Optimized for both Android and iOS devices

## Screenshots

The app features a clean interface with:
- Header with brand name and favorites counter
- Search bar for quick product finding
- Category filter tabs
- Product grid with heart icons for favorites
- Detailed product view with descriptions

## Tech Stack

- **React Native** 0.73+
- **JavaScript** (ES6+)
- **React Hooks** (useState, useEffect, useCallback, useMemo)
- **AsyncStorage** for local data persistence
- **FakeStore API** for product data

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx
│   ├── ProductCard.jsx
│   ├── ProductList.jsx
│   ├── CategoryFilter.jsx
│   └── SimpleSearchBar.jsx
├── screens/            # Main app screens
│   ├── HomeScreen.jsx
│   ├── ProductDetailScreen.jsx
│   └── FavoritesScreen.jsx
├── services/           # API and data services
│   ├── api.js
│   └── favoritesService.js
├── hooks/             # Custom React hooks
│   └── useFavorites.js
├── utils/             # Utility functions
│   ├── responsive.js
│   └── simpleSearch.js
└── constants/         # App constants
    └── colors.js
```

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Iamabdulsalam786/ShopHub.git
   cd ShopHub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Run the application**

   **For Android:**
   ```bash
   npx react-native run-android
   ```

   **For iOS:**
   ```bash
   npx react-native run-ios
   ```

## Development

### Running in Development Mode

Start the Metro bundler:
```bash
npx react-native start
```

Then run the app on your preferred platform:
```bash
# Android
npx react-native run-android

# iOS
npx react-native run-ios
```

### Building Release APK

To build a release APK for Android:

```bash
cd android
./gradlew assembleRelease
```

The APK will be generated at:
`android/app/build/outputs/apk/release/app-release.apk`

## Key Features Implementation

### Product Listing
- Fetches data from FakeStore API
- Displays products in a responsive grid layout
- Shows product images, titles, and prices

### Search Functionality
- Real-time search as user types
- Searches through product titles
- Instant results without API calls

### Category Filtering
- Dynamic category loading from API
- Smooth category switching
- Cached results for better performance

### Favorites System
- Heart icon toggle on product cards
- Local storage using AsyncStorage
- Persistent across app sessions
- Dedicated favorites screen

### Responsive Design
- Adaptive layouts for different screen sizes
- Platform-specific styling (iOS/Android)
- Optimized touch targets and spacing

## API Integration

The app integrates with [FakeStore API](https://fakestoreapi.com/) for:
- Product data fetching
- Category information
- Product images and details

## Performance Optimizations

- **Memoization**: Used useMemo and useCallback for expensive operations
- **Caching**: Product data cached to reduce API calls
- **Lazy Loading**: Components loaded only when needed
- **Image Optimization**: Efficient image loading and caching

## Code Quality

- **Functional Components**: All components use modern React patterns
- **Custom Hooks**: Reusable logic extracted into custom hooks
- **Error Handling**: Comprehensive error handling throughout the app
- **Type Safety**: Consistent prop validation and error boundaries
- **Clean Architecture**: Separation of concerns with proper folder structure

## Testing

The app has been tested on:
- Android devices (API 21+)
- iOS devices (iOS 12+)
- Various screen sizes and orientations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for educational purposes as part of a React Native development assignment.

## Contact

For questions or feedback, please open an issue in the repository.

---

**Note**: This app is built using React Native and requires proper development environment setup for both Android and iOS platforms.