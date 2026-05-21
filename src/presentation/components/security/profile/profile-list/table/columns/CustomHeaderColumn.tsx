import { FC } from "react";
import { flexRender, Header } from "@tanstack/react-table";
import { Profile } from "../../../../../../../domain/models/security/profileModel";

type Props = {
  header: Header<Profile, unknown>;
};

const CustomHeaderColumn: FC<Props> = ({ header }) => {
  return flexRender(header.column.columnDef.header, header.getContext());
};

export { CustomHeaderColumn };
