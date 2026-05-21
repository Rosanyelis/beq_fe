import { useEffect, useState } from "react";
import { useAlertContext } from "./useAlertContext";
import { DateTimePickerProps } from "react-flatpickr";

interface DateRange {
  startDate: DateTimePickerProps["value"];
  endDate: DateTimePickerProps["value"];
}

export const useDateRange = () => {
  const { notificationService } = useAlertContext();

  const [dateState, setDateState] = useState<DateRange>({
    startDate: undefined,
    endDate: undefined,
  });

  const handleDateChange = (dates: Date[], type: keyof DateRange) => {
    const [date] = dates;
    setDateState({ ...dateState, [type]: date });
  };

  useEffect(() => {
    const { startDate, endDate } = dateState;
    if (startDate && endDate && endDate < startDate) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      setDateState({ ...dateState, endDate: undefined });
    }
  }, [dateState]);

  return {
    dateState,
    setDateState,
    handleDateChange,
  };
};
