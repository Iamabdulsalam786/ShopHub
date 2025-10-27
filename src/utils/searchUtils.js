/**
 * Search and filter utilities for product management
 */

/**
 * Filter products by search text
 * @param {Array} products - Array of products
 * @param {string} searchText - Search query
 * @returns {Array} Filtered products
 */
export const filterProductsBySearch = (products, searchText) => {
  if (!searchText || searchText.trim() === '') {
    return products;
  }

  const normalizedSearch = searchText.toLowerCase().trim();
  
  return products.filter(product => {
    const title = product.title?.toLowerCase() || '';
    const description = product.description?.toLowerCase() || '';
    const category = product.category?.toLowerCase() || '';
    
    return (
      title.includes(normalizedSearch) ||
      description.includes(normalizedSearch) ||
      category.includes(normalizedSearch)
    );
  });
};

/**
 * Filter products by category
 * @param {Array} products - Array of products
 * @param {string} category - Category to filter by
 * @returns {Array} Filtered products
 */
export const filterProductsByCategory = (products, category) => {
  if (!category || category === 'all') {
    return products;
  }

  return products.filter(product => 
    product.category?.toLowerCase() === category.toLowerCase()
  );
};

/**
 * Combined search and category filtering
 * @param {Array} products - Array of products
 * @param {string} searchText - Search query
 * @param {string} category - Category filter
 * @returns {Array} Filtered products
 */
export const filterProducts = (products, searchText, category) => {
  let filteredProducts = products;

  // Apply search filter
  if (searchText && searchText.trim() !== '') {
    filteredProducts = filterProductsBySearch(filteredProducts, searchText);
  }

  // Apply category filter
  if (category && category !== 'all') {
    filteredProducts = filterProductsByCategory(filteredProducts, category);
  }

  return filteredProducts;
};

/**
 * Get unique categories from products
 * @param {Array} products - Array of products
 * @returns {Array} Unique categories
 */
export const getUniqueCategories = (products) => {
  const categories = products.map(product => product.category).filter(Boolean);
  return [...new Set(categories)].sort();
};

/**
 * Highlight search terms in text
 * @param {string} text - Text to highlight
 * @param {string} searchTerm - Term to highlight
 * @returns {Array} Array of text parts with highlighting info
 */
export const highlightSearchTerm = (text, searchTerm) => {
  if (!searchTerm || !text) return [{ text, highlighted: false }];

  const regex = new RegExp(`(${searchTerm})`, 'gi');
  const parts = text.split(regex);
  
  return parts.map(part => ({
    text: part,
    highlighted: regex.test(part)
  }));
};
