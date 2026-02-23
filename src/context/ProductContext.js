import React, { createContext, useContext, useReducer, useCallback } from 'react';

const ProductContext = createContext(null);

const initialState = {
  products: [],
  categories: [],
  loading: false,
  error: null,
  filters: {
    category: 'all',
    search: '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
  },
  sortBy: 'default',
  viewMode: 'grid',
  selectedProduct: null,
};

const actionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_PRODUCTS: 'SET_PRODUCTS',
  SET_CATEGORIES: 'SET_CATEGORIES',
  SET_FILTER: 'SET_FILTER',
  RESET_FILTERS: 'RESET_FILTERS',
  SET_SORT: 'SET_SORT',
  SET_VIEW_MODE: 'SET_VIEW_MODE',
  SET_SELECTED_PRODUCT: 'SET_SELECTED_PRODUCT',
  DELETE_PRODUCT: 'DELETE_PRODUCT',
};

function productReducer(state, action) {
  switch (action.type) {
    case actionTypes.SET_LOADING:
      return { ...state, loading: action.payload, error: null };
    case actionTypes.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    case actionTypes.SET_PRODUCTS:
      return { ...state, products: action.payload, loading: false };
    case actionTypes.SET_CATEGORIES:
      return { ...state, categories: action.payload };
    case actionTypes.SET_FILTER:
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
      };
    case actionTypes.RESET_FILTERS:
      return { ...state, filters: initialState.filters, sortBy: 'default' };
    case actionTypes.SET_SORT:
      return { ...state, sortBy: action.payload };
    case actionTypes.SET_VIEW_MODE:
      return { ...state, viewMode: action.payload };
    case actionTypes.SET_SELECTED_PRODUCT:
      return { ...state, selectedProduct: action.payload };
    case actionTypes.DELETE_PRODUCT:
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
}

export function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const setLoading = useCallback((val) => dispatch({ type: actionTypes.SET_LOADING, payload: val }), []);
  const setError = useCallback((val) => dispatch({ type: actionTypes.SET_ERROR, payload: val }), []);
  const setProducts = useCallback((val) => dispatch({ type: actionTypes.SET_PRODUCTS, payload: val }), []);
  const setCategories = useCallback((val) => dispatch({ type: actionTypes.SET_CATEGORIES, payload: val }), []);
  const setFilter = useCallback((key, value) => dispatch({ type: actionTypes.SET_FILTER, payload: { key, value } }), []);
  const resetFilters = useCallback(() => dispatch({ type: actionTypes.RESET_FILTERS }), []);
  const setSortBy = useCallback((val) => dispatch({ type: actionTypes.SET_SORT, payload: val }), []);
  const setViewMode = useCallback((val) => dispatch({ type: actionTypes.SET_VIEW_MODE, payload: val }), []);
  const setSelectedProduct = useCallback((val) => dispatch({ type: actionTypes.SET_SELECTED_PRODUCT, payload: val }), []);
  const deleteProduct = useCallback((id) => dispatch({ type: actionTypes.DELETE_PRODUCT, payload: id }), []);

  const value = {
    ...state,
    setLoading,
    setError,
    setProducts,
    setCategories,
    setFilter,
    resetFilters,
    setSortBy,
    setViewMode,
    setSelectedProduct,
    deleteProduct,
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProductContext() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
}

export default ProductContext;
