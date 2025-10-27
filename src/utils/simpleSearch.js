/**
 * Simple search utility functions
 */

export const searchProducts = (products, searchText) => {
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
