import { AuthenticatedHeader } from '../components/layout/AuthenticatedHeader.js';

export function DashboardPage({ user }) {
  return `
    ${AuthenticatedHeader({ user })}
    <main class="dashboard-page">
      <section class="container dashboard-hero">
        <div>
          <span class="section-eyebrow">Financial intelligence</span>
          <h1>Centro financeiro</h1>
          <p>
            Acompanhe seu fluxo de caixa, investimentos e padroes de consumo com
            uma visao executiva e recorrente.
          </p>
        </div>
        <button class="button button-primary" type="button" data-new-transaction>
          Nova transacao
        </button>
      </section>
      <section class="container dashboard-content" data-dashboard-content>
        <p class="state-message">Preparando painel...</p>
      </section>
    </main>
  `;
}
