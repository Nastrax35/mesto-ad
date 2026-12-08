


const showInputError = (formElement, inputElement, errorMessage) => {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.add('popup__input_type_error');
  errorElement.textContent = errorMessage;
  errorElement.classList.add('popup__error_visible');
};

const hideInputError = (formElement, inputElement) => {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.remove('popup__input_type_error');
  errorElement.classList.remove('popup__error_visible');
  errorElement.textContent = '';
};

const checkInputValidity = (formElement, inputElement) => {


  if (!inputElement.validity.valid) {
    const errorMessage =
      inputElement.validity.patternMismatch || inputElement.validity.typeMismatch
        ? inputElement.dataset.errorMessage
        : inputElement.validationMessage;

    showInputError(formElement, inputElement, errorMessage);
  } else {
    hideInputError(formElement, inputElement);
  }
};

const hasInvalidInput = (inputList) => {
  return inputList.some((inputElement) => {
    // функция some проверяте есть ли в массиве
    // хотя бы один элемент который удoвлетворяет заданному условию
    return !inputElement.validity.valid;
})};

const disableSubmitButton = (buttonElement) => {
    buttonElement.classList.add('popup__button_disabled');
    buttonElement.disabled = true;
};

const enableSubmitButton = (buttonElement) => {
    buttonElement.classList.remove('popup__button_disabled');
    buttonElement.disabled = false;
};
const toggleButtonState = (inputList, buttonElement) => {
  if (hasInvalidInput(inputList)) {
    disableSubmitButton(buttonElement)
  } else {
    enableSubmitButton(buttonElement);
  }
};
/**
 * создаем массив всех инпутов формы и кнопку сабмита
 * пробегаемся по массиву инпутов и навешиваем на каждый инпут слушатель события input
 * и еще попутно задаем паттернаы для каждого импута
 * при срабатывании события input проверяем валидность инпута и состояние кнопки сабмита
 * в конце функции проверяем состояние кнопки сабмита
 */
const setEventListeners = (formElement) => {
  const inputList = Array.from(formElement.querySelectorAll('.popup__input'));
  const buttonElement = formElement.querySelector('.popup__button');
  inputList.forEach((inputElement) => {
    if(inputElement.type === 'text') {
      inputElement.pattern = "[A-Za-zА-Яа-яЁё -]+";
    }
    inputElement.addEventListener('input', function () {
      checkInputValidity(formElement, inputElement);
      toggleButtonState(inputList, buttonElement);
    });

  });
  toggleButtonState(inputList, buttonElement);
};

export const clearValidation = (formElement, validationSettings) => {
    const inputList = Array.from(formElement.querySelectorAll(validationSettings.inputSelector));
    const buttonElement = formElement.querySelector(validationSettings.submitButtonSelector);
    inputList.forEach((inputElement) => {
      hideInputError(formElement, inputElement);
    });
    disableSubmitButton(buttonElement);

}

export const enableValidation = (validationSettings) => {
  const formList = Array.from(document.querySelectorAll(validationSettings.formSelector));
  formList.forEach((formElement) => {
    setEventListeners(formElement);
  });
}