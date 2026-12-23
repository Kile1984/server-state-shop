import { validateInput } from "./validateInput";

export function validateFirstName(value) {
  const validValue = value.trim();
  const nameRegex = /^\p{L}+$/u;

  if (validValue === "") {
    return "Input field is empty!!!";
  }

  if (validValue.length < 2) {
    return "Name is to short !!!!";
  }

  if (validValue.length > 20) {
    return "Name cannot exceed 20 characters";
  }

  if (!nameRegex.test(validValue)) {
    return "Name can contain only letters";
  }

  return "";
}

export function validateEmail(value) {
  const validValue = value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (validValue === "") {
    return "Input field is empty!!!";
  }

  if (validValue.length > 254) {
    return "Email cannot contain more than 254 caracters";
  }

  if (!emailRegex.test(validValue)) {
    return "Invalid email format";
  }

  return "";
}

export function validateSubject(value) {
  const validValue = value.trim();

  if (validValue === "") {
    return "Field is empty!";
  }

  if (validValue.length > 100) {
    return "Subject must not exceed 100 characters!!!";
  }

  if (validValue.length < 3) {
    return "Subject must contain at least 3 characters!!!";
  }

  return "";
}

export function validateMessage(value) {
  const validValue = value.trim();

  if (validValue === "") {
    return "Field is empty!";
  }

  if (validValue.length > 1000) {
    return "Message must not exceed 1000 characters!!!";
  }

  if (validValue.length < 10) {
    return "Message must contain at least 10 characters!!!";
  }

  return "";
}

export function validateForm(formData) {
  const errors = {};

  errors.name = validateFirstName(formData.name);
  errors.email = validateEmail(formData.email);
  errors.subject = validateSubject(formData.subject);
  errors.message = validateMessage(formData.message);

  errors.phones = formData.phones.reduce((acc, phone) => {
    acc[phone.id] = validateInput(phone.value);
    return acc;
  }, {});

  return errors;
}
