import { ColumnDef } from "@tanstack/react-table";
import { ShopInvitation } from "@/src/types/invitation";

export const invitationColumns: ColumnDef<ShopInvitation>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <span className="capitalize">
        {row.original.role}
      </span>
    ),
  },
  {
    accessorKey: "shop_id",
    header: "Shop ID",
  },
  {
    accessorKey: "invited_by",
    header: "Invited By",
    cell: ({ row }) => (
      <span className="text-gray-500">
        {row.original.invited_by.slice(0, 8)}...
      </span>
    ),
  },
  {
    accessoryKey: "action",
    header: "Action",
    cell: ({row}) => {
      <div>
        <button>Edit</button>
      </div>
    }
  }
];