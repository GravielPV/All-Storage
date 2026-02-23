import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'allstorage_cart';

function loadCart() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

const initialState = {
  items: loadCart(),
  isOpen: false,
};

const actionTypes = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  TOGGLE_CART: 'TOGGLE_CART',
  SET_CART_OPEN: 'SET_CART_OPEN',
};

function cartReducer(state, action) {
  switch (action.type) {
    case actionTypes.ADD_ITEM: {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }],
      };
    }
    case actionTypes.REMOVE_ITEM:
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case actionTypes.UPDATE_QUANTITY:
      if (action.payload.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i
        ),
      };
    case actionTypes.CLEAR_CART:
      return { ...state, items: [] };
    case actionTypes.TOGGLE_CART:
      return { ...state, isOpen: !state.isOpen };
    case actionTypes.SET_CART_OPEN:
      return { ...state, isOpen: action.payload };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Persist to localStorage
  useEffect(() => {
    saveCart(state.items);
  }, [state.items]);

  const addToCart = useCallback((product, quantity = 1) => {
    dispatch({ type: actionTypes.ADD_ITEM, payload: { ...product, quantity } });
  }, []);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: actionTypes.REMOVE_ITEM, payload: id });
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    dispatch({ type: actionTypes.UPDATE_QUANTITY, payload: { id, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: actionTypes.CLEAR_CART });
  }, []);

  const toggleCart = useCallback(() => {
    dispatch({ type: actionTypes.TOGGLE_CART });
  }, []);

  const setCartOpen = useCallback((val) => {
    dispatch({ type: actionTypes.SET_CART_OPEN, payload: val });
  }, []);

  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const value = {
    items: state.items,
    isOpen: state.isOpen,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    setCartOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
