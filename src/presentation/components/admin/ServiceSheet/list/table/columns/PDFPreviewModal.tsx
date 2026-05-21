// import { FC, useState, useEffect, useRef, useCallback } from "react";
// import { Modal, Button } from "react-bootstrap";
// import { getReport, getReportWithSignature } from "../../../../../../../application/useCases/admin/ServiceSheet/delete";
// import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
// import { ID } from "../../../../../../../_metronic/helpers";

// interface PDFPreviewModalProps {
//   show: boolean;
//   onClose: () => void;
//   serviceSheetId: ID | null;
//   clientName?: string;
//   clientLastnames?: string;
//   clientDocumentNumber?: string;
//   vehicleSerialCode?: string;
//   urlFile?: string | null;
//   onSigned?: () => void; // Callback para recargar la lista después de firmar
// }

// export const PDFPreviewModal: FC<PDFPreviewModalProps> = ({
//   show,
//   onClose,
//   serviceSheetId,
//   clientName,
//   clientLastnames,
//   clientDocumentNumber,
//   vehicleSerialCode,
//   urlFile,
//   onSigned,
// }) => {
//   const { notificationService } = useAlertContext();
//   const [pdfUrl, setPdfUrl] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const pdfUrlRef = useRef<string | null>(null);
//   const signedUrlRef = useRef<string | null>(null); // URL después de firmar (tiene prioridad)
//   const previousServiceSheetIdRef = useRef<ID | null>(null); // Para detectar cambios de serviceSheetId
//   const previousUrlFileRef = useRef<string | null>(null); // Para detectar cambios de urlFile
//   const iframeKeyRef = useRef<number>(0); // Contador para forzar re-render del iframe
  
//   // Función para verificar si es una URL externa (http/https)
//   const isExternalUrl = (url: string | null): boolean => {
//     if (!url) return false;
//     return url.startsWith('http://') || url.startsWith('https://');
//   };
  
//   // Función para obtener la URL del PDF usando Google Viewer para URLs externas
//   const getPdfViewerUrl = (url: string): string => {
//     if (isExternalUrl(url)) {
//       // Usar Google Viewer para URLs externas (evita problemas de CORS)
//       return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
//     }
//     return url;
//   };

//   // Función para agregar cache buster a la URL (fuerza actualización del iframe)
//   const addCacheBuster = (url: string): string => {
//     if (!url) return url;
//     const separator = url.includes('?') ? '&' : '?';
//     return `${url}${separator}_t=${Date.now()}`;
//   };

//   // Firma
//   const [showSignature, setShowSignature] = useState(false);
//   const [signing, setSigning] = useState(false);
//   const signingRef = useRef<boolean>(false); // Ref para el estado de signing (evita problemas de timing)
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
//   const isDrawingRef = useRef(false);
//   const lastPointRef = useRef<{ x: number; y: number } | null>(null);
//   const [hasStroke, setHasStroke] = useState(false);

//   const setupCanvas = useCallback(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const parent = canvas.parentElement;
//     const width = parent ? parent.clientWidth : 600;
//     const height = 280;
//     canvas.width = width * 2;
//     canvas.height = height * 2;
//     canvas.style.width = `${width}px`;
//     canvas.style.height = `${height}px`;

//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;
//     ctx.scale(2, 2);
//     ctx.lineCap = "round";
//     ctx.lineJoin = "round";
//     ctx.strokeStyle = "#111827";
//     ctx.lineWidth = 2;
//     ctx.fillStyle = "#ffffff";
//     ctx.fillRect(0, 0, width, height);
//     ctxRef.current = ctx;
//     setHasStroke(false);
//   }, []);

//   const getCanvasPoint = (e: MouseEvent | TouchEvent) => {
//     const canvas = canvasRef.current!;
//     const rect = canvas.getBoundingClientRect();
//     let clientX = 0;
//     let clientY = 0;
//     if ("touches" in e) {
//       const t = e.touches[0] || e.changedTouches[0];
//       clientX = t.clientX;
//       clientY = t.clientY;
//     } else {
//       clientX = (e as MouseEvent).clientX;
//       clientY = (e as MouseEvent).clientY;
//     }
//     const x = clientX - rect.left;
//     const y = clientY - rect.top;
//     return { x, y };
//   };

