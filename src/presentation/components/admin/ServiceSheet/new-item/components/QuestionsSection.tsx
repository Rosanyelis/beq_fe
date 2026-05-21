import { FC } from "react";
import { IFilterResponse } from "../../../../../../domain/models/generalModel";

interface QuestionsSectionProps {
  questionsData?: IFilterResponse[];
  selectedQuestions: string[];
  onQuestionToggle: (questionId: number | string, checked: boolean) => void;
}

export const QuestionsSection: FC<QuestionsSectionProps> = ({
  questionsData,
  selectedQuestions,
  onQuestionToggle,
}) => {
  return (
    <div className="col-md-12 mb-4">
      <div className="card card-flush bg-gray-100">
        <div className="card-header d-flex flex-column">
          <h3 className="card-title text-muted">Preguntas (opcional)</h3>
          <div className="text-muted fs-7 mt-3">
            Marque las casillas para SI, dejela en blanco para NO.
          </div>
        </div>
        <div className="card-body">
          <div className="row g-4">
            {questionsData
              ?.map(({ value, name }: IFilterResponse) => {
                const isChecked = selectedQuestions.includes(value.toString());
                return (
                  <div key={`question-${value}`} className="col-md-6">
                    <div className="form-check form-check-custom form-check-solid">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`question_${value}`}
                        checked={isChecked}
                        onChange={(e) => {
                          e.stopPropagation();
                          onQuestionToggle(value, e.target.checked);
                        }}
                      />
                      <label
                        className="form-check-label"
                        htmlFor={`question_${value}`}
                      >
                        {name || `Pregunta ID: ${value}`}
                      </label>
                    </div>
                  </div>
                );
              })
              .filter(Boolean)}
          </div>
        </div>
      </div>
    </div>
  );
};

