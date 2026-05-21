/**
 * Tipos para la API del sistema de chat según la documentación
 */

export type SenderType = "kommo" | "usuario";
export enum ChatStatus {
  ATENDIDO = "ATENDIDO",
  POR_ATENDER = "POR_ATENDER",
  URGENTE = "URGENTE",
  CERRADO = "CERRADO",
}
export interface AssignedUser {
  id: number;
  name: string;
  paternal_lastname?: string;
  maternal_lastname?: string;
  email: string;
  username: string;
}

export interface AssignedStore {
  id: number;
  name: string;
  direction?: string;
  phone?: string;
  email?: string;
}

export interface Chat {
  id: number;
  kommo_chat_id: string;
  kommo_account_url?: string | null;
  name?: string;
  created_at: string;
  updated_at: string;
  unread_count?: number; // Solo en GET /chats
  status?: ChatStatus; // Estado del chat
  assigned_to?: number | string; // ID del usuario asignado (puede venir como string o number)
  client_id?: number | null; // ID del cliente
  store_id?: number; // ID de la tienda asignada
  assigned_user?: AssignedUser; // Objeto con información completa del usuario asignado
  assigned_store?: AssignedStore; // Objeto con información completa de la tienda asignada
  // Campos legacy para compatibilidad
  assigned_user_name?: string;
  assigned_user_email?: string;
  store_name?: string;
}
export interface UpdateChatRequest {
  status?: ChatStatus;
  assigned_to?: number | string;
  store_id?: number | string;
}

export type MensajeTipo =
  | 'text'
  | 'image'
  | 'video'
  | 'audio'
  | 'document'
  | 'file'
  | 'sticker'
  | 'location'
  | 'other';

export interface Mensaje {
  id: number;
  chat_id: number;
  text: string;
  sender: SenderType;
  timestamp: string;
  kommo_message_id?: string;
  is_sent: boolean;
  is_read: boolean;
  // Tipo de mensaje según la API (texto, imagen, etc.)
  message_type?: MensajeTipo;
}

export interface NuevoMensajeEvent {
  chat_id: number;
  mensaje: Mensaje;
  message: Mensaje; // Alias en inglés
}

export interface ApiResponse<T> {
  success?: boolean; // Opcional para compatibilidad
  status?: boolean; // La API real usa 'status'
  data: T;
  message: string;
  code: number;
}

export interface SendMensajeRequest {
  chat_id: number;
  text?: string;
  // En el frontend realmente se envía como FormData (multipart/form-data)
  // Este tipo queda solo como referencia documental
  // files?: File[];
}

export interface SendMensajeResponse {
  // Ahora el backend puede crear varios mensajes (texto + N archivos)
  mensaje_ids: number[];
}

