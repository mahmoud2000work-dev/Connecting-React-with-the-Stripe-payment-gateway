import { createContext, useContext, useState } from "react";

type Item = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<Item[]>([]);

  const addToCart = (product: any) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === product.id);

      if (exist) {
        return prev.map(i =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
