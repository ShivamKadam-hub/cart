import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

/* ── Shared Cart Types ── */
export interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  img: string;
  quantity: number;
  color?: string;
  label?: string;
}

export interface SavedItem {
  id: number;
  name: string;
  description?: string;
  price: number;
  img: string;
}

interface CartContextType {
  cartItems: CartItem[];
  savedItems: SavedItem[];
  addToCart: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  isInCart: (id: number) => boolean;
  toggleCartItem: (item: Omit<CartItem, "quantity">) => void;
  saveForLater: (id: number) => void;
  moveToCart: (id: number) => void;
  removeSavedItem: (id: number) => void;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Minimal Chair",
      description: "Solid oak frame with premium woven seat · W 54 × D 52 × H 78 cm",
      price: 7999,
      originalPrice: 9999,
      img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=400",
      quantity: 1,
      color: "Walnut",
      label: "Bestseller",
    },
    {
      id: 2,
      name: "Ceramic Vase",
      description: "Hand-thrown stoneware with matte glaze · H 28 cm",
      price: 2499,
      img: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=400",
      quantity: 2,
      color: "Ivory",
    },
    {
      id: 3,
      name: "Pendant Light",
      description: "Spun brass shade with linen cord · Adjustable drop up to 150 cm",
      price: 5299,
      originalPrice: 6999,
      img: "https://images.unsplash.com/photo-1543055868-96bbbf829d67?q=80&w=400",
      quantity: 1,
      color: "Brass",
      label: "Limited Edition",
    },
  ]);

  const [savedItems, setSavedItems] = useState<SavedItem[]>([
    {
      id: 4,
      name: "Oak Table",
      description: "Solid oak dining table · Seats 6 · Natural finish",
      price: 12499,
      img: "https://images.unsplash.com/photo-1530018607912-eff2df114f11?q=80&w=400",
    },
    {
      id: 5,
      name: "Linen Throw",
      description: "100% Belgian linen · 150 × 200 cm",
      price: 3299,
      img: "https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=400",
    },
  ]);

  const isInCart = useCallback(
    (id: number) => cartItems.some((item) => item.id === id),
    [cartItems]
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i
          );
        }
        return [...prev, { ...item, quantity: item.quantity || 1 }];
      });
    },
    []
  );

  const removeFromCart = useCallback((id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleCartItem = useCallback(
    (item: Omit<CartItem, "quantity">) => {
      if (isInCart(item.id)) {
        removeFromCart(item.id);
      } else {
        addToCart(item);
      }
    },
    [isInCart, removeFromCart, addToCart]
  );

  const updateQuantity = useCallback((id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const saveForLater = useCallback((id: number) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) {
        setSavedItems((s) => [
          ...s,
          { id: item.id, name: item.name, description: item.description, price: item.price, img: item.img },
        ]);
      }
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const moveToCart = useCallback((id: number) => {
    setSavedItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) {
        setCartItems((c) => [
          ...c,
          {
            id: item.id,
            name: item.name,
            description: item.description || "",
            price: item.price,
            img: item.img,
            quantity: 1,
          },
        ]);
      }
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const removeSavedItem = useCallback((id: number) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        savedItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        isInCart,
        toggleCartItem,
        saveForLater,
        moveToCart,
        removeSavedItem,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
