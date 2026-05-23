export function InfoCard({ eyebrow, title, text, tone = 'default' }) {
  return `
    <article class="info-card info-card-${tone}">
      ${eyebrow ? `<span class="card-eyebrow">${eyebrow}</span>` : ''}
      <h3>${title}</h3>
      <p>${text}</p>
    </article>
  `;
}
