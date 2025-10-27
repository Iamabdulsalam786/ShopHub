import { useState, useEffect, useCallback } from 'react';
import FavoritesService from '../services/favoritesService';

const useFavorites = (products = []) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      updateFavoritesFromProducts();
    }
  }, [products]);

  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const favoriteIds = await FavoritesService.getFavorites();
      setFavorites(favoriteIds);
    } catch (err) {
      setError(err.message);
      console.error('Error loading favorites:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateFavoritesFromProducts = useCallback(async () => {
    try {
      const favoriteProducts = await FavoritesService.getFavoriteProducts(products);
      const favoriteIds = favoriteProducts.map(product => product.id);
      setFavorites(favoriteIds);
    } catch (err) {
      console.error('Error updating favorites:', err);
    }
  }, [products]);

  const toggleFavorite = useCallback(async (productId) => {
    try {
      const newStatus = await FavoritesService.toggleFavorite(productId);
      
      setFavorites(prev => {
        if (newStatus) {
          return [...prev, productId];
        } else {
          return prev.filter(id => id !== productId);
        }
      });
      
      return newStatus;
    } catch (err) {
      setError(err.message);
      console.error('Error toggling favorite:', err);
      return false;
    }
  }, []);

  const isFavorite = useCallback((productId) => {
    return favorites.includes(productId);
  }, [favorites]);

  const getFavoriteProducts = useCallback(() => {
    return products.filter(product => favorites.includes(product.id));
  }, [products, favorites]);

  const addToFavorites = useCallback(async (productId) => {
    try {
      const success = await FavoritesService.addToFavorites(productId);
      if (success) {
        setFavorites(prev => [...prev, productId]);
      }
      return success;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, []);

  const removeFromFavorites = useCallback(async (productId) => {
    try {
      const success = await FavoritesService.removeFromFavorites(productId);
      if (success) {
        setFavorites(prev => prev.filter(id => id !== productId));
      }
      return success;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, []);

  const clearFavorites = useCallback(async () => {
    try {
      const success = await FavoritesService.clearFavorites();
      if (success) {
        setFavorites([]);
      }
      return success;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, []);

  const refreshFavorites = useCallback(async () => {
    await loadFavorites();
  }, []);

  return {
    favorites,
    loading,
    error,
    
    favoriteProducts: getFavoriteProducts(),
    favoritesCount: favorites.length,
    
    toggleFavorite,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    clearFavorites,
    refreshFavorites,
  };
};

export default useFavorites;
