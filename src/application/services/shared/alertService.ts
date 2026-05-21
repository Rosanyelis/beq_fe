export interface AlertService {
  confirm(message: string, title?: string): Promise<boolean>;
  success(title: string, html: string): void;
  error(title: string, html: string): void;
}
