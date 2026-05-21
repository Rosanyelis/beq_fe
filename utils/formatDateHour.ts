export function formatearFecha(fechaIso: string): string {
    const dt = new Date(fechaIso);
  
    const dia = String(dt.getDate()).padStart(2, "0");
    const mes = String(dt.getMonth() + 1).padStart(2, "0");
    const anio = dt.getFullYear();
  
    const horas = String(dt.getHours()).padStart(2, "0");
    const minutos = String(dt.getMinutes()).padStart(1, "0");
  console.log(dia, mes, anio, horas, minutos);
    return `${dia}/${mes}/${anio} ${horas}:${minutos}`;
  }
  
