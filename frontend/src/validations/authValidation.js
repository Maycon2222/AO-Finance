const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function hasStrongPassword(password) {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password)
  );
}

export function validateLoginForm(data) {
  if (!emailPattern.test(String(data.email || '').trim())) {
    return { valid: false, message: 'Informe um e-mail valido.' };
  }

  if (!data.password) {
    return { valid: false, message: 'Informe sua senha.' };
  }

  return { valid: true };
}

export function validateRegisterForm(data) {
  if (String(data.name || '').trim().length < 2) {
    return { valid: false, message: 'Informe seu nome.' };
  }

  if (!emailPattern.test(String(data.email || '').trim())) {
    return { valid: false, message: 'Informe um e-mail valido.' };
  }

  if (!hasStrongPassword(String(data.password || ''))) {
    return {
      valid: false,
      message: 'Use senha com 8 caracteres, letra maiuscula, minuscula e numero.',
    };
  }

  return { valid: true };
}
