// src/context/CartContext.jsx
import { createContext, useContext, useReducer, useCallback } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.findIndex(i => i.variantId === action.item.variantId);
      if (existing >= 0) {
        const items = [...state.items];
        items[existing] = { ...items[existing], qty: items[existing].qty + 1 };
        return { ...state, items };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter((_, i) => i !== action.index) };
    case 'INCREMENT': {
      const items = [...state.items];
      items[action.index] = { ...items[action.index], qty: items[action.index].qty + 1 };
      return { ...state, items };
    }
    case 'DECREMENT': {
      const items = [...state.items];
      if (items[action.index].qty <= 1) {
        return { ...state, items: items.filter((_, i) => i !== action.index) };
      }
      items[action.index] = { ...items[action.index], qty: items[action.index].qty - 1 };
      return { ...state, items };
    }
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addItem    = useCallback((item) => dispatch({ type: 'ADD', item }), []);
  const removeItem = useCallback((index) => dispatch({ type: 'REMOVE', index }), []);
  const increment  = useCallback((index) => dispatch({ type: 'INCREMENT', index }), []);
  const decrement  = useCallback((index) => dispatch({ type: 'DECREMENT', index }), []);
  const clearCart  = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const totalQty   = state.items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = state.items.reduce((s, i) => s + parseFloat(i.price) * i.qty, 0).toFixed(2);

  return (
    <CartContext.Provider value={{ items: state.items, addItem, removeItem, increment, decrement, clearCart, totalQty, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
