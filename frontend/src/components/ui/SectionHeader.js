export function SectionHeader({ eyebrow, title, text }) {
  return `
    <div class="section-header">
      <span class="section-eyebrow">${eyebrow}</span>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
  `;
}
