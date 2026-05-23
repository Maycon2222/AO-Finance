const footerLinks = ['Privacidade', 'Termos', 'Suporte'];

export function Footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-content">
        <div>
          <a class="brand footer-brand" href="#" aria-label="Finora pagina inicial">
            <span class="brand-mark" aria-hidden="true">F</span>
            <span>Finora</span>
          </a>
          <p>Gestao financeira ficticia para organizar decisoes com clareza.</p>
        </div>
        <nav class="footer-links" aria-label="Links do rodape">
          ${footerLinks.map((link) => `<a href="#">${link}</a>`).join('')}
        </nav>
      </div>
    </footer>
  `;
}
