import { useState } from "react";
import { createClient } from "@/src/lib/supabase/client";
import { useAuth } from "@/src/context/AuthContext";
import { useStores } from "@/src/features/shops/queries";
import { getCookie, setCookie } from "@/src/lib/utils/functions";
import { ActivitySquare } from "lucide-react";

const useShop = () => {
  const { user } = useAuth();
  const userId = user?.id;

  const getAllStores = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [activeStoreId, setActiveStore] = useState("");

    const {
      data: stores,
      error: storesError,
      isPending,
      isError,
    } = useStores(userId ?? "");

    // console.log("[Header] data", stores);

    return {
      stores,
      storesError,
      isPending,
      isError,
      setLoading,
      loading,
      setError,
      error,
    };
  };

  const getActiveStoreId = () => {
    const storeData = JSON.parse(localStorage.getItem("ActiveStore") || "{}");
    console.log("[getActiveStoreId] storeId", storeData);
    return storeData != "{}" ? storeData.shopId : storeData;
  };

  const getStoreSlug = () => {
    const storeSlug = JSON.parse(localStorage.getItem("ActiveStore") || "{}");
    return storeSlug != "{}" ? storeSlug.slug : storeSlug;
  };

  const setActiveStore = (shopData: string) => {
    console.log("[setActiveStore] t", shopData);

    localStorage.setItem("ActiveStore", JSON.stringify(shopData));
    // setCookie("ActiveStore", shopData, 30);
  };
  const getActiveStore = () => {
    return JSON.parse(localStorage.getItem("ActiveStore") || "{}");
  };

  return {
    getAllStores,
    getActiveStoreId,
    setActiveStore,
    getStoreSlug,
    getActiveStore,
  };
};

export default useShop;
