import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getStoreMembers } from "./client-api";
import { inviteMembers } from "./api.";
import { useAuth } from "@/src/context/AuthContext";

export const useGetStoreMembers = (storeId: number) => {
  return useQuery({
    queryFn: getStoreMembers,
    queryKey: ["members"],
    enabled: !!storeId,
  });
};

export const useInviteMembers = () => {
  const { user } = useAuth();
  const userId = user?.id;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitees, shopId) => inviteMembers(invitees, userId, shopId),
    onSuccess: () => {
      console.log("[useInviteMembers] invited");

      queryClient.invalidateQueries({
        queryKey: ["invitees"],
      });
    },
    onError: (error) => {
      console.log("[Something went wrong", error);
      // throw error;
    },
  });
};
