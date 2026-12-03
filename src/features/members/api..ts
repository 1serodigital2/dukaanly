import { createClient } from "@/src/lib/supabase/client";

export const inviteMembers = async (invitees, invitedBy, shopId, tokenHash) => {
  console.log("invitees:", invitees);
  console.log("invitedBy:", invitedBy);
  console.log("shopId:", shopId);

  console.log("invitedBy type:", typeof invitedBy);
  console.log("shopId type:", typeof shopId);

  const supabase = createClient();

  const recordsToInsert = invitees.map((invitee) => ({
    shop_id: shopId,
    email: invitee.email,
    role: invitee.role,
    invited_by: invitedBy,
    token_hash: tokenHash
  }));

  const { data, error } = await supabase
    .from("shop_invitations")
    .insert(recordsToInsert);

  if (error) {
    console.error("something went wrong", error);
  }
  return data;
};

export const getInvitedMembers = async (shopId: number) => {
  const supabase = createClient();

  const { data, error } = await supabase.rpc(
  "get_shop_invitations",
  { p_shop_id: shopId }
);
  if (error) {
    console.error("[getInvitedMembers]", error);
    throw error;
  }

  return data;
};
