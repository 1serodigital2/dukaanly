"use client";

import { useState } from "react";

import useShop from "@/src/app/hooks/useStore";
import {
  useGetInvitedMembers,
  useGetStoreMembers,
} from "@/src/features/members/queries";
import InviteModal from "@/src/components/members/InviteModal";
import DataTable from "@/src/components/table/DataTable";
import { invitationColumns } from "@/src/components/members/invitationColumns";

const StoreMemberPage = () => {
  const [showModal, setShowModal] = useState(false);

  const { getActiveStoreId } = useShop();
  const activeStoreId = getActiveStoreId();

  console.log("[StoreMemberPage] active store id", activeStoreId);

  const { data, isPending, isError, error } = useGetStoreMembers(activeStoreId);

  if (isError) {
    console.log("[StoreMemberPage] error", error);
  }

  console.log("[StoreMemberPage] data", data);

  const {
    data: invitationData,
    isPending: invitationIsPending,
    isError: invitationIsError,
    error: invitationError,
  } = useGetInvitedMembers(activeStoreId);

  console.log("[Members] invitationError", invitationError);
  console.log("[Members] invitationData", invitationData);

  return (
    <div>
      <div className="flex justify-between mb-5">
        <h1>Store member pagdse</h1>
        <button
          className="border rounded p-3 cursor-pointer"
          onClick={() => setShowModal((prevState) => !prevState)}
        >
          Invite Members
        </button>

        {showModal && (
          <InviteModal
            setShowModal={setShowModal}
            activeStoreId={activeStoreId}
          />
        )}
      </div>
      {invitationIsPending ? (
        <p>Fetching data</p>
      ) : (
        <DataTable columns={invitationColumns} data={invitationData} />
      )}
    </div>
  );
};

export default StoreMemberPage;
