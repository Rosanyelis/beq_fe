import { FC, useState, useRef, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import { KTIcon } from "../../../../../_metronic/helpers";
import { useAlertContext } from "../../../../hooks/shared/useAlertContext";
import { setObserved } from "../../../../../application/useCases/admin/ServiceSheet/setObserved";

interface MarkAsObservedModalProps {
  show: boolean;
  onClose: () => void;
  serviceSheetId: number;
  onSuccess?: () => void;
}

const MAX_FILES = 10;
const MAX_FILE_SIZE_MB = 100;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/mpeg", "video/quicktime", "video/x-msvideo", "video/webm", "video/x-ms-wmv"];
const ALLOWED_MEDIA_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_VIDEO_TYPES];

export const MarkAsObservedModal: FC<MarkAsObservedModalProps> = ({
  show,
  onClose,
  serviceSheetId,
  onSuccess,
}) => {
  const { notificationService } = useAlertContext();
  const [observation, setObservation] = useState<string>("");
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const [cameraMode, setCameraMode] = useState<'photo' | 'video'>('photo');
  const [isRecordingVideo, setIsRecordingVideo] = useState<boolean>(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastTranscriptRef = useRef<string>("");

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  // Actualizar la observación cuando cambia el transcript (solo mientras está escuchando)
  useEffect(() => {
    if (transcript && listening && transcript !== lastTranscriptRef.current) {
      // Solo actualizar si el transcript cambió y estamos escuchando
      lastTranscriptRef.current = transcript;
    }
  }, [transcript, listening]);

  // Configurar el video cuando el stream esté disponible
  useEffect(() => {
    if (showCamera && stream && videoRef.current) {
      const video = videoRef.current;
      video.srcObject = stream;
      
      // Forzar la reproducción
      const playVideo = () => {
        video.play()
          .then(() => {
            console.log("Video reproduciéndose");
          })
          .catch((err) => {
            console.error("Error al reproducir:", err);
            // Si falla, intentar con muted
            video.muted = true;
            video.play().catch(console.error);
          });
      };

      // Intentar reproducir cuando los metadatos estén listos
      video.onloadedmetadata = playVideo;
      
      // También intentar reproducir inmediatamente
      if (video.readyState >= 2) {
        playVideo();
      } else {
        video.addEventListener('loadedmetadata', playVideo, { once: true });
      }

      return () => {
        video.removeEventListener('loadedmetadata', playVideo);
      };
    }
  }, [showCamera, stream]);

  // Limpiar estado al cerrar el modal
  useEffect(() => {
    if (!show) {
      setObservation("");
      setImages([]);
      setImagePreviews([]);
      setError(null);
      setIsRecording(false);
      setShowCamera(false);
      // Detener el stream de video si existe
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
      // Detener grabación de video si está activa
      if (isRecordingVideo && mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
        setIsRecordingVideo(false);
      }
      setMediaRecorder(null);
      setRecordedChunks([]);
      if (listening) {
        SpeechRecognition.stopListening().catch(console.error);
      }
      resetTranscript();
    }
  }, [show, listening, resetTranscript, stream, isRecordingVideo, mediaRecorder]);

  // Limpiar previews al desmontar
  useEffect(() => {
    return () => {
      imagePreviews.forEach((preview) => URL.revokeObjectURL(preview));
    };
  }, [imagePreviews]);

  const handleStartRecording = async () => {
    if (!browserSupportsSpeechRecognition) {
      notificationService.error("Tu navegador no soporta reconocimiento de voz");
      return;
    }

    try {
      await SpeechRecognition.startListening({ continuous: true, language: "es-ES" });
      setIsRecording(true);
    } catch (err) {
      console.error("Error al iniciar grabación:", err);
      notificationService.error("Error al iniciar el reconocimiento de voz");
    }
  };

  const handleStopRecording = async () => {
    try {
      await SpeechRecognition.stopListening();
      setIsRecording(false);
      
      // Esperar un momento para obtener el transcript final
      setTimeout(() => {
        const finalTranscript = transcript || lastTranscriptRef.current;
        if (finalTranscript) {
          setObservation((prev) => {
            const newText = prev.trim() ? `${prev}\n${finalTranscript}` : finalTranscript;
            return newText;
          });
        }
        resetTranscript();
        lastTranscriptRef.current = "";
      }, 100);
    } catch (err) {
      console.error("Error al detener grabación:", err);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    handleAddImages(selectedFiles);
    // Limpiar el input
    if (event.target) {
      event.target.value = "";
    }
  };

  const handleAddImages = (newFiles: File[]) => {
    setError(null);

    // Validar cantidad total
    const totalFiles = images.length + newFiles.length;
    if (totalFiles > MAX_FILES) {
      setError(`Máximo ${MAX_FILES} archivos permitidos`);
      return;
    }

    // Validar tipos de archivo (imágenes y videos)
    // Aceptar tipos MIME que empiecen con "video/" o "image/" (incluye codecs como "video/webm;codecs=vp8")
    const invalidFiles = newFiles.filter((file) => {
      // Si tiene tipo MIME que empieza con "video/" o "image/", aceptarlo
      if (file.type && (file.type.startsWith('video/') || file.type.startsWith('image/'))) {
        return false; // No es inválido
      }
      
      // Si tiene tipo MIME válido en la lista exacta, aceptarlo
      if (ALLOWED_MEDIA_TYPES.includes(file.type)) {
        return false; // No es inválido
      }
      
      // Si no tiene tipo MIME, verificar por extensión
      const fileName = file.name.toLowerCase();
      const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
      const videoExtensions = ['.mp4', '.mpeg', '.mov', '.avi', '.webm', '.wmv'];
      const allExtensions = [...imageExtensions, ...videoExtensions];
      
      const hasValidExtension = allExtensions.some(ext => fileName.endsWith(ext));
      
      // Si no tiene tipo MIME pero tiene extensión válida, aceptarlo
      if ((!file.type || file.type === '') && hasValidExtension) {
        return false; // No es inválido
      }
      
      return true; // Es inválido
    });
    
    if (invalidFiles.length > 0) {
      setError("Solo se permiten archivos de imagen (JPEG, JPG, PNG, GIF, WEBP) o video (MP4, MPEG, MOV, AVI, WEBM, WMV)");
      return;
    }

    // Validar tamaño
    const oversizedFiles = newFiles.filter(
      (file) => file.size > MAX_FILE_SIZE_MB * 1024 * 1024
    );
    if (oversizedFiles.length > 0) {
      setError(`Cada archivo debe ser menor a ${MAX_FILE_SIZE_MB}MB`);
      return;
    }

    // Agregar archivos y crear previews
    const newImages = [...images, ...newFiles];
    setImages(newImages);

    // Crear previews para los nuevos archivos (solo para imágenes, los videos se muestran con un icono)
    const newPreviews = newFiles.map((file) => {
      const isImage = ALLOWED_IMAGE_TYPES.includes(file.type) || 
                      file.type?.startsWith('image/') ||
                      /\.(jpg|jpeg|png|gif|webp)$/i.test(file.name);
      
      if (isImage) {
        return URL.createObjectURL(file);
      } else {
        // Para videos, crear una URL de blob para el preview (primer frame o icono)
        return URL.createObjectURL(file);
      }
    });
    setImagePreviews((prev) => [...prev, ...newPreviews]);
  };

  const handleRemoveImage = (index: number) => {
    // Revocar URL del preview
    URL.revokeObjectURL(imagePreviews[index]);

    // Remover de arrays
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);

    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  const handleOpenFileDialog = () => {
    fileInputRef.current?.click();
  };

  const handleOpenCamera = async (mode: 'photo' | 'video') => {
    if (images.length >= MAX_FILES) {
      setError(`Máximo ${MAX_FILES} archivos permitidos`);
      return;
    }

    setCameraMode(mode);
    setError(null);

    try {
      const constraints: MediaStreamConstraints = {
        video: { 
          facingMode: 'environment', // Cámara trasera, usar 'user' para frontal
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: mode === 'video' // Solo audio para video
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      
      setStream(mediaStream);
      setShowCamera(true);
    } catch (err: any) {
      console.error("Error al acceder a la cámara:", err);
      const errorMessage = err?.message || "Error al acceder a la cámara";
      if (errorMessage.includes("permission")) {
        setError("Se necesita permiso para acceder a la cámara");
      } else if (errorMessage.includes("not found")) {
        setError("No se encontró ninguna cámara");
      } else {
        setError("Error al acceder a la cámara. Intenta con 'Subir Archivos'");
      }
      notificationService.error("No se pudo acceder a la cámara");
    }
  };

  const handleCloseCamera = () => {
    // Detener la grabación de video si está activa
    if (isRecordingVideo && mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      setIsRecordingVideo(false);
    }
    
    // Detener el stream de video
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    
    setShowCamera(false);
    setRecordedChunks([]);
    setMediaRecorder(null);
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
      videoRef.current.pause();
      videoRef.current.onloadedmetadata = null;
    }
  };

  const handleCapturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Configurar el canvas con las dimensiones del video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Dibujar el frame actual del video en el canvas
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      
      // Convertir el canvas a blob
      canvas.toBlob((blob) => {
        if (blob) {
          // Crear un File desde el blob
          const file = new File([blob], `foto-${Date.now()}.jpg`, { type: 'image/jpeg' });
          handleAddImages([file]);
          
          // Cerrar la cámara después de capturar
          handleCloseCamera();
        }
      }, 'image/jpeg', 0.9);
    }
  };

  const handleStartVideoRecording = () => {
    if (!stream || !videoRef.current) return;

    try {
      // Intentar diferentes codecs según disponibilidad
      let mimeType = 'video/webm;codecs=vp8,opus';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = 'video/mp4';
        }
      }

      const recorder = new MediaRecorder(stream, {
        mimeType: mimeType
      });

      const chunks: Blob[] = [];
      
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        // Determinar extensión según el tipo MIME
        let extension = 'webm';
        let finalMimeType = mimeType;
        
        if (mimeType.includes('mp4')) {
          extension = 'mp4';
          finalMimeType = 'video/mp4';
        } else if (mimeType.includes('webm')) {
          extension = 'webm';
          finalMimeType = 'video/webm';
        } else {
          // Si el tipo no es reconocido, usar webm como default
          extension = 'webm';
          finalMimeType = 'video/webm';
        }
        
        // Crear el archivo con el tipo MIME correcto
        const file = new File([blob], `video-${Date.now()}.${extension}`, { type: finalMimeType });
        handleAddImages([file]);
        setRecordedChunks([]);
        handleCloseCamera();
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecordingVideo(true);
    } catch (err) {
      console.error("Error al iniciar grabación de video:", err);
      notificationService.error("Error al iniciar la grabación de video");
    }
  };

  const handleStopVideoRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      setIsRecordingVideo(false);
    }
  };

  const handleSubmit = async () => {
    setError(null);

    // Validar observación
    if (!observation.trim()) {
      setError("La observación es requerida");
      return;
    }

    setLoading(true);

    try {
      await setObserved({
        payload: {
          id: serviceSheetId,
          observation: observation.trim(),
          images: images.length > 0 ? images : undefined,
        },
      });

      notificationService.success("Hoja de servicio marcada como observada correctamente");
      onSuccess?.();
      onClose();
    } catch (err: any) {
      console.error("Error al marcar como observada:", err);
      const errorMessage =
        err?.response?.data?.message || "Error al marcar la hoja como observada";
      setError(errorMessage);
      notificationService.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          <div className="d-flex align-items-center gap-2">
            <KTIcon iconName="information-5" className="fs-2 text-danger" />
            <span>Marcar como Observada</span>
          </div>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          {/* Campo de Observación */}
          <Form.Group className="mb-3">
            <Form.Label>
              Observación <span className="text-danger">*</span>
            </Form.Label>
            <div className="d-flex gap-2 mb-2">
              <Form.Control
                as="textarea"
                rows={4}
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                placeholder="Ingrese la observación..."
                disabled={loading}
              />
            </div>
            {/* Botones de voz */}
            <div className="d-flex gap-2 mb-2">
              {!isRecording ? (
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={handleStartRecording}
                  disabled={loading || !browserSupportsSpeechRecognition}
                  className="d-flex align-items-center gap-1"
                >
                  <KTIcon iconName="microphone" className="fs-6" />
                  <span>Grabar Voz</span>
                </Button>
              ) : (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleStopRecording}
                  disabled={loading}
                  className="d-flex align-items-center gap-1"
                >
                  <span className="spinner-border spinner-border-sm me-1" />
                  <span>Detener Grabación</span>
                </Button>
              )}
              {listening && (
                <span className="badge badge-danger d-flex align-items-center">
                  <span className="spinner-grow spinner-grow-sm me-1" />
                  Escuchando...
                </span>
              )}
            </div>
            {transcript && listening && (
              <div className="alert alert-info mb-0">
                <small>
                  <strong>Transcribiendo:</strong> {transcript}
                </small>
              </div>
            )}
          </Form.Group>

          {/* Sección de Archivos Multimedia */}
          <Form.Group className="mb-3">
            <Form.Label>
              Archivos Multimedia (opcional, máximo {MAX_FILES}) - Imágenes o Videos
            </Form.Label>
            <div className="d-flex gap-2 mb-2">
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={handleOpenFileDialog}
                disabled={loading || images.length >= MAX_FILES}
                className="d-flex align-items-center gap-1"
              >
                <KTIcon iconName="folder" className="fs-6" />
                <span>Subir Archivos</span>
              </Button>
              <Button
                variant="outline-info"
                size="sm"
                onClick={() => handleOpenCamera('photo')}
                disabled={loading || images.length >= MAX_FILES}
                className="d-flex align-items-center gap-1"
              >
                <KTIcon iconName="camera" className="fs-6" />
                <span>Tomar Foto</span>
              </Button>
              <Button
                variant="outline-success"
                size="sm"
                onClick={() => handleOpenCamera('video')}
                disabled={loading || images.length >= MAX_FILES}
                className="d-flex align-items-center gap-1"
              >
                <KTIcon iconName="video" className="fs-6" />
                <span>Grabar Video</span>
              </Button>
            </div>

            {/* Inputs ocultos */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,video/mp4,video/mpeg,video/quicktime,video/x-msvideo,video/webm,video/x-ms-wmv"
              multiple
              onChange={handleFileSelect}
              style={{ display: "none" }}
            />
            
            {/* Canvas oculto para capturar foto */}
            <canvas ref={canvasRef} style={{ display: "none" }} />

            {/* Preview de archivos multimedia */}
            {imagePreviews.length > 0 && (
              <div className="d-flex flex-wrap gap-2 mt-2">
                {imagePreviews.map((preview, index) => {
                  const file = images[index];
                  const isVideo = file && ALLOWED_VIDEO_TYPES.includes(file.type);
                  
                  return (
                    <div
                      key={index}
                      className="position-relative"
                      style={{ width: "100px", height: "100px" }}
                    >
                      {isVideo ? (
                        <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-dark rounded border">
                          <KTIcon iconName="video" className="fs-2x text-white" />
                        </div>
                      ) : (
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="rounded border"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      )}
                      <Button
                        variant="danger"
                        size="sm"
                        className="position-absolute top-0 end-0"
                        style={{
                          width: "24px",
                          height: "24px",
                          padding: 0,
                          borderRadius: "50%",
                        }}
                        onClick={() => handleRemoveImage(index)}
                        disabled={loading}
                      >
                        <KTIcon iconName="cross" className="fs-7" />
                      </Button>
                      <div className="position-absolute bottom-0 start-0 end-0 bg-dark bg-opacity-75 text-white text-center">
                        <small className="text-truncate d-block" style={{ fontSize: "0.65rem" }}>
                          {file?.name || `${isVideo ? 'Video' : 'Imagen'} ${index + 1}`}
                        </small>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {images.length > 0 && (
              <p className="text-muted mt-2 mb-0">
                {images.length} de {MAX_FILES} archivo(s) seleccionado(s)
              </p>
            )}
          </Form.Group>

          {/* Mensaje de error */}
          {error && (
            <div className="alert alert-danger">
              <KTIcon iconName="cross-circle" className="fs-6 me-2" />
              {error}
            </div>
          )}
        </Form>

        {/* Modal de cámara */}
        {showCamera && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark"
            style={{ zIndex: 10000 }}
          >
            <div className="d-flex flex-column h-100">
              {/* Video de la cámara */}
              <div className="flex-grow-1 d-flex align-items-center justify-content-center position-relative bg-dark">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  controls={false}
                  onLoadedMetadata={(e) => {
                    const video = e.currentTarget;
                    video.play().catch((err) => {
                      console.error("Error al reproducir en onLoadedMetadata:", err);
                      video.muted = true;
                      video.play().catch(console.error);
                    });
                  }}
                  onCanPlay={(e) => {
                    const video = e.currentTarget;
                    if (video.paused) {
                      video.play().catch(console.error);
                    }
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                    backgroundColor: "#000",
                  }}
                />
                {isRecordingVideo && (
                  <div className="position-absolute top-0 start-0 m-3">
                    <span className="badge badge-danger d-flex align-items-center">
                      <span className="spinner-grow spinner-grow-sm me-1" />
                      Grabando...
                    </span>
                  </div>
                )}
              </div>

              {/* Controles de la cámara */}
              <div className="bg-dark p-4 d-flex justify-content-center align-items-center gap-3">
                <Button
                  variant="secondary"
                  onClick={handleCloseCamera}
                  className="d-flex align-items-center gap-2"
                  disabled={isRecordingVideo}
                >
                  <KTIcon iconName="cross" className="fs-4" />
                  <span>Cancelar</span>
                </Button>
                
                {cameraMode === 'photo' ? (
                  <Button
                    variant="primary"
                    onClick={handleCapturePhoto}
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      padding: 0,
                    }}
                  >
                    <KTIcon iconName="camera" className="fs-2" />
                  </Button>
                ) : (
                  <>
                    {!isRecordingVideo ? (
                      <Button
                        variant="danger"
                        onClick={handleStartVideoRecording}
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "50%",
                          padding: 0,
                        }}
                      >
                        <KTIcon iconName="video" className="fs-2" />
                      </Button>
                    ) : (
                      <Button
                        variant="danger"
                        onClick={handleStopVideoRecording}
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "50%",
                          padding: 0,
                        }}
                      >
                        <KTIcon iconName="stop" className="fs-2" />
                      </Button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          Cancelar
        </Button>
        <Button
          variant="danger"
          onClick={handleSubmit}
          disabled={loading || !observation.trim()}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              />
              Procesando...
            </>
          ) : (
            <>
              <KTIcon iconName="check" className="fs-6 me-2" />
              Marcar como Observada
            </>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