//   const handleStartDraw = (e: MouseEvent | TouchEvent) => {
//     e.preventDefault();
//     isDrawingRef.current = true;
//     lastPointRef.current = getCanvasPoint(e);
//   };

//   const handleMoveDraw = (e: MouseEvent | TouchEvent) => {
//     if (!isDrawingRef.current || !ctxRef.current) return;
//     e.preventDefault();
//     const ctx = ctxRef.current;
//     const current = getCanvasPoint(e);
//     const last = lastPointRef.current || current;
//     ctx.beginPath();
//     ctx.moveTo(last.x, last.y);
//     ctx.lineTo(current.x, current.y);
//     ctx.stroke();
//     lastPointRef.current = current;
//     setHasStroke(true);
//   };

//   const handleEndDraw = (e: MouseEvent | TouchEvent) => {
//     e.preventDefault();
//     isDrawingRef.current = false;
//     lastPointRef.current = null;
//   };

//   const clearCanvas = () => {
//     const canvas = canvasRef.current;
//     const ctx = ctxRef.current;
//     if (!canvas || !ctx) return;
//     ctx.save();
//     ctx.setTransform(1, 0, 0, 1, 0, 0);
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     ctx.restore();
//     setupCanvas();
//   };

//   const loadPDF = useCallback(async () => {
//     if (!serviceSheetId) return;

//     // Si ya existe url_file, usarlo directamente sin hacer petición
//     if (urlFile) {
//       const urlWithCacheBuster = addCacheBuster(urlFile);
//       setPdfUrl(urlWithCacheBuster);
//       setLoading(false);
//       return;
//     }

//     setLoading(true);
//     setError(null);
    
//     // Incrementar el contador para forzar re-render del iframe
//     iframeKeyRef.current += 1;
    
//     // Guardar el serviceSheetId actual para verificar después de la petición
//     const currentServiceSheetId = serviceSheetId;

//     try {
//       const blob = await getReport({ id: Number(serviceSheetId) });
      
//       // Verificar que el serviceSheetId no haya cambiado mientras se cargaba
//       if (previousServiceSheetIdRef.current !== currentServiceSheetId) {
//         // Si cambió, no actualizar el estado (el blob se limpiará automáticamente)
//         return;
//       }
      
//       const url = window.URL.createObjectURL(blob);
//       pdfUrlRef.current = url;
//       setPdfUrl(url);
//     } catch (error) {
//       console.error("Error al obtener el reporte:", error);
//       setError("Ocurrió un error al intentar obtener el reporte PDF.");
//       notificationService.error("Ocurrió un error al intentar obtener el reporte PDF.");
//     } finally {
//       setLoading(false);
//     }
//   }, [serviceSheetId, urlFile, notificationService]);

//   useEffect(() => {
//     if (show && serviceSheetId) {
//       // Detectar si cambió el serviceSheetId o urlFile (nuevo PDF)
//       const serviceSheetChanged = previousServiceSheetIdRef.current !== serviceSheetId;
//       const urlFileChanged = previousUrlFileRef.current !== urlFile;
      
//       // Si cambió el serviceSheetId o urlFile, limpiar estados anteriores INMEDIATAMENTE
//       if (serviceSheetChanged || urlFileChanged) {
//         // Limpiar el pdfUrl inmediatamente para evitar mostrar el PDF anterior
//         setPdfUrl(null);
//         setError(null);
//         setLoading(true); // Mostrar loading inmediatamente
        
//         // Limpiar URL firmada si cambió el documento
//         if (serviceSheetChanged) {
//           signedUrlRef.current = null;
//           // Incrementar el contador para forzar re-render del iframe
//           iframeKeyRef.current += 1;
//         }
        
//         // Limpiar blob URL anterior si existe
//         if (pdfUrlRef.current && !isExternalUrl(pdfUrlRef.current)) {
//           window.URL.revokeObjectURL(pdfUrlRef.current);
//           pdfUrlRef.current = null;
//         }
        
//         // Actualizar refs
//         previousServiceSheetIdRef.current = serviceSheetId;
//         previousUrlFileRef.current = urlFile || null;
//       }
      
