import { FC, useState, useEffect, useMemo } from "react";
import { Modal, Button } from "react-bootstrap";
import { KTIcon } from "../../../../../_metronic/helpers";
import { IServiceSheetByStateItem } from "../../../../../domain/models/admin/ServiceSheet/ModuleModel";

interface ViewObservationsModalProps {
  show: boolean;
  onClose: () => void;
  serviceSheet: IServiceSheetByStateItem | null;
}

const API_URL = import.meta.env.VITE_APP_API_URL;

// Función para construir la URL completa
const buildFullUrl = (url: string): string => {
  if (!url) return "";
  
  // Si ya es una URL completa (http:// o https://), retornarla tal cual
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  
  // Si empieza con /, agregar el API_URL
  if (url.startsWith("/")) {
    return `${API_URL}${url}`;
  }
  
  // Si no empieza con /, agregar / y luego el API_URL
  return `${API_URL}/${url}`;
};

// Interfaz para items de multimedia
interface MediaItem {
  id?: number;
  url: string;
  type?: string;
  mime_type?: string;
}

// Función para determinar si una URL es de video o imagen
const isVideoUrl = (url: string): boolean => {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();
  const videoExtensions = ['.mp4', '.mpeg', '.mov', '.avi', '.webm', '.wmv', '.mkv', '.flv', '.3gp'];
  const videoMimeTypes = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo', 'video/webm', 'video/x-ms-wmv'];
  
  // Verificar por extensión
  if (videoExtensions.some(ext => lowerUrl.includes(ext))) {
    return true;
  }
  
  // Verificar por tipo MIME en la URL
  if (videoMimeTypes.some(mime => lowerUrl.includes(mime))) {
    return true;
  }
  
  return false;
};

// Función para parsear multimedia que pueden venir como string JSON o array
const parseMediaArray = (data: any): MediaItem[] => {
  if (!data) return [];
  
  // Si es un array
  if (Array.isArray(data)) {
    return data
      .map((item) => {
        // Si el item es un objeto con propiedad 'url'
        if (typeof item === "object" && item !== null && "url" in item) {
          const url = item.url || "";
          return {
            id: item.id,
            url: url,
            type: item.type || item.mime_type,
            mime_type: item.mime_type || item.type,
          };
        }
        // Si es un string, construir la URL completa
        if (typeof item === "string") {
          return {
            url: buildFullUrl(item),
            type: isVideoUrl(item) ? "video" : "image",
          };
        }
        return null;
      })
      .filter((item): item is MediaItem => Boolean(item && item.url));
  }
  
  // Si es un string, intentar parsearlo como JSON
  if (typeof data === "string") {
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => {
            if (typeof item === "object" && item !== null && "url" in item) {
              const url = item.url || "";
              return {
                id: item.id,
                url: url,
                type: item.type || item.mime_type,
                mime_type: item.mime_type || item.type,
              };
            }
            if (typeof item === "string") {
              return {
                url: buildFullUrl(item),
                type: isVideoUrl(item) ? "video" : "image",
              };
            }
            return null;
          })
          .filter((item): item is MediaItem => Boolean(item && item.url));
      }
      // Si es un string simple, tratarlo como una URL
      return [{
        url: buildFullUrl(data),
        type: isVideoUrl(data) ? "video" : "image",
      }].filter(Boolean);
    } catch {
      // Si no es JSON válido, tratarlo como una URL simple
      return [{
        url: buildFullUrl(data),
        type: isVideoUrl(data) ? "video" : "image",
      }].filter(Boolean);
    }
  }
  
  return [];
};

