import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('food_explorer_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedOffer, setAppliedOffer] = useState(() => {
    try {
      const saved = localStorage.getItem('food_explorer_offer');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('food_explorer_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('food_explorer_offer', JSON.stringify(appliedOffer));
  }, [appliedOffer]);

  const addToCart = (food, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...food, quantity }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedOffer(null);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Calculate offer discount & eligibility
  const calculateDiscount = (offer) => {
    if (!offer || cartItems.length === 0) return 0;

    if (offer.id === 'PIZZA20') {
      const pizzaSubtotal = cartItems
        .filter((item) => item.category === 'Pizza')
        .reduce((sum, item) => sum + item.price * item.quantity, 0);
      return Math.round(pizzaSubtotal * 0.2);
    }

    if (offer.id === 'SWEET2') {
      const dessertCount = cartItems
        .filter(
          (item) =>
            item.category === 'Chocolate Desserts' ||
            item.category === 'Cakes & Bakery' ||
            item.category === 'Ice Cream'
        )
        .reduce((sum, item) => sum + item.quantity, 0);
      return dessertCount >= 2 ? 80 : 0;
    }

    return 0;
  };

  const discountAmount = calculateDiscount(appliedOffer);
  const baseDeliveryFee = cartItems.length === 0 ? 0 : 40;
  const freeDeliveryUnlocked =
    (appliedOffer?.id === 'FREEDEL' && subtotal >= 499) || subtotal >= 999;
  const deliveryFee =
    cartItems.length === 0 ? 0 : freeDeliveryUnlocked ? 0 : baseDeliveryFee;

  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const applyOffer = (offer) => {
    if (cartItems.length === 0) {
      return { ok: false, message: 'Add items to your cart before applying an offer.' };
    }
    if (appliedOffer?.id === offer.id) {
      return { ok: false, message: `Offer ${offer.code} is already applied.` };
    }
    if (offer.id === 'PIZZA20') {
      const hasPizza = cartItems.some((item) => item.category === 'Pizza');
      if (!hasPizza) {
        return { ok: false, message: 'Add at least one Pizza to use PIZZA20.' };
      }
    }
    if (offer.id === 'SWEET2') {
      const dessertCount = cartItems
        .filter(
          (item) =>
            item.category === 'Chocolate Desserts' ||
            item.category === 'Cakes & Bakery' ||
            item.category === 'Ice Cream'
        )
        .reduce((sum, item) => sum + item.quantity, 0);
      if (dessertCount < 2) {
        return { ok: false, message: 'Add at least 2 desserts or cakes to unlock SWEET2.' };
      }
    }
    if (offer.id === 'FREEDEL' && subtotal < 499) {
      return {
        ok: false,
        message: `Add ₹${499 - subtotal} more to unlock Free Delivery (min ₹499).`,
      };
    }

    setAppliedOffer(offer);
    return { ok: true, message: `Offer ${offer.code} applied successfully!` };
  };

  const removeOffer = () => setAppliedOffer(null);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        deliveryFee,
        discountAmount,
        finalTotal,
        appliedOffer,
        applyOffer,
        removeOffer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
