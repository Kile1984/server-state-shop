export const validateInput = function (value) {
  const phoneRegex = /^\+?\d+$/;
  const normalizedValue = value.replace(/[\s-]/g, "");
  const digits = normalizedValue.replace("+", "");
  const validValue = value.trim();

  if (validValue === "") {
    return "Field is empty";
  }

  if (!phoneRegex.test(normalizedValue)) {
    return "Incoret phone number format";
  }

  if (digits.length < 8 || digits.length > 15) {
    return "Phone number length is incorect";
  }

  return "";
};
