import { FC } from "react";
import {
  AlertService,
  NotificationService,
} from "../../../application/services/shared";
import { AlertContext } from "./AlertContext";

interface Props {
  children: React.ReactNode;
  alertService: AlertService;
  notificationService: NotificationService;
}

export const AlertProvider: FC<Props> = ({
  children,
  alertService,
  notificationService,
}) => {
  return (
    <AlertContext.Provider value={{ alertService, notificationService }}>
      {children}
    </AlertContext.Provider>
  );
};
