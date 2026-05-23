import { Button } from '../ui/Button.js';

export function Hero() {
  return `
    <section class="hero-section">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="hero-eyebrow">Gestao financeira simples e segura</span>
          <h1>Controle financeiro com visao clara para cada decisao.</h1>
          <p>
            A Finora e uma plataforma ficticia para acompanhar receitas, despesas,
            metas e fluxo de caixa em um painel limpo para pessoas e empresas.
          </p>
          <div class="hero-actions">
            ${Button({ label: 'Comecar teste gratis', href: '#planos' })}
            ${Button({ label: 'Ver funcionalidades', href: '#funcionalidades', variant: 'ghost' })}
          </div>
        </div>
        <div class="hero-visual" aria-label="Previa ficticia do painel financeiro">
          <div class="dashboard-card">
            <div class="dashboard-topline">
              <span>Resumo mensal</span>
              <strong>+18%</strong>
            </div>
            <div class="balance-panel">
              <span>Saldo previsto</span>
              <strong>R$ 24.800</strong>
            </div>
            <div class="chart-bars" aria-hidden="true">
              <span style="height: 46%"></span>
              <span style="height: 66%"></span>
              <span style="height: 52%"></span>
              <span style="height: 78%"></span>
              <span style="height: 61%"></span>
              <span style="height: 88%"></span>
            </div>
            <div class="dashboard-list">
              <div><span>Receitas</span><strong>R$ 38.200</strong></div>
              <div><span>Despesas</span><strong>R$ 13.400</strong></div>
              <div><span>Reservas</span><strong>R$ 8.900</strong></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
