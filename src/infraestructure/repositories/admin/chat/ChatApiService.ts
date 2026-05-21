/**
 * Servicio API para el sistema de chat
 * Implementa todos los endpoints REST según la documentación
 */

import axios from 'axios';
import {
  ApiResponse,
  Chat,
  Mensaje,
  SendMensajeRequest,
  SendMensajeResponse,
  UpdateChatRequest,
} from '../../../../domain/models/admin/chat/ChatApiTypes';
import { URLS } from './url';

const API_BASE_URL = import.meta.env.VITE_APP_API_URL;

// Cliente axios específico para el chat con su propia baseURL
const chatApiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor para agregar token automáticamente
chatApiClient.interceptors.request.use((config) => {
  const authDataString = localStorage.getItem('kt-auth-react-v');
  const authData = authDataString ? JSON.parse(authDataString) : null;
  const token = authData?.Jwt;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Interceptor para manejar errores
chatApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido o expirado
      localStorage.removeItem('kt-auth-react-v');
      // Redirigir a login
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

/**
 * Obtiene todos los chats con conteo de mensajes sin leer
 */
export const getChats = async (): Promise<ApiResponse<Chat[]>> => {
  const response = await chatApiClient.get(URLS.BASE);
  return response.data;
};

/**
 * Obtiene un chat específico por su ID
 */
export const getChatById = async (chatId: number): Promise<ApiResponse<Chat>> => {
  const response = await chatApiClient.get(`${URLS.BASE}/${chatId}`);
  return response.data;
};

/**
 * Obtiene todos los mensajes de un chat
 * IMPORTANTE: Los mensajes se marcan como leídos automáticamente al hacer esta petición
 */
export const getMensajesByChatId = async (chatId: number): Promise<ApiResponse<Mensaje[]>> => {
  const response = await chatApiClient.get(`${URLS.BASE}/${chatId}/mensajes`);
  return response.data;
};

/**
 * Envía un mensaje desde el frontend
 * El mensaje se guarda en la BD y se envía a Kommo
 */
export const sendMensaje = async (
  chatId: number,
  text?: string,
  files?: File[]
): Promise<ApiResponse<SendMensajeResponse>> => {
  // Validación previa: debe existir al menos texto o al menos un archivo
  const hasText = !!text && text.trim().length > 0;
  const hasFiles = !!files && files.length > 0;

  if (!hasText && !hasFiles) {
    throw new Error('Debe proporcionar al menos texto o un archivo.');
  }

  const formData = new FormData();
  formData.append('chat_id', String(chatId));

  if (hasText) {
    formData.append('text', text!.trim());
  }

  if (hasFiles) {
    files!.forEach((file) => {
      formData.append('files', file);
    });
  }

  const response = await chatApiClient.post(`${URLS.BASE_MENSAJES}/enviar`, formData, {
    headers: {
      // Dejar que el navegador añada el boundary correctamente
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

/**
 * Actualiza un chat aplicando la asignación y/o el cambio de estado
 * @param chatId - ID del chat a actualizar
 * @param chat - Objeto con status y/o assigned_to para actualizar
 * @returns Respuesta de la API con el chat actualizado
 */
export const updateChat = async (chatId: number, chat: UpdateChatRequest): Promise<ApiResponse<Chat>> => {
  // Construir el payload asegurando que se envíen todos los campos si están presentes
  const payload: UpdateChatRequest = {};
  
  if (chat.status !== undefined) {
    payload.status = chat.status;
  }
  
  if (chat.assigned_to !== undefined) {
    payload.assigned_to = chat.assigned_to.toString();
  }
  
  if (chat.store_id !== undefined) {
    payload.store_id = typeof chat.store_id === 'string' ? parseInt(chat.store_id) : chat.store_id;
  }
  
  const response = await chatApiClient.put(`${URLS.BASE}/${chatId}`, payload);
  return response.data;
};

// Exportar todas las funciones como un objeto
export const chatApi = {
  getChats,
  getChatById,
  getMensajesByChatId,
  sendMensaje,
  updateChat,
};

