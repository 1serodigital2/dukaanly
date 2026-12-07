"use client";

import { createContext, useContext } from "react";

interface Shop {
  id: number;
  name: string;
  slug: string;
}

interface ShopContextType {
  shop: Shop;
}

const ShopContext = createContext<ShopContextType | null>(null);

export const ShopProvider = ({
  children,
  shop,
}: {
  children: React.ReactNode;
  shop: Shop;
}) => {
  return (
    <ShopContext.Provider value={{ shop }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used within ShopProvider");
  }

  return context;
};