//       // Si hay una URL firmada (de la respuesta), tiene prioridad absoluta
//       // Pero solo si no cambió el serviceSheetId (es el mismo documento)
//       if (signedUrlRef.current && !serviceSheetChanged) {
//         const urlWithCacheBuster = addCacheBuster(signedUrlRef.current);
//         setPdfUrl(urlWithCacheBuster);
//         setLoading(false);
//         return;
//       }
      
//       // Si hay urlFile, usarlo directamente (puede venir después de recargar la lista)
//       if (urlFile) {
//         // Si cambió el urlFile o el serviceSheetId, forzar actualización con cache buster
//         if (urlFileChanged || serviceSheetChanged) {
//           const urlWithCacheBuster = addCacheBuster(urlFile);
//           setPdfUrl(urlWithCacheBuster);
//           setLoading(false);
//         } else {
//           // Verificar si el pdfUrl actual corresponde al urlFile
//           setPdfUrl((currentPdfUrl) => {
//             if (!currentPdfUrl) {
//               // Si no hay pdfUrl, establecerlo con cache buster
//               return addCacheBuster(urlFile);
//             }
//             // Remover cache buster para comparar la URL base
//             const currentUrlBase = currentPdfUrl.split('?')[0].split('&')[0];
//             if (urlFile !== currentUrlBase) {
//               // Si es diferente, actualizar con cache buster
//               return addCacheBuster(urlFile);
//             }
//             // Si es el mismo, mantener el actual (que ya tiene cache buster)
//             return currentPdfUrl;
//           });
//           setLoading(false);
//         }
//       } else {
//         // Solo cargar PDF si no hay urlFile
//         if (serviceSheetChanged || !pdfUrl) {
//           loadPDF();
//         }
//       }
//     } else {
//       // Limpiar TODO cuando se cierra el modal
//       if (pdfUrlRef.current) {
//         window.URL.revokeObjectURL(pdfUrlRef.current);
//         pdfUrlRef.current = null;
//       }
//       signedUrlRef.current = null; // Limpiar también la URL firmada
//       previousServiceSheetIdRef.current = null;
//       previousUrlFileRef.current = null;
//       iframeKeyRef.current = 0; // Resetear el contador
//       setPdfUrl(null);
//       setError(null);
//       setLoading(false);
//     }
//   }, [show, serviceSheetId, urlFile, loadPDF]);

//   // Este efecto ya no es necesario, la lógica está en el useEffect principal

//   useEffect(() => {
//     return () => {
//       // Limpiar URL al desmontar
//       if (pdfUrlRef.current) {
//         window.URL.revokeObjectURL(pdfUrlRef.current);
//       }
//     };
//   }, []);

//   // Efecto para prevenir scroll del body cuando está cargando
//   useEffect(() => {
//     if (loading) {
//       // Guardar el estilo original del body
//       const originalStyle = window.getComputedStyle(document.body).overflow;
//       // Prevenir scroll
//       document.body.style.overflow = 'hidden';
      
//       return () => {
//         // Restaurar el estilo original cuando termine la carga
//         document.body.style.overflow = originalStyle;
//       };
//     }
//   }, [loading]);

//   const generateFileName = (): string => {
//     const parts: string[] = [];
    
//     // Agregar nombre del cliente
//     if (clientName) {
//       parts.push(clientName.trim().replace(/[^a-zA-Z0-9]/g, "_"));
//     }
    
//     // Agregar apellidos del cliente
//     if (clientLastnames) {
//       parts.push(clientLastnames.trim().replace(/[^a-zA-Z0-9]/g, "_"));
//     }
    
//     // Agregar DNI
//     if (clientDocumentNumber) {
//       parts.push(clientDocumentNumber.trim().replace(/[^a-zA-Z0-9]/g, "_"));
//     }
    
//     // Agregar código serial del vehículo
//     if (vehicleSerialCode) {
//       parts.push(vehicleSerialCode.trim().replace(/[^a-zA-Z0-9]/g, "_"));
//     }
    
//     // Si no hay datos, usar el ID como fallback
//     if (parts.length === 0 && serviceSheetId) {
//       parts.push(`hoja-servicio-${serviceSheetId}`);
//     } else if (parts.length === 0) {
//       parts.push("hoja-servicio");
//     }
    
//     return `${parts.join("_")}.pdf`;
//   };

//   const handleDownload = () => {
//     if (!pdfUrl || !serviceSheetId) return;

