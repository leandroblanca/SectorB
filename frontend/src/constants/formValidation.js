export const NAME_PATTERN = String.raw`[\p{L}\p{M}]+(?:[ '\u2019\u002D][\p{L}\p{M}]+)*`;
const nameRegex = new RegExp(`^(?:${NAME_PATTERN})$`, "u");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function nameError(value, label, min, max) {
  const name = value.trim();
  if (name.length < min || name.length > max || !nameRegex.test(name)) {
    return `${label} debe tener entre ${min} y ${max} caracteres. Usá letras, espacios, guiones o apóstrofos.`;
  }
}

export function emailError(value, max = 254) {
  if (value.trim().length > max || !emailRegex.test(value.trim())) {
    return "Ingresá un correo electrónico válido.";
  }
}

export function passwordError(value, max = 72, requireSymbol = false) {
  if (value.length < 8 || value.length > max || new TextEncoder().encode(value).length > 72) {
    return `La contraseña debe tener entre 8 y ${max} caracteres y hasta 72 bytes.`;
  }
  if (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/\d/.test(value)) {
    return "La contraseña debe incluir una mayúscula, una minúscula y un número.";
  }
  if (requireSymbol && !/[^A-Za-z0-9\s]/.test(value)) {
    return "La contraseña debe incluir un símbolo.";
  }
}

export function serviceError({ title, description, price }) {
  if (title.trim().length < 3 || title.trim().length > 50) {
    return "Ingresá un nombre de servicio de entre 3 y 50 caracteres.";
  }
  if (!description.trim() || description.trim().length > 200) {
    return "Ingresá una descripción de hasta 200 caracteres.";
  }
  if (!/^\d+(?:\.\d{1,2})?$/.test(String(price)) || !Number.isSafeInteger(Math.round(Number(price) * 100))) {
    return "Ingresá un precio igual o mayor a cero, con hasta dos decimales.";
  }
}
