export function setFormError(form, message) {
  const alert = form.querySelector('[data-form-alert]');
  if (!alert) return;

  alert.textContent = message;
  alert.hidden = false;
}

export function setFormLoading(form, isLoading) {
  const button = form.querySelector('button[type="submit"]');
  const alert = form.querySelector('[data-form-alert]');

  if (button) {
    button.disabled = isLoading;
    button.textContent = isLoading ? 'Processando...' : button.dataset.defaultLabel;
  }

  if (alert && isLoading) {
    alert.hidden = true;
    alert.textContent = '';
  }
}
