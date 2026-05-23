export function Button({ label, href = '#', variant = 'primary', className = '' }) {
  return `<a class="button button-${variant} ${className}" href="${href}">${label}</a>`;
}
