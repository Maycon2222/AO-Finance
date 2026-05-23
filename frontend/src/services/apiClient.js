const API_BASE_URL =
  window.location.port === '4173' ? '/api' : 'http://localhost:4173/api';

export async function apiRequest(path, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: options.method || 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const payload = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: payload.message || 'Nao foi possivel concluir a solicitacao.',
      };
    }

    return payload;
  } catch {
    return {
      success: false,
      message: 'Falha de conexao com o servidor.',
    };
  }
}
