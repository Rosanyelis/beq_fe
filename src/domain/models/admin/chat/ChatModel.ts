// Modelos para el módulo de chat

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

export interface IMessage {
  id: string;
  text: string;
  timestamp: Date;
  sender: 'agent' | 'client';
  status: 'sending' | 'sent' | 'received' | 'seen';
  // Tipo de mensaje (texto, imagen, etc.)
  message_type?: MensajeTipo;
}

export interface IAgent {
  id: string;
  name: string;
}

export interface IChatClient {
  id: string;
  name?: string;
  phone: string;
  firstContactDate: Date;
}

export type ChatLabel = 'por-atender' | 'atendido' | 'cerrado' | 'urgencia';

export interface IChatStatus {
  status: 'open' | 'closed';
  assignedAgent?: IAgent;
}

export interface IStore {
  id: string;
  name: string;
}

export interface IChatConversation {
  id: string;
  client: IChatClient;
  status: IChatStatus;
  lastMessage?: IMessage;
  unreadCount: number;
  agents: IAgent[];
  messages: IMessage[];
  label: ChatLabel;
  store: IStore;
}

export interface IChatInfo {
  client: IChatClient;
  status: IChatStatus;
  agents: IAgent[];
  messages: IMessage[];
}

