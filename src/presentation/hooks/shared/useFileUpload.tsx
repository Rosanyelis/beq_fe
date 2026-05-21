import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_APP_HOMOLOGACION_API_URL_IMAGE;
const ATTACHMENTS_URL = `${API_URL}/attachments`;

interface UploadState {
  isUploading: boolean;
  error: string | null;
}

export const useFileUpload = () => {
  const [uploadState, setUploadState] = useState<UploadState>({
    isUploading: false,
    error: null,
  });

  /**
   * Prepara un adjunto antes de subirlo
   */
  const prepareAttachment = async (
    file: File,
  ): Promise<{ Id: number; Url: string }> => {
    const response = await axios.post(`${ATTACHMENTS_URL}/prepare`, {
      Attachment: {
        OriginalFileName: file.name,
        ContentType: file.type,
      },
    });

    return response.data;
  };

  /**
   * Sube un archivo a una entidad específica
   * @param entityUrl - URL del servicio donde se subirá el archivo (ej: "https://api.com/users/81/attachment-image")
   * @param file - Archivo a subir
   */
  const uploadFile = async (entityUrl: string, file: File) => {
    setUploadState({ isUploading: true, error: null });

    try {
      // 1️⃣ Preparamos el archivo
      const { Id, Url } = await prepareAttachment(file);

      // 2️⃣ Creamos FormData
      const formData = new FormData();
      formData.append("File", file);
      formData.append("AttachmentId", Id.toString());
      formData.append("AttachmentUrl", Url);

      // 3️⃣ Subimos el archivo a la entidad
      const response = await axios.put(entityUrl, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setUploadState({ isUploading: false, error: null });
      return response.data;
    } catch (error: any) {
      setUploadState({
        isUploading: false,
        error: error.message || "Error al subir el archivo",
      });
      throw error;
    }
  };

  return { uploadFile, uploadState };
};
