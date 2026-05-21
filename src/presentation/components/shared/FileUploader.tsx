import { useRef, useState, useMemo } from "react";
import { KTIcon } from "../../../_metronic/helpers";

export interface AuditorDocument {
  AttachmentId: string;
  AttachmentUrl: string;
  Name?: string;
  AttachmentName?: string; 
  CreatedByName?: string;
}

interface FileUploaderProps {
  title: string;
  files: AuditorDocument[];
  onFilesSelected?: (files: File[]) => Promise<void>;
  onRemoveFile?: (file: AuditorDocument, index: number) => void; // 👈 nuevo
  accept?: string;
  userName?: string;
}

function FileUploader({
  title,
  files,
  onFilesSelected,
  onRemoveFile,
  accept = "image/*",
  userName,
}: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
console.log({files}, "aquiii");

  const acceptList = useMemo(
    () =>
      accept
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
    [accept]
  );

  const fileMatchesAccept = (file: File) => {
    if (acceptList.length === 0) return true;
    const name = file.name.toLowerCase();
    const mime = (file.type || "").toLowerCase();
    return acceptList.some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule);
      if (rule.endsWith("/*")) return mime.startsWith(rule.replace("/*", "") + "/");
      return mime === rule;
    });
  };

  const handleFiles = async (selectedFiles: File[]) => {
    const acceptedFiles = selectedFiles.filter(fileMatchesAccept);
    if (acceptedFiles.length === 0 || !onFilesSelected) return;

    try {
      setIsUploading(true);
      await onFilesSelected(acceptedFiles);
    } finally {
      setIsUploading(false);
    }
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(Array.from(e.target.files ?? []));
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(Array.from(e.dataTransfer?.files ?? []));
  };

  return (
    <div className="w-100 mt-4">
      {/* Zona de Drop */}
      <label
        className={[
          "btn btn-outline btn-outline dashed btn-active-light-primary p-7 d-flex align-items-center mb-5 w-100",
          "justify-content-start text-start",
          isDragging ? "border-primary border-2 bg-light-primary" : "",
          isUploading ? "opacity-50 pe-none" : "",
        ].join(" ")}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node)) return;
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
      >
        {isUploading ? (
          <div className="spinner-border text-primary me-3" role="status" />
        ) : (
          <KTIcon iconName="file-up" className="fs-3x me-3" />
        )}
        <input
          ref={inputRef}
          id="fileInput"
          type="file"
          multiple
          accept={accept}
          onChange={handleFileUpload}
          hidden
          disabled={isUploading}
        />
        <span className="d-block fw-semibold text-start">
          <span className="text-gray-900 fw-bold d-block fs-3">{title}</span>
          <span className="text-muted fw-semibold fs-6">
            {isUploading
              ? "Subiendo archivos..."
              : isDragging
              ? "Suelta los archivos aquí"
              : "Arrastra y suelta archivos o haz clic para seleccionar"}
          </span>
        </span>
      </label>

      {/* Lista de archivos */}
      <div className="row g-3">
        {files.length === 0 ? (
          <div className="col-12 text-center text-muted mt-6">
            No hay archivos cargados
          </div>
        ) : (
          files.map((file, index) => (
            <div
              className="col-md-6 col-lg-4"
              key={`${file.AttachmentId}-${index}`}
            >
              <div className="card position-relative">
                {/* Botón eliminar */}
                {onRemoveFile && (
                  <button
                    type="button"
                    className="btn btn-sm btn-icon btn-danger position-absolute top-0 end-0 m-2"
                    onClick={() => onRemoveFile(file, index)}
                    title="Eliminar"
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                )}

                <div className="card-body d-flex align-items-center">
                  {file.AttachmentUrl.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                    <img
                      src={file.AttachmentUrl}
                      alt={  file?.AttachmentName  || file?.Name || "archivo"}
                      className="me-3 rounded"
                      style={{ width: "50px", height: "50px", objectFit: "cover" }}
                    />
                  ) : (
                    <div className="bg-light rounded-circle p-3 me-3">
                      <i className="bi bi-file-earmark-text text-secondary fs-1"></i>
                    </div>
                  )}
                  <div>
                    <h6
                      className="mb-1 text-truncate"
                      style={{ maxWidth: "150px" }}
                    >
                      {file?.AttachmentName || file.Name || "Archivo"}
                    </h6>
                    {/* <small className="text-muted">ID: {file.AttachmentId}</small> */}
                    <small className="text-muted">subido por: {file?.CreatedByName ||  userName}</small>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default FileUploader;