//     const fileName = generateFileName();
//     const link = document.createElement("a");
//     link.href = pdfUrl;
//     link.download = fileName;
//     // Para URLs externas, abrir en nueva pestaña si el download no funciona
//     link.target = "_blank";
//     link.rel = "noopener noreferrer";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const handleCopyLink = () => {
//     // Usar la URL actual del PDF (puede ser urlFile inicial o la URL después de firmar)
//     const urlToCopy = pdfUrl || urlFile;
//     if (!urlToCopy) return;
    
//     navigator.clipboard.writeText(urlToCopy).then(() => {
//       notificationService.success("Link copiado al portapapeles");
//     }).catch(() => {
//       notificationService.error("No se pudo copiar el link");
//     });
//   };

//   const handleClose = () => {
//     // No permitir cerrar mientras se está generando el PDF
//     if (signingRef.current || signing) {
//       notificationService.info("Por favor espera a que termine de generarse el PDF.");
//       return;
//     }
    
//     if (pdfUrlRef.current) {
//       window.URL.revokeObjectURL(pdfUrlRef.current);
//       pdfUrlRef.current = null;
//     }
//     signedUrlRef.current = null; // Limpiar la URL firmada al cerrar
//     previousServiceSheetIdRef.current = null; // Limpiar refs
//     previousUrlFileRef.current = null;
//     setPdfUrl(null);
//     setError(null);
//     onClose();
//   };

//   const openSignature = () => {
//     setShowSignature(true);
//     setTimeout(() => {
//       setupCanvas();
//     }, 0);
//   };

//   const handleSigned = async () => {
//     if (!serviceSheetId || !canvasRef.current) return;
//     if (!hasStroke) {
//       notificationService.error("Debes dibujar tu firma antes de continuar.");
//       return;
//     }
//     // Establecer signing ANTES de cualquier operación asíncrona
//     // Usar tanto el estado como el ref para asegurar que se actualice inmediatamente
//     signingRef.current = true;
//     setSigning(true);
    
//     try {
//       const dataUrl = canvasRef.current.toDataURL("image/png");
//       const response = await getReportWithSignature({
//         id: Number(serviceSheetId),
//         img_firma: dataUrl,
//       });
      
//       // Revoke previous blob URL if any (solo si es un blob URL local)
//       if (pdfUrlRef.current) {
//         window.URL.revokeObjectURL(pdfUrlRef.current);
//         pdfUrlRef.current = null;
//       }
      
//       // Guardar la URL firmada en el ref para que tenga prioridad (sin cache buster)
//       signedUrlRef.current = response.url;
      
//       // Usar la URL directamente del backend (no es un blob URL local)
//       // Agregar cache buster para forzar la actualización del iframe y evitar caché
//       const urlWithCacheBuster = addCacheBuster(response.url);
//       setPdfUrl(urlWithCacheBuster);
//       setShowSignature(false);
//       notificationService.success("Documento firmado correctamente.");
      
//       // Recargar la lista para actualizar los campos url_file y status_process
//       // Usar setTimeout para asegurar que el estado se actualice antes de recargar
//       if (onSigned) {
//         // Esperar un momento para que el estado se actualice, luego ejecutar el callback
//         setTimeout(async () => {
//           try {
//             await onSigned();
//             // Después de recargar, mantener la URL firmada (no sobrescribir con urlFile)
//             // La URL firmada seguirá teniendo prioridad mientras el modal esté abierto
//           } catch (error) {
//             console.error("Error al recargar la lista después de firmar:", error);
//           }
//         }, 100);
//       }
//     } catch (err) {
//       console.error(err);
//       notificationService.error("No se pudo generar el PDF firmado.");
//     } finally {
//       // Limpiar tanto el estado como el ref
//       signingRef.current = false;
//       setSigning(false);
//     }
//   };

//   // Función wrapper para onHide que previene el cierre mientras se genera
//   const handleModalHide = (event?: any) => {
//     // Usar el ref para verificar el estado actual (evita problemas de timing con el estado)
//     if (signingRef.current || signing) {
//       // Prevenir el cierre si se está generando
//       if (event) {
//         event.preventDefault();
//         event.stopPropagation();
//       }
//       notificationService.info("Por favor espera a que termine de generarse el PDF.");
//       return false; // Retornar false para prevenir el cierre
//     }
//     handleClose();
//   };
  
