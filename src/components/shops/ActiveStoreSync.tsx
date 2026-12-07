import useShop from "@/src/app/hooks/useStore";
import { useEffect } from "react";

const ActiveStoreSync = ({ storeId, storeSlug }) => {
  const { setActiveStore } = useShop();

  useEffect(() => {
    const activeStoreData = {
      storeId,
      storeSlug,
    };

    setActiveStore(activeStoreData);
  }, [storeId, storeSlug]);

  return null;
};

export default ActiveStoreSync;
