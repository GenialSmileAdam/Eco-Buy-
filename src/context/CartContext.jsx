import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const initialState = {
  items:   [],
  wishlist: [],
  ecoPackaging: false,
};

function cartReducer(state, action) {
  switch (action.type) {

    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.product.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.product.id ? { ...i, qty: Math.min(10, i.qty + 1) } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.product, qty: 1 }] };
    }

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.id) };

    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.id ? { ...i, qty: Math.max(1, Math.min(10, action.qty)) } : i
        ),
      };

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'TOGGLE_WISHLIST': {
      const inWish = state.wishlist.some(i => i.id === action.product.id);
      return {
        ...state,
        wishlist: inWish
          ? state.wishlist.filter(i => i.id !== action.product.id)
          : [...state.wishlist, action.product],
      };
    }

    case 'TOGGLE_ECO_PACKAGING':
      return { ...state, ecoPackaging: !state.ecoPackaging };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('ecocart_state');
      return saved ? JSON.parse(saved) : init;
    } catch { return init; }
  });

  // Persist to localStorage
  useEffect(() => {
    try { localStorage.setItem('ecocart_state', JSON.stringify(state)); }
    catch { /* ignore */ }
  }, [state]);

  // ── Computed values ──────────────────────────────────────────────────────
  const itemCount    = state.items.reduce((a, i) => a + i.qty, 0);
  const subtotal     = state.items.reduce((a, i) => a + i.price * i.qty, 0);
  const totalCO2     = parseFloat(state.items.reduce((a, i) => a + i.co2 * i.qty, 0).toFixed(2));
  const shipping     = subtotal >= 1000 ? 0 : 50;
  const ecoFee       = state.ecoPackaging ? 20 : 0;
  const co2Saved     = parseFloat((totalCO2 * 3.2).toFixed(2));

  // ── Actions ──────────────────────────────────────────────────────────────
  const addToCart       = (product)  => dispatch({ type: 'ADD_ITEM',           product });
  const removeFromCart  = (id)       => dispatch({ type: 'REMOVE_ITEM',        id });
  const updateQty       = (id, qty)  => dispatch({ type: 'UPDATE_QTY',         id, qty });
  const clearCart       = ()         => dispatch({ type: 'CLEAR_CART'        });
  const toggleWishlist  = (product)  => dispatch({ type: 'TOGGLE_WISHLIST',    product });
  const toggleEcoPkg    = ()         => dispatch({ type: 'TOGGLE_ECO_PACKAGING' });

  const isInCart    = (id) => state.items.some(i => i.id === id);
  const isWishlisted = (id) => state.wishlist.some(i => i.id === id);

  return (
    <CartContext.Provider value={{
      ...state,
      itemCount, subtotal, totalCO2, shipping, ecoFee, co2Saved,
      addToCart, removeFromCart, updateQty, clearCart,
      toggleWishlist, toggleEcoPkg,
      isInCart, isWishlisted,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
