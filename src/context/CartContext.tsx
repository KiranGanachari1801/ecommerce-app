import { createContext, useContext, useState } from "react";

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<any[]>([]);

  // ✅ ADD TO CART (WITH QUANTITY)
  const addToCart = (product: any) => {
    setCart((prev: any[]) => {
      const exist = prev.find((p) => p.id === product.id);

      if (exist) {
        // 👉 increase quantity if already exists
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // ✅ INCREASE
  const increaseQty = (id: string) => {
    setCart((prev: any[]) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: p.qty + 1 } : p
      )
    );
  };

  // ✅ DECREASE
  const decreaseQty = (id: string) => {
    setCart((prev: any[]) =>
      prev
        .map((p) =>
          p.id === id ? { ...p, qty: p.qty - 1 } : p
        )
        .filter((p) => p.qty > 0) // remove if 0
    );
  };

  // REMOVE
  const removeFromCart = (id: string) => {
    setCart((prev: any[]) => prev.filter((p) => p.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);