export const validateLetterKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
  const charCode = event.which || event.keyCode;
  if (
    !(charCode > 64 && charCode < 91) &&
    !(charCode > 96 && charCode < 123) &&
    ![193, 201, 205, 211, 218, 209, 225, 233, 237, 243, 250, 241].includes(charCode)
  ) {
    event.preventDefault();
  }
};

export const validateNumberKey = (event: React.KeyboardEvent<HTMLInputElement>, maxLength?: number) => {
  const input = event.currentTarget as HTMLInputElement;
  const charCode = event.which || event.keyCode;
  if (charCode < 48 || charCode > 57) {
    event.preventDefault();
  }
    // Evitar superar el máximo de caracteres
    if (maxLength && input.value.length >= maxLength) {
      event.preventDefault();
    }
};

export const allowLettersAndSpaces = (event: React.KeyboardEvent<HTMLInputElement>) => {
  const charCode = event.which || event.keyCode;
  if (
    !(
      (
        (charCode > 64 && charCode < 91) || // A-Z
        (charCode > 96 && charCode < 123) || // a-z
        [193, 201, 205, 211, 218, 209, 225, 233, 237, 243, 250, 241].includes(charCode) || // Á, É, Í, Ó, Ú, Ñ, etc.
        charCode === 32
      ) // Espacio
    )
  ) {
    event.preventDefault();
  }
};

export const allowLetters = (event: React.KeyboardEvent<HTMLInputElement>) => {
  const charCode = event.which || event.keyCode;
  if (
    !(
      (
        (charCode > 64 && charCode < 91) || // A-Z
        (charCode > 96 && charCode < 123)
      ) // a-z
    )
  ) {
    event.preventDefault();
  }
};
