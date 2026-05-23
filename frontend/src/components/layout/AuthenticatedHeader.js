import { escapeHtml } from '../../utils/escapeHtml.js';

export function AuthenticatedHeader({ user }) {
  return `
    <header class="site-header">
      <div class="container header-content">
        <a class="brand" href="#/dashboard" aria-label="Finora dashboard">
          <span class="brand-mark" aria-hidden="true">F</span>
          <span>Finora</span>
        </a>
        <nav class="main-nav authenticated-nav" aria-label="Navegacao autenticada">
          <a class="nav-link" href="#/dashboard">Dashboard</a>
          <span>${escapeHtml(user.name)}</span>
        </nav>
        <button class="button button-secondary login-button" type="button" data-logout-button>
          Logout
        </button>
      </div>
    </header>
  `;
}
