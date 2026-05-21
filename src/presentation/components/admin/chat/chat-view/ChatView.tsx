/**
 * Componente principal del módulo de chat
 * 
 * Este componente maneja la vista completa del chat con dos paneles:
 * - Panel izquierdo: Lista de conversaciones (ChatList)
 * - Panel derecho: Vista del chat activo con header, mensajes e input
 * 
 * Funcionalidades principales:
 * - Gestión de conversaciones desde la API
 * - Envío y recepción de mensajes en tiempo real vía WebSocket
 * - Cambio de etiquetas
 * - Cierre de chats
 */

import React, { useState, useEffect, useMemo } from 'react';
import { KTCard } from '../../../../../_metronic/helpers';
import { Row, Col } from 'react-bootstrap';
import { useQuery } from '@tanstack/react-query';
import { IChatConversation, ChatLabel, IMessage } from '../../../../../domain/models/admin/chat/ChatModel';
import { NuevoMensajeEvent, ChatStatus } from '../../../../../domain/models/admin/chat/ChatApiTypes';
import ChatList from './ChatList';
import ChatHeader from './components/ChatHeader';
import ChatMessages from './components/ChatMessages';
import ChatInput from './components/ChatInput';
import NewChatModal from './components/NewChatModal';
import { chatApi } from '../../../../../infraestructure/repositories/admin/chat/ChatApiService';
import { socketService } from '../../../../../infraestructure/repositories/admin/chat/SocketService';
import {
  adaptApiChatsToConversations,
  adaptApiChatToConversation,
  adaptApiMensajesToMessages,
  adaptApiMensajeToMessage,
} from '../../../../../infraestructure/repositories/admin/chat/adapter/ChatAdapter';
import { useAuth } from '../../../../../presentation/context/auth/AuthContext';
import VR from '../../../../../application/useCases/general/general';

