import { createClient } from "@/src/lib/supabase/client";

export const getStoreMembers = async (storeId: number) => {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("shop_members")
    .select("*")
    .eq("shop_id", storeId);

  if (error) {
    console.error("something went wrong", error);
  }
  console.log("[getStoreMembers] data", data);

  return data;
};
