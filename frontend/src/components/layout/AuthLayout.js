export function AuthLayout({ title, text, form, footer }) {
  return `
    <main class="auth-screen">
      <section class="auth-panel">
        <a class="brand auth-brand" href="#/" aria-label="Finora pagina inicial">
          <span class="brand-mark" aria-hidden="true">F</span>
          <span>Finora</span>
        </a>
        <div class="auth-heading">
          <span class="section-eyebrow">Acesso seguro</span>
          <h1>${title}</h1>
          <p>${text}</p>
        </div>
        ${form}
        <p class="auth-footer">${footer}</p>
      </section>
      <aside class="auth-aside" aria-label="Compromissos de privacidade da Finora">
        <div class="trust-card">
          <span class="section-eyebrow">Privacidade e confianca</span>
          <h2>Controle financeiro com cuidado em cada etapa.</h2>
          <p>
            A Finora foi pensada para oferecer uma experiencia clara, segura e
            transparente para quem organiza dados financeiros pessoais ou empresariais.
          </p>
          <div class="trust-list">
            <article>
              <span>01</span>
              <div>
                <h3>Politica de Privacidade</h3>
                <p>Informacoes apresentadas com clareza sobre uso, armazenamento e finalidade dos dados.</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Termos de Uso</h3>
                <p>Regras objetivas para acesso ao sistema, responsabilidades e limites de utilizacao.</p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Tratamento de Dados</h3>
                <p>Dados financeiros tratados com criterio, minimizacao e foco na finalidade informada.</p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Seguranca da Conta</h3>
                <p>Recursos de protecao para preservar o acesso e reduzir riscos de uso indevido.</p>
              </div>
            </article>
          </div>
          <p class="trust-note">
            Ao continuar, voce confirma que leu e concorda com as diretrizes de uso da plataforma.
          </p>
        </div>
      </aside>
    </main>
  `;
}
