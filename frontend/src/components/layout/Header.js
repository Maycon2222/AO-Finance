import { Button } from '../ui/Button.js';

const navItems = [
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Funcionalidades', href: '#funcionalidades' },
  { label: 'Seguranca', href: '#seguranca' },
  { label: 'Planos', href: '#planos' },
];

export function Header() {
  const navLinks = navItems
    .map((item) => `<a class="nav-link" href="${item.href}">${item.label}</a>`)
    .join('');

  return `
    <header class="site-header">
      <div class="container header-content">
        <a class="brand" href="#" aria-label="Finora pagina inicial">
          <span class="brand-mark" aria-hidden="true">F</span>
          <span>Finora</span>
        </a>
        <nav class="main-nav" aria-label="Navegacao principal">
          ${navLinks}
        </nav>
        ${Button({ label: 'Login', href: '#/login', variant: 'secondary', className: 'login-button' })}
      </div>
    </header>
  `;
}
