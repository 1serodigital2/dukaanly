import { useMutation } from "@tanstack/react-query";
import { createCategory } from "./api";

export const useCreateCategory = () => {
  return useMutation({
    mutationFn: createCategory,
    mutationKey: ["categories"],
    onSuccess: () => {
      console.log("[useCreateCategory] category created");
    },
    onError: (error) => {
      console.error("[useCreateCategory] category creation error", error);
      throw error;
    },
  });
};
