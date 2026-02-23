import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';

const WishlistContext = createContext(null);

const STORAGE_KEY = 'allstorage_wishlist';

function loadWishlist() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveWishlist(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

const initialState = {
  items: loadWishlist(),
};

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE': {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
      }
      return { ...state, items: [...state.items, action.payload] };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  useEffect(() => {
    saveWishlist(state.items);
  }, [state.items]);

  const toggleWishlist = useCallback((product) => {
    dispatch({ type: 'TOGGLE', payload: product });
  }, []);

  const removeFromWishlist = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  const clearWishlist = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const isInWishlist = useCallback(
    (id) => state.items.some((i) => i.id === id),
    [state.items]
  );

  const value = {
    items: state.items,
    wishlistCount: state.items.length,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}

export default WishlistContext;