//   // Sincronizar el ref con el estado
//   useEffect(() => {
//     signingRef.current = signing;
//   }, [signing]);

//   return (
//     <>
//       {/* Overlay global que bloquea toda la ventana durante la carga */}
//       {loading && (
//         <div
//           className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-75"
//           style={{
//             zIndex: 99999,
//             pointerEvents: 'auto',
//           }}
//         >
//           <div
//             className="bg-white text-muted fw-medium rounded shadow-lg p-16 text-center d-flex flex-column align-items-center"
//             style={{ minWidth: '300px' }}
//           >
//             <div
//               className="spinner-border text-primary"
//               style={{ width: "4rem", height: "4rem" }}
//               role="status"
//             >
//               <span className="visually-hidden">Cargando PDF...</span>
//             </div>
//             <p className="fs-2 mt-4">Cargando PDF...</p>
//             <p className="fs-6 mt-2 text-muted">Por favor espere...</p>
//           </div>
//         </div>
//       )}
//       <Modal
//         show={show}
//         onHide={handleModalHide} // Usar wrapper que previene el cierre
//         centered
//         keyboard={!signing && !signingRef.current} // Deshabilitar tecla ESC mientras se genera
//         backdrop={signing || signingRef.current ? "static" : true} // No permitir cerrar haciendo click fuera mientras se genera
//         size="xl"
//         fullscreen="lg-down"
//       >
//       <Modal.Header closeButton={!signing && !signingRef.current}>
//         <Modal.Title>
//           <div className="d-flex align-items-center gap-2">
//             <i className="ki-duotone ki-file-down fs-2">
//               <span className="path1"></span>
//               <span className="path2"></span>
//             </i>
//             <span>Vista Previa del PDF - Hoja de Servicio</span>
//             {(signing || signingRef.current) && (
//               <span className="badge badge-warning ms-2">
//                 Generando PDF...
//               </span>
//             )}
//           </div>
//         </Modal.Title>
//       </Modal.Header>

//       <Modal.Body style={{ minHeight: "500px", padding: 0 }}>
//         {loading && (
//           <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "500px" }}>
//             <div className="text-center">
//               <div className="spinner-border text-primary" role="status">
//                 <span className="visually-hidden">Cargando...</span>
//               </div>
//               <p className="mt-3">Cargando PDF...</p>
//             </div>
//           </div>
//         )}

//         {error && (
//           <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "500px" }}>
//             <div className="text-center text-danger">
//               <i className="ki-duotone ki-information-5 fs-1">
//                 <span className="path1"></span>
//                 <span className="path2"></span>
//                 <span className="path3"></span>
//               </i>
//               <p className="mt-3">{error}</p>
//             </div>
//           </div>
//         )}

//         {!loading && !error && pdfUrl && (
//           <iframe
//             key={`${serviceSheetId}-${iframeKeyRef.current}-${pdfUrl.split('?')[0]}`} // Key única que incluye serviceSheetId, contador y URL base para forzar re-render
//             src={isExternalUrl(pdfUrl) ? getPdfViewerUrl(pdfUrl) : `${pdfUrl}#toolbar=0`}
//             style={{
//               width: "100%",
//               height: "70vh",
//               border: "none",
//             }}
//             title="PDF Preview"
//             onLoad={() => {
//               // Asegurar que el loading se desactive cuando el iframe carga
//               setLoading(false);
//             }}
//             onError={() => {
//               setError("Error al cargar el PDF");
//               setLoading(false);
//             }}
//           />
//         )}
//       </Modal.Body>

//       <Modal.Footer>
//         <Button variant="secondary" onClick={handleClose} disabled={signing || signingRef.current}>
//           Cancelar
//         </Button>
//         {(urlFile || (pdfUrl && isExternalUrl(pdfUrl))) && (
//           <Button variant="outline-info" onClick={handleCopyLink}>
//             <i className="ki-duotone ki-copy me-2">
//               <span className="path1"></span>
//               <span className="path2"></span>
//             </i>
//             Copiar Link
//           </Button>
//         )}
//         {!urlFile && (
//           <Button variant="outline-primary" onClick={openSignature} disabled={loading || signing || signingRef.current}>
//             Firmar
//           </Button>
//         )}
//         <Button
//           variant="primary"
//           onClick={handleDownload}
//           disabled={!pdfUrl || loading}
//         >
//           <i className="ki-duotone ki-file-down me-2">
//             <span className="path1"></span>
//             <span className="path2"></span>
//           </i>
//           Descargar PDF
//         </Button>
//       </Modal.Footer>

