import { createClient } from "@/src/lib/supabase/client";

export const createCategory = async (catData: {
  categoryName: string;
  status: boolean;
}) => {
  console.log("[createCategory] triggered", catData);

  const supabase = createClient();
  const storeSlug = catData.categoryName.trim().toLowerCase().replace(" ", "-");

  const { data, error } = await supabase
    .from("product_categories")
    .insert({
      name: catData.categoryName,
      slug: storeSlug,
      status: catData.status,
    })
    .select()
    .single();

  if (error) {
    console.error("[createCategory] error", error);
    throw error;
  }

  return data;
};
