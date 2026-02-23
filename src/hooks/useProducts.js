import { useEffect, useCallback } from 'react';
import { productService } from '../services/api';
import { useProductContext } from '../context/ProductContext';

export function useProducts() {
  const {
    products,
    categories,
    loading,
    error,
    setLoading,
    setError,
    setProducts,
    setCategories,
    deleteProduct,
  } = useProductContext();

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    }
  }, [setLoading, setProducts, setError]);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await productService.getCategories();
      setCategories(data);
    } catch (err) {
      setError(err.message);
    }
  }, [setCategories, setError]);

  const removeProduct = useCallback(
    async (id) => {
      try {
        await productService.delete(id);
        deleteProduct(id);
      } catch (err) {
        setError(err.message);
      }
    },
    [deleteProduct, setError]
  );

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  return {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    removeProduct,
  };
}

export default useProducts;
