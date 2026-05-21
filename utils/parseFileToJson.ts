import Papa from "papaparse";
import * as XLSX from "xlsx";

export function parseFileToJson<T = Record<string, unknown>>(
  file: File
): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target?.result;
      if (!data) return reject("No se pudo leer el archivo");

      if (fileExtension === "csv") {
        const parsed = Papa.parse<T>(data as string, { header: true });
        resolve(parsed.data as T[]);
      } else if (fileExtension === "xlsx" || fileExtension === "xls") {
        const workbook = XLSX.read(data, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json<T>(worksheet, { defval: "" });
        resolve(json as T[]);
      } else {
        reject("Tipo de archivo no soportado");
      }
    };

    if (fileExtension === "csv") {
      reader.readAsText(file);
    } else if (fileExtension === "xlsx" || fileExtension === "xls") {
      reader.readAsBinaryString(file);
    } else {
      reject("Tipo de archivo no soportado");
    }
  });
}
