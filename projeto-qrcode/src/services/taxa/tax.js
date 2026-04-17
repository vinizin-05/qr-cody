// services/tax.js

export function getQRCodeTax(type) {
  return type == 2 ? 2 : 1;
}

export function getPasswordTax() {
  let tax = 1;

  const length = Number(process.env.PASSWORD_LENGTH);

  if (length >= 10) tax += 1;
  if (length >= 16) tax += 2;

  if (process.env.UPPERCASE_LETTERS === "true") tax += 1;
  if (process.env.LOWERCASE_LETTERS === "true") tax += 1;
  if (process.env.NUMBERS === "true") tax += 1;
  if (process.env.SPECIAL_CHARACTERS === "true") tax += 2;

  return tax;
}