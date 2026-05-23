export function FormField({ label, name, type = 'text', autocomplete, hint }) {
  return `
    <label class="form-field">
      <span>${label}</span>
      <input
        name="${name}"
        type="${type}"
        autocomplete="${autocomplete || 'off'}"
        required
      />
      ${hint ? `<small>${hint}</small>` : ''}
    </label>
  `;
}
