import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@favorites';

class FavoritesService {
  static async getFavorites() {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  }

  static async addToFavorites(productId) {
    try {
      const favorites = await this.getFavorites();
      if (!favorites.includes(productId)) {
        favorites.push(productId);
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding to favorites:', error);
      return false;
    }
  }

  static async removeFromFavorites(productId) {
    try {
      const favorites = await this.getFavorites();
      const updatedFavorites = favorites.filter(id => id !== productId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      return true;
    } catch (error) {
      console.error('Error removing from favorites:', error);
      return false;
    }
  }

  static async toggleFavorite(productId) {
    try {
      const favorites = await this.getFavorites();
      const isFavorite = favorites.includes(productId);
      
      if (isFavorite) {
        await this.removeFromFavorites(productId);
        return false;
      } else {
        await this.addToFavorites(productId);
        return true;
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      return false;
    }
  }

  static async isFavorite(productId) {
    try {
      const favorites = await this.getFavorites();
      return favorites.includes(productId);
    } catch (error) {
      console.error('Error checking favorite status:', error);
      return false;
    }
  }

  static async getFavoriteProducts(allProducts) {
    try {
      const favoriteIds = await this.getFavorites();
      return allProducts.filter(product => favoriteIds.includes(product.id));
    } catch (error) {
      console.error('Error getting favorite products:', error);
      return [];
    }
  }

  static async clearFavorites() {
    try {
      await AsyncStorage.removeItem(FAVORITES_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing favorites:', error);
      return false;
    }
  }
}

export default FavoritesService;