const ChatView: React.FC = () => {
  // ========== CONTEXT ==========
  const { currentUser } = useAuth();

  // ========== QUERIES ==========
  // Obtener lista de tiendas
  const { data: storesList } = useQuery({
    queryKey: ['stores'],
    queryFn: () => VR.getStoresListUseCase(),
  });

  // ========== ESTADOS ==========
  
  /**
   * Lista de todas las conversaciones
   */
  const [conversations, setConversations] = useState<IChatConversation[]>([]);

  /**
   * ID de la conversación actualmente seleccionada
   */
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  /**
   * Texto del mensaje que se está escribiendo
   */
  const [newMessage, setNewMessage] = useState('');

  /**
   * Archivos adjuntos seleccionados para el próximo mensaje
   */
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  /**
   * Control de visibilidad del menú desplegable
   */
  const [showDropdown, setShowDropdown] = useState(false);

  /**
   * Control de visibilidad del selector de etiquetas
   */
  const [showLabelDropdown, setShowLabelDropdown] = useState(false);

  /**
   * Query de búsqueda para filtrar conversaciones
   */
  const [searchQuery, setSearchQuery] = useState('');

  /**
   * Estado de carga general (para operaciones que no bloquean el input)
   */
  const [loading, setLoading] = useState(false);
  
  /**
   * Estado de carga de chats
   */
  const [loadingChats, setLoadingChats] = useState(false);
  
  /**
   * Estado de carga de mensajes
   */
  const [loadingMessages, setLoadingMessages] = useState(false);
  
  /**
   * Estado de envío de mensaje (bloquea el input mientras se envía)
   */
  const [sendingMessage, setSendingMessage] = useState(false);
  
  /**
   * Mensaje que falló al enviar (para poder reintentarlo)
   */
  const [failedMessage, setFailedMessage] = useState<string | null>(null);

  /**
   * Control de visibilidad del modal de nuevo chat
   */
  const [showNewChatModal, setShowNewChatModal] = useState(false);

  // ========== COMPUTED VALUES ==========

  /**
   * Obtener la conversación seleccionada actualmente
   * Usa useMemo para mantener la referencia estable durante actualizaciones
   */
  const selectedChat = useMemo(() => {
    if (!selectedChatId) return null;
    return conversations.find((c) => c.id === selectedChatId) || null;
  }, [conversations, selectedChatId]);

  // ========== FUNCIONES DE API ==========

  /**
   * Carga todos los chats desde la API
   * Preserva los mensajes ya cargados para evitar perderlos
   * @param skipLoadingChats - Si es true, no activa loadingChats (útil cuando se llama desde loadMensajes)
   */
  const loadChats = async (skipLoadingChats: boolean = false) => {
    try {
      setLoading(true);
      if (!skipLoadingChats) {
        setLoadingChats(true);
      }
      const response = await chatApi.getChats();
      // La API puede usar 'status' o 'success'
      if (response.status || response.success) {
        const adaptedConversations = adaptApiChatsToConversations(response.data);
        
        // Preservar los mensajes que ya se habían cargado y el lastMessage más reciente
        setConversations((prevConversations) => {
          // Si no hay conversaciones previas, retornar las nuevas directamente
          if (prevConversations.length === 0) {
            return adaptedConversations;
          }
          
          // Crear un mapa de conversaciones previas para acceso rápido
          const prevMap = new Map(prevConversations.map(conv => [conv.id, conv]));
          
          return adaptedConversations.map((newConv) => {
            // Buscar si ya existe esta conversación con mensajes cargados
            const existingConv = prevMap.get(newConv.id);
            
            if (existingConv) {
              // Determinar cuál lastMessage es más reciente
              let lastMessage = newConv.lastMessage;
              if (existingConv.lastMessage) {
                if (newConv.lastMessage) {
                  // Comparar timestamps para elegir el más reciente
                  const existingTime = existingConv.lastMessage.timestamp.getTime();
                  const newTime = newConv.lastMessage.timestamp.getTime();
                  lastMessage = existingTime > newTime ? existingConv.lastMessage : newConv.lastMessage;
                } else {
                  lastMessage = existingConv.lastMessage;
                }
              }
              
              // Preservar el estado de asignación si la nueva conversación no lo tiene pero la anterior sí
              // O si ambas lo tienen, usar el de la nueva (más actualizado)
              const status = newConv.status.assignedAgent 
                ? newConv.status 
                : (existingConv.status.assignedAgent 
                  ? { ...newConv.status, assignedAgent: existingConv.status.assignedAgent }
                  : newConv.status);
              
              // Preservar la tienda si la nueva no tiene una válida pero la anterior sí
              const store = (newConv.store.id !== 'default' && newConv.store.name !== 'Tienda Principal')
                ? newConv.store
                : (existingConv.store.id !== 'default' && existingConv.store.name !== 'Tienda Principal'
                  ? existingConv.store
                  : newConv.store);
              
              // Si tiene mensajes, preservarlos
              if (existingConv.messages.length > 0) {
                return {
                  ...newConv,
                  messages: existingConv.messages,
                  lastMessage: lastMessage,
                  status,
                  store,
                };
              }
              
              // Si no tiene mensajes pero tiene lastMessage, preservarlo
              return {
                ...newConv,
                lastMessage: lastMessage,
                status,
                store,
              };
            }
            
            return newConv;
          });
        });
      }
    } catch (error) {
      console.error('Error al cargar chats:', error);
    } finally {
      setLoading(false);
      if (!skipLoadingChats) {
        setLoadingChats(false);
      }
    }
  };

  /**
   * Carga los mensajes de un chat específico
   * IMPORTANTE: Los mensajes se marcan como leídos automáticamente al hacer esta petición
   */
  const loadMensajes = async (chatId: number) => {
    try {
      setLoadingMessages(true);
      const response = await chatApi.getMensajesByChatId(chatId);
      // La API puede usar 'status' o 'success'
      if (response.status || response.success) {
        const adaptedMessages = adaptApiMensajesToMessages(response.data);
        
        // Actualizar la conversación con los mensajes cargados
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id === chatId.toString()) {
              return {
                ...conv,
                messages: adaptedMessages,
                lastMessage: adaptedMessages[adaptedMessages.length - 1],
                unreadCount: 0, // Los mensajes se marcan como leídos al cargarlos
              };
            }
            return conv;
          })
        );

        // No recargar chats automáticamente para evitar conflictos y que desaparezcan los headers
        // El unread_count se actualiza directamente arriba
      }
    } catch (error) {
      console.error('Error al cargar mensajes:', error);
    } finally {
      setLoadingMessages(false);
    }
  };

  /**
   * Función para enviar un mensaje
   * Se ejecuta cuando el usuario presiona el botón de enviar o Enter
   */
  const handleSendMessage = async (messageToSend?: string, filesToSend?: File[]) => {
    const message = (messageToSend ?? newMessage).trim();
    const files = filesToSend ?? selectedFiles;

    // Debe haber al menos texto o al menos un archivo
    if ((!message && (!files || files.length === 0)) || !selectedChatId || sendingMessage) return;

    const chatId = parseInt(selectedChatId);
    if (isNaN(chatId)) return;

    // Crear mensajes optimistas (texto + archivos) para mostrarlos al instante
    const optimisticMessages: IMessage[] = [];
    const now = new Date();

    if (message) {
      optimisticMessages.push({
        id: `temp-${now.getTime()}-${Math.random()}`,
        text: message,
        timestamp: now,
        sender: 'agent',
        status: 'sending',
        message_type: 'text',
      });
    }

    if (files && files.length > 0) {
      files.forEach((file, index) => {
        const objectUrl = URL.createObjectURL(file);
        const mime = file.type || '';

        let messageType: IMessage['message_type'] = 'file';
        if (mime.startsWith('image/')) {
          messageType = 'image';
        } else if (mime.startsWith('video/')) {
          messageType = 'video';
        } else if (mime.startsWith('audio/')) {
          messageType = 'audio';
        } else if (mime.startsWith('application/')) {
          messageType = 'document';
        }

        optimisticMessages.push({
          id: `temp-file-${now.getTime()}-${index}-${Math.random()}`,
          text: objectUrl,
          timestamp: now,
          sender: 'agent',
          status: 'sending',
          message_type: messageType,
        });
      });
    }

    // Insertar mensajes optimistas en la conversación seleccionada
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === selectedChatId) {
          const updatedMessages = [...conv.messages, ...optimisticMessages];
          const lastMessage = updatedMessages[updatedMessages.length - 1] || conv.lastMessage;
          return {
            ...conv,
            messages: updatedMessages,
            lastMessage,
          };
        }
        return conv;
      })
    );

    // Limpiar input de texto y archivos para el siguiente mensaje
    if (!messageToSend) {
      setNewMessage('');
    }
    if (!filesToSend) {
      setSelectedFiles([]);
    }
    setFailedMessage(null);

    try {
      setSendingMessage(true);
      const tempIds = optimisticMessages.map((m) => m.id);

      const response = await chatApi.sendMensaje(chatId, message || undefined, files);
      // La API puede usar 'status' o 'success'
      if (response.status || response.success) {
        // Limpiar el mensaje fallido si se reenvió exitosamente
        setFailedMessage(null);

        // Marcar mensajes optimistas como enviados
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id === selectedChatId) {
              return {
                ...conv,
                messages: conv.messages.map((m) =>
                  tempIds.includes(m.id) && m.sender === 'agent'
                    ? { ...m, status: 'sent' }
                    : m
                ),
              };
            }
            return conv;
          })
        );

        // Opcional: recargar lista de chats para updated_at / orden, pero sin recargar mensajes
        loadChats(true).catch(console.error);
      }
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      // Guardar el mensaje que falló para poder reintentarlo
      setFailedMessage(message);

       // Eliminar mensajes optimistas que no se pudieron enviar
       setConversations((prev) =>
         prev.map((conv) => {
           if (conv.id === selectedChatId) {
             return {
               ...conv,
               messages: conv.messages.filter(
                 (m) => !optimisticMessages.some((opt) => opt.id === m.id)
               ),
             };
           }
           return conv;
         })
       );
      // No mostrar alert, el botón de reintentar aparecerá
    } finally {
      setSendingMessage(false);
    }
  };

  /**
   * Función para reintentar enviar un mensaje que falló
   */
  const handleRetrySend = () => {
    if (failedMessage) {
      handleSendMessage(failedMessage);
    }
  };

  // ========== FUNCIONES DE CHAT ==========

  /**
   * Función para seleccionar una conversación
   * Carga los mensajes del chat (se marcan como leídos automáticamente)
   * Limpia el input de mensaje al cambiar de chat
   * @param chatId - ID de la conversación a seleccionar
   */
  const handleSelectChat = (chatId: string) => {
    // Limpiar el input de mensaje al cambiar de chat
    setNewMessage('');
    setSelectedChatId(chatId);
    const chatIdNumber = parseInt(chatId);
    if (!isNaN(chatIdNumber)) {
      loadMensajes(chatIdNumber);
    }
  };

  /**
   * Función para asignar el chat al usuario en sesión
   */
  const handleAssignToMe = async () => {
    if (!selectedChatId || !currentUser?.UserId) {
      alert('No se puede asignar el chat. Usuario no identificado.');
      return;
    }

    const chatId = parseInt(selectedChatId);
    if (isNaN(chatId)) return;

    try {
      setLoading(true);
      // Asignar el chat al usuario en sesión
      const response = await chatApi.updateChat(chatId, { 
        assigned_to: currentUser.UserId 
      });
      
      if (response.status || response.success) {
        // Si la respuesta incluye el chat actualizado, usar esos datos
        const updatedChat = response.data;
        if (updatedChat) {
          // Adaptar el chat actualizado de la API
          const adaptedChat = adaptApiChatToConversation(updatedChat);
          
          // Actualizar el estado local con los datos de la API
          setConversations((prev) =>
            prev.map((conv) => {
              if (conv.id === selectedChatId) {
                return {
                  ...conv,
                  status: adaptedChat.status,
                  label: adaptedChat.label,
                };
              }
              return conv;
            })
          );
        } else {
          // Si no viene el chat en la respuesta, actualizar manualmente
          setConversations((prev) =>
            prev.map((conv) => {
              if (conv.id === selectedChatId) {
                return {
                  ...conv,
                  status: {
                    ...conv.status,
                    assignedAgent: {
                      id: currentUser.UserId.toString(),
                      name: currentUser.FullName || currentUser.Username,
                    },
                  },
                };
              }
              return conv;
            })
          );
        }
        // Recargar chats para obtener la información actualizada desde el servidor
        await loadChats();
      }
    } catch (error) {
      console.error('Error al asignar el chat:', error);
      alert('Error al asignar el chat');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Función para cambiar la tienda asignada al chat
   * @param storeId - ID de la tienda a asignar
   */
  const handleChangeStore = async (storeId: number | string) => {
    if (!selectedChatId) return;

    const chatId = parseInt(selectedChatId);
    if (isNaN(chatId)) return;

    try {
      setLoading(true);
      // Actualizar la tienda del chat
      const response = await chatApi.updateChat(chatId, { 
        store_id: typeof storeId === 'string' ? parseInt(storeId) : storeId 
      });
      
      if (response.status || response.success) {
        // Si la respuesta incluye el chat actualizado, usar esos datos
        const updatedChat = response.data;
        if (updatedChat) {
          const adaptedChat = adaptApiChatToConversation(updatedChat);
          
          // Actualizar el estado local con los datos de la API
          setConversations((prev) =>
            prev.map((conv) => {
              if (conv.id === selectedChatId) {
                return {
                  ...conv,
                  store: adaptedChat.store,
                };
              }
              return conv;
            })
          );
        } else {
          // Si no viene el chat en la respuesta, actualizar manualmente
          const selectedStore = storesList?.find(
            (store) => store.prefix_id.toString() === storeId.toString()
          );
          
          if (selectedStore) {
            setConversations((prev) =>
              prev.map((conv) => {
                if (conv.id === selectedChatId) {
                  return {
                    ...conv,
                    store: {
                      id: selectedStore.prefix_id.toString(),
                      name: selectedStore.name,
                    },
                  };
                }
                return conv;
              })
            );
          }
        }
        // Recargar chats para obtener la información actualizada desde el servidor
        await loadChats();
      }
    } catch (error) {
      console.error('Error al cambiar la tienda del chat:', error);
      alert('Error al cambiar la tienda del chat');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Función para cerrar un chat
   * Cambia el estado a 'closed' y la etiqueta a 'cerrado'
   */
  const handleCloseChat = async () => {
    if (!selectedChatId) return;

    const chatId = parseInt(selectedChatId);
    if (isNaN(chatId)) return;

    try {
      setLoading(true);
      // Actualizar en el backend
      const response = await chatApi.updateChat(chatId, { 
        status: ChatStatus.CERRADO 
      });
      
      if (response.status || response.success) {
        // Actualizar el estado local
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id === selectedChatId) {
              return {
                ...conv,
                status: { ...conv.status, status: 'closed' },
                label: 'cerrado' as ChatLabel,
              };
            }
            return conv;
          })
        );
      }
    } catch (error) {
      console.error('Error al cerrar el chat:', error);
      alert('Error al cerrar el chat');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Mapea una etiqueta a su estado correspondiente en la API
   * @param label - Etiqueta del chat
   * @returns Estado correspondiente en ChatStatus
   */
  const mapLabelToStatus = (label: ChatLabel): ChatStatus => {
    const labelToStatusMap: Record<ChatLabel, ChatStatus> = {
      'por-atender': ChatStatus.POR_ATENDER,
      'atendido': ChatStatus.ATENDIDO,
      'cerrado': ChatStatus.CERRADO,
      'urgencia': ChatStatus.URGENTE,
    };
    return labelToStatusMap[label];
  };

  /**
   * Función para cambiar la etiqueta de un chat
   * Actualiza tanto la etiqueta como el estado en el backend
   * @param label - Nueva etiqueta a asignar
   */
  const handleChangeLabel = async (label: ChatLabel) => {
    if (!selectedChatId) return;

    const chatId = parseInt(selectedChatId);
    if (isNaN(chatId)) return;

    try {
      setLoading(true);
      // Mapear la etiqueta al estado correspondiente
      const status = mapLabelToStatus(label);
      
      // Actualizar en el backend
      const response = await chatApi.updateChat(chatId, { status });
      
      if (response.status || response.success) {
        // Actualizar el estado local después de la respuesta exitosa
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id === selectedChatId) {
              return {
                ...conv,
                label,
                status: {
                  ...conv.status,
                  status: label === 'cerrado' ? 'closed' : 'open',
                },
              };
            }
            return conv;
          })
        );
        setShowLabelDropdown(false);
      }
    } catch (error) {
      console.error('Error al actualizar la etiqueta del chat:', error);
      alert('Error al actualizar la etiqueta del chat');
    } finally {
      setLoading(false);
    }
  };

  // ========== EFECTOS ==========

  /**
   * Efecto para cargar chats al montar el componente
   */
  useEffect(() => {
    loadChats();
  }, []);

  /**
   * Efecto para conectar Socket.IO y escuchar nuevos mensajes
   */
  useEffect(() => {
    // Conectar Socket.IO
    socketService.connect();

    // Handler para nuevos mensajes
    const handleNuevoMensaje = (data: NuevoMensajeEvent) => {
      const mensaje = data.mensaje || data.message;
      const adaptedMessage = adaptApiMensajeToMessage(mensaje);
      const chatIdString = data.chat_id.toString();

      // Actualizar el lastMessage para el chat correspondiente (tanto si está seleccionado como si no)
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id === chatIdString) {
            // Si es del chat seleccionado, agregarlo a la lista de mensajes
            if (selectedChatId === chatIdString) {
              const updatedMessages = [...conv.messages, adaptedMessage];
              return {
                ...conv,
                messages: updatedMessages,
                lastMessage: adaptedMessage,
              };
            } else {
              // Si no está seleccionado, solo actualizar el lastMessage
              return {
                ...conv,
                lastMessage: adaptedMessage,
              };
            }
          }
          return conv;
        })
      );

      // Actualizar lista de chats para actualizar unread_count (sin perder los mensajes ni el lastMessage)
      loadChats();
    };

    // Escuchar nuevos mensajes
    socketService.onNuevoMensaje(handleNuevoMensaje);

    // Limpiar al desmontar
    return () => {
      socketService.offNuevoMensaje(handleNuevoMensaje);
    };
  }, [selectedChatId]);

  /**
   * Efecto para reordenar conversaciones cuando hay nuevos mensajes
   * Las conversaciones se ordenan por updated_at (más recientes primero)
   */
  useEffect(() => {
    setConversations((prev) =>
      [...prev].sort((a, b) => {
        // Ordenar por lastMessage timestamp si existe, sino mantener orden
        if (!a.lastMessage || !b.lastMessage) return 0;
        return b.lastMessage.timestamp.getTime() - a.lastMessage.timestamp.getTime();
      })
    );
  }, [conversations.map((c) => c.lastMessage?.id).join(',')]);

  // ========== RENDER ==========

  return (
    <div
      className="d-flex h-100"
      style={{
        height: '100%',
        maxHeight: '100%',
        minHeight: 0,
        overflow: 'hidden',
      }}
    >
      <Row className="g-0 w-100 m-0" style={{ height: '100%', minHeight: '100%' }}>
        {/* ========== PANEL IZQUIERDO: LISTA DE CHATS ========== */}
        <Col
          xs={12}
          md={4}
          lg={3}
          className="d-flex flex-column p-0"
          style={{
            height: '100%',
            maxHeight: '100%',
            minHeight: '100%',
            overflow: 'hidden',
            borderRight: '1px solid var(--bs-border-color)',
            position: 'relative',
            backgroundColor: 'var(--bs-body-bg)',
          }}
        >
          <div style={{ height: '100%', width: '100%' }}>
            <ChatList
              conversations={conversations}
              selectedChatId={selectedChatId}
              onSelectChat={handleSelectChat}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              loading={loadingChats}
              onNewChat={() => setShowNewChatModal(true)}
            />
          </div>
        </Col>

        {/* ========== PANEL DERECHO: VISTA DEL CHAT ========== */}
        <Col
          xs={12}
          md={8}
          lg={9}
          className="d-flex flex-column p-0"
          style={{
            height: '100%',
            overflow: 'hidden',
          }}
        >
          {selectedChat ? (
            <div
              className="d-flex flex-column h-100"
              style={{ 
                height: '100%', 
                maxHeight: '100%',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Header del chat con información del cliente y controles */}
              <div style={{ flexShrink: 0, flexGrow: 0 }}>
                <ChatHeader
                  conversation={selectedChat}
                  onCloseChat={handleCloseChat}
                  onLabelChange={handleChangeLabel}
                  onAssignToMe={handleAssignToMe}
                  onChangeStore={handleChangeStore}
                  storesList={storesList || []}
                  currentUserId={currentUser?.UserId}
                  showDropdown={showDropdown}
                  onToggleDropdown={setShowDropdown}
                  showLabelDropdown={showLabelDropdown}
                  onToggleLabelDropdown={setShowLabelDropdown}
                />
              </div>

              {/* Área de mensajes - debe tener scroll interno */}
              <div style={{ 
                flex: '1 1 0%', 
                minHeight: 0, 
                maxHeight: '100%',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                <ChatMessages messages={selectedChat.messages} loading={loadingMessages} />
              </div>

              {/* Caja de envío de mensajes - siempre visible en la parte inferior */}
              <div style={{ 
                flexShrink: 0, 
                flexGrow: 0,
                position: 'relative',
                zIndex: 10,
                backgroundColor: 'var(--bs-body-bg)'
              }}>
                <ChatInput
                  newMessage={newMessage}
                  setNewMessage={setNewMessage}
                  selectedFiles={selectedFiles}
                  setSelectedFiles={setSelectedFiles}
                  onSendMessage={() => handleSendMessage()}
                  onRetrySend={handleRetrySend}
                  failedMessage={failedMessage}
                  isDisabled={selectedChat.status.status === 'closed' || sendingMessage}
                  isChatClosed={selectedChat.status.status === 'closed'}
                />
              </div>
            </div>
          ) : (
            // Mensaje cuando no hay chat seleccionado
            <div 
              className="d-flex align-items-center justify-content-center w-100"
              style={{ 
                backgroundColor: 'var(--bs-secondary-bg)',
                height: '100%',
                minHeight: '100%',
                padding: '2rem',
                position: 'relative',
              }}
            >
              <div 
                className="text-center" 
                style={{ 
                  color: 'var(--bs-body-color)',
                  maxWidth: '400px',
                  margin: 'auto',
                }}
              >
                <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ 
                      color: 'var(--bs-secondary-color)',
                      opacity: 0.5
                    }}
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <p className="fs-3 mb-3 fw-semibold" style={{ color: 'var(--bs-body-color)' }}>
                  Selecciona una conversación
                </p>
                <p className="fs-6 text-muted mb-0">
                  Elige un chat de la lista para comenzar a conversar
                </p>
              </div>
            </div>
          )}
        </Col>
      </Row>

      {/* Modal para crear nuevo chat */}
      <NewChatModal
        show={showNewChatModal}
        onHide={() => setShowNewChatModal(false)}
      />
    </div>
  );
};

export default ChatView;
