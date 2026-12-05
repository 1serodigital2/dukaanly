"use client";
import { useState, useEffect } from "react";
import useShop from "@/src/app/hooks/useStore";
import LogoutButton from "../profile/Logout";
import { getCookie, setCookie } from "@/src/lib/utils/functions";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

const Header = () => {
  const [activeStore, setActiveStoreData] = useState(null);

  const { getAllStores, getActiveStore } = useShop();

  if (getActiveStore() != "{}" && !activeStore)
    setActiveStoreData(getActiveStore());

  console.log("[activeStoreData]", activeStore);

  const router = useRouter();
  const { error, stores, setLoading, setError, loading } = getAllStores();

  if(!loading){
    console.log("[stores]", stores);
    
  }

  const [activeStoreId, setActiveStore] = useState("");

  useEffect(() => {
    const cookieStoreId = getCookie("ActiveStore");
    if (cookieStoreId) setActiveStore(cookieStoreId);

    // console.log("cookieStoreId", cookieStoreId);
  }, [activeStoreId]);

  const queryClient = useQueryClient();

  const handleChange = (value: string) => {
    if (stores) {
      const selectedStore = stores.find((store) => {
        return store.id == value;
      });

      console.log("[selectedStore]", selectedStore);
    }

    setActiveStore(value);
    // setActiveStore(value);
    setCookie("ActiveStore", value, 30);
    queryClient.invalidateQueries();
    router.replace("/shop/" + value);
  };
  return (
    <>
      <header className="flex justify-between px-5 py-3 border-b">
        <div>
          {stores && (
            <select
              name="activeStore"
              id="activeStore"
              value={activeStoreId}
              onChange={(e) => handleChange(e.target.value)}
            >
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
