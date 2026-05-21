import { ColumnDef } from "@tanstack/react-table";
import { ProfileActionsCell } from "./ProfileActionsCell";
import { ProfileSelectionCell } from "./ProfileSelectionCell";
import { RolCustomHeader } from "./ProfileCustomHeader";
import { ProfileSelectionHeader } from "./ProfileSelectionHeader";
import { Profile } from "../../../../../../../domain/models/security/profileModel";
import { ProfileInfoCell } from "./ProfileInfoCell";

const profileColumns: ColumnDef<Profile>[] = [
  {
    header: () => <ProfileSelectionHeader />,
    id: "selection",
    cell: (info) => <ProfileSelectionCell id={info.row.original.Id} />,
  },
  {
    header: (props) => <RolCustomHeader tableProps={props} title="Perfiles" />,
    id: "name",
    cell: (info) => <ProfileInfoCell profile={info.row.original} />,
  },
  {
    header: (props) => (
      <RolCustomHeader
        tableProps={props}
        title="Opciones"
        className="text-end"
      />
    ),
    id: "actions",
    cell: (info) => <ProfileActionsCell id={info.row.original.Id} />,
  },
];

export { profileColumns };
