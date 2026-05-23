export function LoadingState(message = 'Carregando...') {
  return `
    <main class="state-screen">
      <div class="state-card">
        <span class="loader" aria-hidden="true"></span>
        <p>${message}</p>
      </div>
    </main>
  `;
}
