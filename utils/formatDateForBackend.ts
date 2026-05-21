import { DateTimePickerProps } from "react-flatpickr";

export const formatDateForBackend = (date: DateTimePickerProps["value"]): string => {
  if (!!date && date instanceof Date) {
    const pad = (num: number) => num.toString().padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(
      date.getMinutes()
    )}:${pad(date.getSeconds())}`;
  }
  return "";
};
