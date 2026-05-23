import { Button } from '../ui/Button.js';

export function PricingCtaSection() {
  return `
    <section class="section cta-section" id="planos">
      <div class="container cta-panel">
        <div>
          <span class="section-eyebrow">Teste gratis</span>
          <h2>Comece com uma visao financeira mais organizada.</h2>
          <p>
            Explore a experiencia ficticia da Finora com uma chamada para teste,
            sem cadastro real e sem coleta de dados nesta pagina inicial.
          </p>
        </div>
        ${Button({ label: 'Experimentar agora', href: '#/register' })}
      </div>
    </section>
  `;
}
