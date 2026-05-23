import { authService } from '../services/authService.js';
import { validateLoginForm, validateRegisterForm } from '../validations/authValidation.js';
import { setFormError, setFormLoading } from '../utils/dom.js';

export function setupAuthForms(app, navigate) {
  const loginForm = app.querySelector('[data-login-form]');
  const registerForm = app.querySelector('[data-register-form]');

  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = Object.fromEntries(new FormData(loginForm));
      const validation = validateLoginForm(formData);

      if (!validation.valid) {
        setFormError(loginForm, validation.message);
        return;
      }

      setFormLoading(loginForm, true);
      const result = await authService.login(formData);
      setFormLoading(loginForm, false);

      if (!result.success) {
        setFormError(loginForm, result.message);
        return;
      }

      navigate('/dashboard');
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = Object.fromEntries(new FormData(registerForm));
      const validation = validateRegisterForm(formData);

      if (!validation.valid) {
        setFormError(registerForm, validation.message);
        return;
      }

      setFormLoading(registerForm, true);
      const result = await authService.register(formData);
      setFormLoading(registerForm, false);

      if (!result.success) {
        setFormError(registerForm, result.message);
        return;
      }

      navigate('/dashboard');
    });
  }
}
