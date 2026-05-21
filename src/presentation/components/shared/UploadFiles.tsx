import { useState, useEffect, useRef, useMemo } from "react";
import { KTIcon } from "../../../_metronic/helpers";
import { parseFileToJson } from "../../../../utils/parseFileToJson";
// import { getFilesImportedProviders } from "../../../application/useCases/admin/provider-imports/supplier-db/getFilesImportedProviders";
import { useParams } from "react-router-dom";

export interface UploadedFile {
  name: string;
  type: string;
  date: string;
  user: string;
}

interface UploadFilesProps<T = Record<string, unknown>> {
  title: string;
  onFileParsed?: (data: T[]) => void;
  onFilesSelected?: (files: File[]) => void;
  userName?: string;
  withUnifiedData?: boolean;
  clientId?: number;
  accept?: string; // Ej: ".pdf,.docx,.xlsx,.xls,.csv" o "image/*,application/pdf"
}

function UploadFiles<T = Record<string, unknown>>({
  title,
  onFileParsed,
  onFilesSelected,
  userName = "Usuario",
  withUnifiedData = false,
  accept = ".pdf,.docx,.xlsx,.xls,.csv",
}: UploadFilesProps<T>) {
  const [filesInfo, setFilesInfo] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const { clientId, correlative } = useParams();
  const inputRef = useRef<HTMLInputElement | null>(null);

  // // Traer archivos ya importados desde backend
  // useEffect(() => {
  //   if (clientId && correlative && !isNaN(Number(clientId))) {
  //     getFilesImportedProviders(Number(clientId), correlative)
  //       .then((files) => {
  //         const backendFiles: UploadedFile[] = files.map((file: any) => ({
  //           name: file.FileName,
  //           type: file.FileName.split(".").pop() || "archivo",
  //           date: new Date(file.ImportDate).toLocaleDateString(),
  //           user: file.UserImported,
  //         }));
  //         setFilesInfo((prev) => [...backendFiles, ...prev]);
  //       })
  //       .catch(() => {});
  //   }
  // }, [clientId, correlative]);

  // ---- utils: parseo y validación ----

  // Normaliza la lista `accept` a patrones fáciles de chequear.
  const acceptList = useMemo(
    () =>
      accept
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
    [accept]
  );

  // Verifica si un File es aceptado según `accept` (extensiones, mime y comodines).
  const fileMatchesAccept = (file: File) => {
    if (acceptList.length === 0) return true;

    const name = file.name.toLowerCase();
    const mime = (file.type || "").toLowerCase();

    return acceptList.some((rule) => {
      if (rule.startsWith(".")) {
        // extensión (p.ej: ".pdf")
        return name.endsWith(rule);
      }
      if (rule.endsWith("/*")) {
        // comodín de mime (p.ej: "image/*")
        const base = rule.replace("/*", "");
        return mime.startsWith(base + "/");
      }
      // mime exacto (p.ej: "application/pdf")
      return mime === rule;
    });
  };

  const processSelectedFiles = async (selectedFiles: File[]) => {
    if (selectedFiles.length === 0) return;

    // Filtra por accept SOLO para drag&drop (y también aplica al input por consistencia)
    const acceptedFiles = selectedFiles.filter(fileMatchesAccept);
    if (acceptedFiles.length === 0) return;

    const newFilesInfo: UploadedFile[] = acceptedFiles.map((file) => ({
      name: file.name,
      type: file.type,
      date: new Date().toLocaleDateString(),
      user: userName,
    }));

    setFilesInfo((prev) => [...prev, ...newFilesInfo]);

    if (onFilesSelected) {
      onFilesSelected(acceptedFiles);
    }
    if (withUnifiedData) {
      // @ts-expect-error types externos
      unifiedData.setFilesUnified(acceptedFiles);
    }

    // Si hay parseo, solo parsea el primero (mantengo tu comportamiento)
    if (onFileParsed) {
      try {
        let jsonData = await parseFileToJson<T>(acceptedFiles[0]);
        if (Array.isArray(jsonData)) {
          jsonData = jsonData.filter(
            (item: any) =>
              !Object.values(item).every(
                (val) => val === undefined || val === null || (typeof val === "string" && val.trim() === "")
              )
          );
          let counter = 1;
          jsonData = jsonData.map((item: any) => {
            if (
              !("RowNumber" in item) ||
              item.RowNumber === undefined ||
              item.RowNumber === null ||
              typeof item.RowNumber !== "number" ||
              item.RowNumber <= 0
            ) {
              return { ...item, RowNumber: counter++ };
            }
            return item;
          });
        }
        onFileParsed(jsonData);
      } catch (error) {
        console.error(error);
      }
    }
  };

  // ---- input change ----
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    await processSelectedFiles(selectedFiles);
    // Limpia el input para permitir volver a subir el mismo archivo si hace falta
    if (inputRef.current) inputRef.current.value = "";
  };

  // ---- drag & drop handlers ----
  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault(); // NECESARIO para permitir drop
  };

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    // Evita “parpadeos” al moverse dentro de hijos
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer?.files ?? []);
    await processSelectedFiles(droppedFiles);
  };

  const btnIconClass = "fs-3x me-3";

  return (
    <div className="w-100 mt-4">
      {/* Zona de Drop: ahora también escucha drag & drop */}
      <label
        className={[
          "btn btn-outline btn-outline dashed btn-active-light-primary p-7 d-flex align-items-center mb-5 w-100",
          "justify-content-start text-start",
          isDragging ? "border-primary border-2 bg-light-primary" : "",
        ].join(" ")}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        aria-label="Zona para arrastrar y soltar archivos"
      >
        <KTIcon iconName="file-up" className={btnIconClass} />

        <input ref={inputRef} id="fileInput" type="file" multiple accept={accept} onChange={handleFileUpload} hidden />
        <span className="d-block fw-semibold text-start">
          <span className="text-gray-900 fw-bold d-block fs-3">{title}</span>
          <span className="text-muted fw-semibold fs-6">
            {isDragging ? "Suelta los archivos aquí" : "Arrastra y suelta archivos o haz clic para seleccionar"}
          </span>
        </span>
      </label>

      {/* Lista de archivos */}
      <div className="row g-3">
        {filesInfo.length === 0 ? (
          <div className="col-12 text-center text-muted mt-6">No hay archivos cargados</div>
        ) : (
          filesInfo.map((file, index) => {
            const getFileIcon = (type: string) => {
              const t = (type || "").toLowerCase();
              if (t.includes("pdf") || file.name.toLowerCase().endsWith(".pdf")) {
                return <i className="bi bi-filetype-pdf text-danger fs-1"></i>;
              }
              if (
                t.includes("msword") ||
                t.includes("wordprocessingml") ||
                file.name.toLowerCase().endsWith(".doc") ||
                file.name.toLowerCase().endsWith(".docx")
              ) {
                return <i className="bi bi-filetype-doc text-primary fs-1"></i>;
              }
              if (
                t.includes("excel") ||
                t.includes("spreadsheetml") ||
                t.includes("csv") ||
                file.name.toLowerCase().endsWith(".xls") ||
                file.name.toLowerCase().endsWith(".xlsx") ||
                file.name.toLowerCase().endsWith(".csv")
              ) {
                return <i className="bi bi-filetype-xls text-success fs-1"></i>;
              }
              return <i className="bi bi-file-earmark-text text-secondary fs-1"></i>;
            };

            return (
              <div className="col-md-6 col-lg-4" key={`${file.name}-${index}`}>
                <div className="card">
                  <div className="card-body d-flex align-items-center">
                    <div className="bg-light rounded-circle p-3 me-3">{getFileIcon(file.type)}</div>
                    <div>
                      <h6 className="mb-1">{file.name}</h6>
                      <small className="text-muted">
                        {file.date} por <span className="text-primary">{file.user}</span>
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default UploadFiles;
