const NAME_PATTERN = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const US_PHONE_PATTERN = /^[2-9]\d{2}[2-9]\d{6}$/;

export const isValidName = (value) => NAME_PATTERN.test(value.trim());

export const isValidEmail = (value) => EMAIL_PATTERN.test(value.trim());

export const isValidPhone = (value) => US_PHONE_PATTERN.test(value.replace(/\D/g, ''));
