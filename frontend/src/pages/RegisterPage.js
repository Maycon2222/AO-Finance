import { AuthLayout } from '../components/layout/AuthLayout.js';
import { AlertMessage } from '../components/ui/AlertMessage.js';
import { FormField } from '../components/ui/FormField.js';

export function RegisterPage() {
  return AuthLayout({
    title: 'Crie seu cadastro',
    text: 'Organize suas informacoes financeiras em um ambiente preparado para privacidade, clareza e controle.',
    form: `
      <form class="auth-form" data-register-form novalidate>
        ${AlertMessage()}
        ${FormField({ label: 'Nome', name: 'name', autocomplete: 'name' })}
        ${FormField({ label: 'E-mail', name: 'email', type: 'email', autocomplete: 'email' })}
        ${FormField({
          label: 'Senha',
          name: 'password',
          type: 'password',
          autocomplete: 'new-password',
          hint: 'Use no minimo 8 caracteres, com maiuscula, minuscula e numero.',
        })}
        <button class="button button-primary" type="submit" data-default-label="Cadastrar">Cadastrar</button>
      </form>
    `,
    footer: 'Ja tem conta? <a href="#/login">Entrar</a>',
  });
}
