import { createContext } from "react";
import {
  AlertService,
  NotificationService,
} from "../../../application/services/shared";

interface AlertContextType {
  alertService: AlertService;
  notificationService: NotificationService;
}

export const AlertContext = createContext<AlertContextType | null>(null);
