import { toast } from "sonner";
import { NotificationService } from "../../application/services/shared";

export class SonnerNotificationService implements NotificationService {
  success(message: string) {
    toast.success(message);
  }

  error(message: string) {
    toast.error(message);
  }

  info(message: string) {
    toast.info(message);
  }

  dismiss(message: string | number) {
    toast.dismiss(message);
  }
}
