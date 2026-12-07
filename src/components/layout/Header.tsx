
"use client";

import { useEffect, useState } from "react";
import useShop from "@/src/app/hooks/useStore";
import LogoutButton from "../profile/Logout";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

interface ActiveStore {
  shopId: number;
  storeSlug: string;
}

const Header = () => {
  const {
    getAllStores,
    getActiveStore,
    setActiveStore,
  } = useShop();

  const { stores, error, loading } = getAllStores();

  const [activeStoreData, setActiveStoreData] =
    useState<ActiveStore | null>(null);

  const router = useRouter();
  const queryClient = useQueryClient();

  // Read localStorage after component mounts
  useEffect(() => {
    const storedStore = getActiveStore();

    if (storedStore?.shopId) {
      setActiveStoreData(storedStore);
    }
  }, []);

  const handleChange = (value: string) => {
    if (!stores) return;

    const selectedStore = stores.find(
      (store) => String(store.id) === value
    );

    if (!selectedStore) return;

    const newShopData: ActiveStore = {
      shopId: selectedStore.id,
      storeSlug: selectedStore.slug,
    };

    // Update React state
    setActiveStoreData(newShopData);

    // Update localStorage
    setActiveStore(newShopData);

    // Invalidate queries if shop-related data has changed
    queryClient.invalidateQueries();

    // Navigate using actual slug
    router.replace(`/shop/${selectedStore.shopId}`);
  };

  return (
    <>
      <header className="flex justify-between px-5 py-3 border-b">
        <div>
          {stores && (
            <select
              name="activeStore"
              id="activeStore"
              value={activeStoreData?.shopId ?? ""}
              onChange={(e) => handleChange(e.target.value)}
              disabled={loading}
            >
              <option value="" disabled>
                Select shop
              </option>

              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <LogoutButton />
      </header>

      {error && <p>{error}</p>}
    </>
  );
};

export default Header;
