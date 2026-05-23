import { AuthLayout } from '../components/layout/AuthLayout.js';
import { AlertMessage } from '../components/ui/AlertMessage.js';
import { FormField } from '../components/ui/FormField.js';

export function LoginPage() {
  return AuthLayout({
    title: 'Entre na sua conta',
    text: 'Acesse seu painel financeiro com uma experiencia simples, privada e organizada.',
    form: `
      <form class="auth-form" data-login-form novalidate>
        ${AlertMessage()}
        ${FormField({ label: 'E-mail', name: 'email', type: 'email', autocomplete: 'email' })}
        ${FormField({ label: 'Senha', name: 'password', type: 'password', autocomplete: 'current-password' })}
        <button class="button button-primary" type="submit" data-default-label="Entrar">Entrar</button>
      </form>
    `,
    footer: 'Ainda nao tem conta? <a href="#/register">Criar cadastro</a>',
  });
}
