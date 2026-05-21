/**
 * Servicio Socket.IO para mensajes en tiempo real
 * Maneja la conexión y eventos de WebSocket según la documentación
 */

import { io, Socket } from 'socket.io-client';
import { NuevoMensajeEvent } from '../../../../domain/models/admin/chat/ChatApiTypes';

/**
 * Obtiene la URL base para Socket.IO
 * Socket.IO necesita solo el origen (protocolo + dominio + puerto), sin paths
 * Si VITE_APP_API_URL incluye un path, lo extraemos automáticamente
 */
const getSocketUrl = (): string => {
  const apiUrl = import.meta.env.VITE_APP_API_URL;
  if (!apiUrl) {
    console.error('⚠️ VITE_APP_API_URL no está definida');
    return '';
  }
  
  try {
    // Crear un objeto URL para extraer solo el origen
    const url = new URL(apiUrl);
    // Retornar solo el origen (protocolo + host + puerto)
    return url.origin;
  } catch (error) {
    console.error('⚠️ Error al parsear VITE_APP_API_URL:', error);
    // Si falla, intentar extraer el origen manualmente
    const match = apiUrl.match(/^(https?:\/\/[^\/]+)/);
    return match ? match[1] : apiUrl;
  }
};

const SOCKET_URL = getSocketUrl();

class SocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  /**
   * Obtiene el token JWT del localStorage
   */
  private getToken(): string | null {
    const authDataString = localStorage.getItem('kt-auth-react-v');
    if (!authDataString) return null;
    
    try {
      const authData = JSON.parse(authDataString);
      return authData?.Jwt || null;
    } catch {
      return null;
    }
  }

  /**
   * Conecta al servidor Socket.IO
   */
  connect(): Socket {
    if (this.socket?.connected) {
      return this.socket;
    }

    const token = this.getToken();
    
    console.log('🔌 Conectando Socket.IO a:', SOCKET_URL);
    
    this.socket = io(SOCKET_URL, {
      // En producción, intentar primero polling (más compatible con proxies/load balancers)
      // y luego upgrade a websocket si está disponible
      transports: ['polling', 'websocket'],
      upgrade: true,
      rememberUpgrade: false,
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
      // Agregar token de autenticación si está disponible
      ...(token && {
        auth: {
          token: token,
        },
        extraHeaders: {
          Authorization: `Bearer ${token}`,
        },
      }),
    });

    this.socket.on('connect', () => {
      console.log('✅ Conectado al servidor Socket.IO');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', (reason: string) => {
      console.log('❌ Desconectado del servidor Socket.IO:', reason);
    });

    this.socket.on('connect_error', (error: Error) => {
      console.error('❌ Error de conexión Socket.IO:', error);
      console.error('🔍 Detalles del error:', {
        message: error.message,
        type: error.name,
        url: SOCKET_URL,
        transport: this.socket?.io?.engine?.transport?.name || 'unknown',
      });
      this.reconnectAttempts++;
      
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.error('⚠️ Máximo de intentos de reconexión alcanzado');
        console.error('💡 Sugerencia: Verificar configuración del servidor (CORS, WebSocket support, SSL)');
      }
    });

    return this.socket;
  }

  /**
   * Desconecta del servidor Socket.IO
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  /**
   * Escucha el evento 'nuevo_mensaje'
   */
  onNuevoMensaje(callback: (data: NuevoMensajeEvent) => void): void {
    if (!this.socket) {
      this.connect();
    }
    this.socket?.on('nuevo_mensaje', callback);
  }

  /**
   * Deja de escuchar el evento 'nuevo_mensaje'
   */
  offNuevoMensaje(callback?: (data: NuevoMensajeEvent) => void): void {
    if (callback) {
      this.socket?.off('nuevo_mensaje', callback);
    } else {
      this.socket?.off('nuevo_mensaje');
    }
  }

  /**
   * Verifica si está conectado
   */
  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  /**
   * Obtiene la instancia del socket (para casos avanzados)
   */
  getSocket(): Socket | null {
    return this.socket;
  }
}

// Exportar instancia singleton
export const socketService = new SocketService();

