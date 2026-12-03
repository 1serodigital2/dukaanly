import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getStoreMembers } from "./client-api";
import { getInvitedMembers, inviteMembers } from "./api.";
import { useAuth } from "@/src/context/AuthContext";

export const useGetStoreMembers = (storeId: number) => {
  return useQuery({
    queryFn: () => getStoreMembers(storeId),
    queryKey: ["members"],
    enabled: !!storeId,
  });
};

export const useInviteMembers = () => {
  const { user } = useAuth();
  const userId = user?.id;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => inviteMembers(data.invites, userId, data.shopId, data.tokenHash),
    onSuccess: () => {
      console.log("[useInviteMembers] invited");

      queryClient.invalidateQueries({
        queryKey: ["invited_members"],
      });
    },
    onError: (error) => {
      console.log("[Something went wrong", error);
      // throw error;
    },
  });
};

export const useGetInvitedMembers = (activeStoreId: number) =>{ 
  return useQuery({
    queryFn: () => getInvitedMembers(activeStoreId),
    queryKey: ["invited_members"],
  })
}