//       {/* Modal de firma */}
//       <Modal 
//         show={showSignature} 
//         onHide={(e?: any) => {
//           // Verificar tanto el estado como el ref
//           if (signingRef.current || signing) {
//             if (e) {
//               e.preventDefault();
//               e.stopPropagation();
//             }
//             notificationService.info("Por favor espera a que termine de generarse el PDF.");
//             return false;
//           }
//           setShowSignature(false);
//         }} 
//         centered 
//         size="lg"
//         keyboard={!signing && !signingRef.current}
//         backdrop={signing || signingRef.current ? "static" : true}
//       >
//         <Modal.Header closeButton={!signing && !signingRef.current}>
//           <Modal.Title>
//             Firmar Documento
//             {(signing || signingRef.current) && (
//               <span className="badge badge-warning ms-2">
//                 Generando PDF...
//               </span>
//             )}
//           </Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <div className="mb-3">
//             <small>Dibuja tu firma con el cursor o con el dedo si estás en un dispositivo táctil.</small>
//           </div>
//           <div
//             className="border rounded bg-white"
//             style={{ width: "100%", height: 280, touchAction: "none" }}
//           >
//             <canvas
//               ref={canvasRef}
//               style={{ width: "100%", height: "100%", display: "block", cursor: "crosshair" }}
//               onMouseDown={(e) => handleStartDraw(e.nativeEvent)}
//               onMouseMove={(e) => handleMoveDraw(e.nativeEvent)}
//               onMouseUp={(e) => handleEndDraw(e.nativeEvent)}
//               onMouseLeave={(e) => handleEndDraw(e.nativeEvent)}
//               onTouchStart={(e) => handleStartDraw(e.nativeEvent)}
//               onTouchMove={(e) => handleMoveDraw(e.nativeEvent)}
//               onTouchEnd={(e) => handleEndDraw(e.nativeEvent)}
//             />
//           </div>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="light" onClick={clearCanvas} disabled={signing}>
//             Limpiar
//           </Button>
//           <Button variant="secondary" onClick={() => setShowSignature(false)} disabled={signing}>
//             Cancelar
//           </Button>
//           <Button variant="primary" onClick={handleSigned} disabled={signing}>
//             {signing ? "Generando..." : "Firmado"}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </Modal>
//     </>
//   );
// };

