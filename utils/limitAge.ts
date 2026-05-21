/**
 * Devuelve la fecha límite para ser mayor de edad (hoy - 18 años)
 * @param age - Edad mínima requerida (por defecto 18)
 * @returns Date - Fecha máxima permitida para cumplir con la edad mínima
 */
export const getAdultDateLimit = (age: number = 18): Date => {
    const today = new Date();
    const adultDate = new Date(
      today.getFullYear() - age,
      today.getMonth(),
      today.getDate()
    );
    return adultDate;
  };
  