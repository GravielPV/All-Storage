import { useState, useMemo, useCallback } from 'react';
import { filterProducts, sortProducts, debounce } from '../utils/helpers';
import { useProductContext } from '../context/ProductContext';

export function useFilteredProducts(products) {
  const { filters, sortBy, setFilter, resetFilters, setSortBy } = useProductContext();
  const [searchInput, setSearchInput] = useState('');

  const debouncedSetSearch = useMemo(
    () =>
      debounce((value) => {
        setFilter('search', value);
      }, 300),
    [setFilter]
  );

  const handleSearchChange = useCallback(
    (value) => {
      setSearchInput(value);
      debouncedSetSearch(value);
    },
    [debouncedSetSearch]
  );

  const processedProducts = useMemo(() => {
    const filtered = filterProducts(products, filters);
    return sortProducts(filtered, sortBy);
  }, [products, filters, sortBy]);

  return {
    processedProducts,
    filters,
    sortBy,
    searchInput,
    setFilter,
    resetFilters,
    setSortBy,
    handleSearchChange,
    totalCount: products.length,
    filteredCount: processedProducts.length,
  };
}

export default useFilteredProducts;