import {
  FC,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { Modal, Button } from "react-bootstrap";
import { getReport, getReportWithSignature } from "../../../../../../../application/useCases/admin/ServiceSheet/delete";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { ID } from "../../../../../../../_metronic/helpers";
import { ChatModal } from "./ChatModal";

interface PDFPreviewModalProps {
  show: boolean;
  onClose: () => void;
  serviceSheetId: ID | null;
  clientName?: string;
  clientLastnames?: string;
  clientDocumentNumber?: string;
  vehicleSerialCode?: string;
  urlFile?: string | null;
}

export const PDFPreviewModal: FC<PDFPreviewModalProps> = ({
  show,
  onClose,
  serviceSheetId,
  clientName,
  clientLastnames,
  clientDocumentNumber,
  vehicleSerialCode,
  urlFile,
}) => {
  const { notificationService } = useAlertContext();

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const blobUrlRef = useRef<string | null>(null);
  const iframeKeyRef = useRef<number>(0);
  
  // Modal de chat
  const [showChatModal, setShowChatModal] = useState<boolean>(false);

  // -------- Utils --------
  const addCacheBuster = (url: string): string => {
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}_t=${Date.now()}`;
  };


  // -------- Cargar PDF --------
  const loadPDF = useCallback(async (): Promise<void> => {
    if (!serviceSheetId) return;

    if (urlFile) {
      setPdfUrl(addCacheBuster(urlFile));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const blob = await getReport({ id: Number(serviceSheetId) });
      const url = window.URL.createObjectURL(blob);

      blobUrlRef.current = url;
      setPdfUrl(url);
    } catch (err) {
      setError("Error al cargar el PDF.");
      notificationService.error("Error al cargar el PDF.");
    } finally {
      setLoading(false);
    }
  }, [serviceSheetId, urlFile, notificationService]);

  useEffect(() => {
    if (show && serviceSheetId) {
      iframeKeyRef.current++;
      loadPDF();
    } else {
      if (blobUrlRef.current) {
        window.URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
      setPdfUrl(null);
      setError(null);
      setLoading(false);
    }
  }, [show, serviceSheetId, urlFile, loadPDF]);

  const handleClose = (): void => {
    if (blobUrlRef.current) {
      window.URL.revokeObjectURL(blobUrlRef.current);
    }

    setPdfUrl(null);
    onClose();
  };

  const generateFileName = (): string => {
    const parts = [
      clientName,
      clientLastnames,
      clientDocumentNumber,
      vehicleSerialCode,
    ]
      .filter(Boolean)
      .map((s) => String(s).replace(/[^a-zA-Z0-9]/g, "_"));

    if (parts.length === 0 && serviceSheetId) {
      parts.push(`hoja-servicio-${serviceSheetId}`);
    }

    return `${parts.join("_")}.pdf`;
  };

  const handleDownload = (): void => {
    if (!pdfUrl) return;

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = generateFileName();
    link.click();
  };

  const handleCopyLink = (): void => {
    // Usar urlFile si está disponible, sino usar pdfUrl si es una URL externa
    const linkToCopy = urlFile || (pdfUrl && pdfUrl.startsWith('http') ? pdfUrl : null);
    
    if (!linkToCopy) {
      notificationService.error("No hay un link disponible para copiar.");
      return;
    }

    // Remover cache buster si existe para copiar la URL limpia
    const cleanUrl = linkToCopy.split('?')[0].split('&')[0];
    
    navigator.clipboard.writeText(cleanUrl).then(() => {
      notificationService.success("Link copiado al portapapeles");
    }).catch(() => {
      notificationService.error("No se pudo copiar el link");
    });
  };

  // Verificar si hay un link disponible para copiar
  const hasLinkToCopy = (): boolean => {
    // Hay link si existe urlFile o si pdfUrl es una URL externa (no un blob URL)
    return !!(urlFile || (pdfUrl && pdfUrl.startsWith('http')));
  };

  // -------- RETURN --------
  return (
    <>
      {loading && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50"
          style={{ zIndex: 99999 }}
        >
          <div className="bg-white p-6 rounded shadow d-flex flex-column align-items-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-3 mb-0 fw-medium" style={{ color: "#000000" }}>
              Cargando PDF...
            </p>
          </div>
        </div>
      )}

      <Modal show={show} onHide={handleClose} centered size="xl" fullscreen="lg-down">
        <Modal.Header closeButton>
          <Modal.Title>Vista previa del PDF</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ padding: 0 }}>
          {!loading && !error && pdfUrl && (
            <iframe
              key={iframeKeyRef.current}
              src={`${pdfUrl}#toolbar=1&zoom=100`}
              style={{ width: "100%", height: "75vh", border: "none" }}
              title="PDF Preview"
            />
          )}

          {error && <div className="text-center text-danger p-5">{error}</div>}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cerrar
          </Button>

          {hasLinkToCopy() && (
            <>
              <Button variant="outline-info" onClick={handleCopyLink}>
                <i className="ki-duotone ki-copy me-2">
                  <span className="path1"></span>
                  <span className="path2"></span>
                </i>
                Copiar Link
              </Button>
              
              {/* Botón de envío por chat - solo si tiene link del PDF */}
              <Button 
                variant="outline-success" 
                onClick={() => setShowChatModal(true)}
              >
                <i className="ki-duotone ki-message-text me-2">
                  <span className="path1"></span>
                  <span className="path2"></span>
                </i>
                Enviar por Chat
              </Button>
            </>
          )}

          <Button variant="primary" onClick={handleDownload} disabled={!pdfUrl}>
            Descargar
          </Button>
        </Modal.Footer>

        {/* Modal de chat para enviar PDF */}
        <ChatModal
          show={showChatModal}
          onClose={() => setShowChatModal(false)}
          pdfLink={urlFile || (pdfUrl && pdfUrl.startsWith('http') ? pdfUrl.split('?')[0] : null) || null}
        />
      </Modal>
    </>
  );
};