export const ViewObservationsModal: FC<ViewObservationsModalProps> = ({
  show,
  onClose,
  serviceSheet,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // Resetear selección al cerrar
  useEffect(() => {
    if (!show) {
      setSelectedImageIndex(null);
    }
  }, [show]);

  // Parsear multimedia usando useMemo para evitar recalcular
  const { mediaItems, observation } = useMemo(() => {
    if (!serviceSheet) {
      return { mediaItems: [], observation: "" };
    }

    // Obtener la observación (puede estar en technician_observations o observations)
    const obs = serviceSheet.technician_observations || serviceSheet.observations || "";
    
    // Debug: ver qué datos vienen del backend
    console.log("ServiceSheet data:", serviceSheet);
    console.log("observation_images raw:", serviceSheet.observation_images);
    console.log("observation_videos raw:", serviceSheet.observation_videos);
    
    // Combinar todos los archivos multimedia en un solo array
    const allMedia: MediaItem[] = [];
    
    // Agregar imágenes/videos de observation_images
    if (serviceSheet.observation_images) {
      const parsedImages = parseMediaArray(serviceSheet.observation_images);
      allMedia.push(...parsedImages);
    }
    
    // Agregar videos de observation_videos (si existe)
    if (serviceSheet.observation_videos) {
      const parsedVideos = parseMediaArray(serviceSheet.observation_videos);
      allMedia.push(...parsedVideos);
    }
    
    // Si no hay observation_images ni observation_videos, buscar en otros campos posibles
    // (por si el backend devuelve todo en un solo campo)
    if (allMedia.length === 0) {
      // Intentar buscar en campos genéricos que puedan contener multimedia
      const possibleFields = [
        (serviceSheet as any).observation_media,
        (serviceSheet as any).media,
        (serviceSheet as any).attachments,
      ];
      
      for (const field of possibleFields) {
        if (field) {
          const parsed = parseMediaArray(field);
          if (parsed.length > 0) {
            allMedia.push(...parsed);
            break;
          }
        }
      }
    }
    
    // Determinar tipo de cada item basándose en la URL si no tiene tipo
    const mediaWithTypes = allMedia.map(item => {
      if (!item.type && !item.mime_type) {
        return {
          ...item,
          type: isVideoUrl(item.url) ? "video" : "image",
        };
      }
      return item;
    });
    
    console.log("Parsed media items:", mediaWithTypes);
    
    return { mediaItems: mediaWithTypes, observation: obs };
  }, [serviceSheet]);

  if (!serviceSheet) return null;

  // Si no hay observación ni archivos, mostrar mensaje
  const hasContent = observation.trim() || mediaItems.length > 0;

  return (
    <Modal show={show} onHide={onClose} centered size="xl" fullscreen="lg-down">
      <Modal.Header closeButton>
        <Modal.Title className="d-flex align-items-center gap-2">
          <KTIcon iconName="information-5" className="fs-2 text-danger" />
          <span>Observaciones - Hoja de Servicio #{serviceSheet.id}</span>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!hasContent ? (
          <div className="text-center py-5">
            <KTIcon iconName="information-5" className="fs-3x text-muted mb-3" />
            <p className="text-muted">No hay observaciones registradas para esta hoja de servicio.</p>
          </div>
        ) : (
          <div>
            {/* Observación de texto */}
            {observation.trim() && (
              <div className="mb-4">
                <h6 className="mb-2 fw-bold">
                  <KTIcon iconName="document" className="fs-6 me-2" />
                  Descripción de la Observación
                </h6>
                <div className="bg-light p-3 rounded border">
                  <p className="mb-0" style={{ whiteSpace: "pre-wrap" }}>
                    {observation}
                  </p>
                </div>
              </div>
            )}

            {/* Multimedia - Imágenes y Videos */}
            {mediaItems.length > 0 && (
              <div className="mb-4">
                <h6 className="mb-3 fw-bold">
                  <KTIcon iconName="picture" className="fs-6 me-2" />
                  Archivos Multimedia ({mediaItems.length})
                </h6>
                <div className="row g-3">
                  {mediaItems.map((item, index) => {
                    const isVideo = isVideoUrl(item.url) || 
                                   (item.type && item.type.toLowerCase().startsWith("video")) ||
                                   (item.mime_type && item.mime_type.toLowerCase().startsWith("video"));
                    
                    if (isVideo) {
                      return (
                        <div key={item.id || index} className="col-12 col-md-6">
                          <div className="position-relative rounded border overflow-hidden bg-dark">
                            <video
                              src={item.url}
                              controls
                              className="w-100"
                              style={{ maxHeight: "400px" }}
                              onError={(e) => {
                                console.error("Error al cargar video:", item.url);
                              }}
                            />
                            <div className="position-absolute top-0 end-0 m-2">
                              <span className="badge badge-light">
                                Video {index + 1}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    } else {
                      return (
                        <div key={item.id || index} className="col-6 col-md-4 col-lg-3">
                          <div
                            className="position-relative rounded border overflow-hidden"
                            style={{ cursor: "pointer", aspectRatio: "1" }}
                            onClick={() => setSelectedImageIndex(index)}
                          >
                            <img
                              src={item.url}
                              alt={`Observación ${index + 1}`}
                              className="w-100 h-100"
                              style={{ objectFit: "cover" }}
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                console.error("Error al cargar imagen:", item.url);
                                target.src = "https://via.placeholder.com/300?text=Error+al+cargar";
                              }}
                              onLoad={() => {
                                console.log("Imagen cargada exitosamente:", item.url);
                              }}
                            />
                            <div className="position-absolute top-0 end-0 m-2">
                              <span className="badge badge-light">
                                {index + 1}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    }
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
      </Modal.Footer>

      {/* Modal para ver imagen en grande */}
      {selectedImageIndex !== null && mediaItems[selectedImageIndex] && !isVideoUrl(mediaItems[selectedImageIndex].url) && (
        <Modal
          show={selectedImageIndex !== null}
          onHide={() => setSelectedImageIndex(null)}
          centered
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>Imagen {selectedImageIndex + 1}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-0">
            <img
              src={mediaItems[selectedImageIndex].url}
              alt={`Observación ${selectedImageIndex + 1}`}
              className="w-100"
              style={{ maxHeight: "70vh", objectFit: "contain" }}
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setSelectedImageIndex(null)}>
              Cerrar
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Modal>
  );
};

