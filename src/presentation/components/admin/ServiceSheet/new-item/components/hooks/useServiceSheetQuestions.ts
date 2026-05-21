import { useState } from "react";

export const useServiceSheetQuestions = (initialQuestions: string[] = []) => {
  const [selectedQuestions, setSelectedQuestions] =
    useState<string[]>(initialQuestions);

  const handleQuestionToggle = (
    questionId: number | string,
    checked: boolean
  ) => {
    const questionIdStr = String(questionId);
    setSelectedQuestions((prev) => {
      if (checked) {
        // Agregar pregunta si no está ya seleccionada
        if (!prev.includes(questionIdStr)) {
          return [...prev, questionIdStr];
        }
        return prev;
      } else {
        // Remover pregunta
        return prev.filter((q) => q !== questionIdStr);
      }
    });
  };

  return {
    selectedQuestions,
    setSelectedQuestions,
    handleQuestionToggle,
  };
};

