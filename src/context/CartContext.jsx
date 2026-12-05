// src/context/CartContext.jsx
import { createContext, useContext, useReducer, useCallback, useState, useRef } from 'react';
import { Toast } from '../components/Toast/Toast';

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
  const [toast, setToast] = useState({ show: false, message: '' });
  const timer = useRef(null);

  const addItem = useCallback((item) => {
    dispatch({ type: 'ADD', item });
    const name = item.title.split(/\s[—|-]\s/)[0].trim();
    setToast({ show: true, message: `> ADDED: ${name.length > 32 ? name.slice(0, 32) + '...' : name}` });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2200);
  }, []);
  const removeItem = useCallback((index) => dispatch({ type: 'REMOVE', index }), []);
  const increment  = useCallback((index) => dispatch({ type: 'INCREMENT', index }), []);
  const decrement  = useCallback((index) => dispatch({ type: 'DECREMENT', index }), []);
  const clearCart  = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const totalQty   = state.items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = state.items.reduce((s, i) => s + parseFloat(i.price) * i.qty, 0).toFixed(2);

  return (
    <CartContext.Provider value={{ items: state.items, addItem, removeItem, increment, decrement, clearCart, totalQty, totalPrice }}>
      {children}
      <Toast message={toast.message} show={toast.show} />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
