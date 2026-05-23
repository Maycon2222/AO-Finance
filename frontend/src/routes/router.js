import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { LoadingState } from '../components/ui/LoadingState.js';
import { authService } from '../services/authService.js';
import { setupAuthForms } from './setupAuthForms.js';
import { setupDashboard } from './setupDashboard.js';

const publicRoutes = {
  '/': HomePage,
  '/login': LoginPage,
  '/register': RegisterPage,
};

function getRoute() {
  const hash = window.location.hash.replace('#', '');
  return hash || '/';
}

function navigate(path) {
  window.location.hash = path;
}

async function render(app) {
  const route = getRoute();

  if (route === '/dashboard') {
    app.innerHTML = LoadingState('Carregando painel financeiro...');
    const session = await authService.getCurrentUser();

    if (!session.success) {
      navigate('/login');
      return;
    }

    app.innerHTML = DashboardPage({ user: session.data.user });
    setupDashboard(app, navigate);
    return;
  }

  const Page = publicRoutes[route] || HomePage;
  app.innerHTML = Page();
  setupAuthForms(app, navigate);
}

export function initRouter(app) {
  window.addEventListener('hashchange', () => render(app));
  render(app);
}
