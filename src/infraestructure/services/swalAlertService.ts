import Swal from "sweetalert2";
import { AlertService } from "../../application/services/shared/alertService";
import "../../style.css";

export class SwalAlertService implements AlertService {
  async confirm(message: string, title?: string): Promise<boolean> {
    const result = await Swal.fire({
      text: message,
      title: title,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#007bff",  // Color azul para el botón de confirmación
      cancelButtonColor: "#d1d5db",  // Gris más claro para el botón de cancelación
      confirmButtonText: "Sí",
      cancelButtonText: "No",
      allowOutsideClick: false,
      allowEscapeKey: false,
      customClass: {
        confirmButton: 'btn-text-white',  // Clase personalizada para el texto blanco en el botón de confirmación
        cancelButton: 'btn-text-white',   // Clase personalizada para el texto blanco en el botón de cancelación
      },
    });


    return result.isConfirmed;
  }

  async success(title: string, html: string): Promise<void> {
    await Swal.fire({
      title: title,
      html: html,
      icon: "success",
    });
  }

  async error(title: string, html: string): Promise<void> {
    await Swal.fire({
      title: title,
      html: html,
      icon: "error",
      confirmButtonColor: "#3E97FF",
      confirmButtonText: "Aceptar",
      allowOutsideClick: false,
      allowEscapeKey: false,
    });
  }
}
