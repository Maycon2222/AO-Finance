import { authService } from '../services/authService.js';
import { transactionService } from '../services/transactionService.js';
import { escapeHtml } from '../utils/escapeHtml.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import { validateTransactionForm } from '../validations/transactionValidation.js';

const transactionPresets = {
  INCOME: {
    label: 'Receita',
    descriptions: ['Salario', 'Venda', 'Servico prestado', 'Reembolso', 'Rendimento'],
    categories: ['Salario', 'Vendas', 'Servicos', 'Reembolsos', 'Rendimentos'],
  },
  EXPENSE: {
    label: 'Despesa',
    descriptions: [
      'Aluguel',
      'Energia',
      'Internet',
      'Mercado',
      'Consulta medica',
      'Mensalidade escolar',
      'Transporte',
    ],
    categories: [
      'Moradia',
      'Contas fixas',
      'Alimentacao',
      'Saude',
      'Educacao',
      'Transporte',
      'Lazer',
      'Assinaturas',
      'Impostos',
      'Operacional',
    ],
  },
  INVESTMENT: {
    label: 'Investimento / aplicacao',
    descriptions: ['Aporte mensal', 'Compra de ativo', 'Aplicacao em renda fixa', 'Reserva de emergencia'],
    categories: ['Tesouro Direto', 'CDB', 'Fundos', 'Acoes', 'Reserva de emergencia'],
  },
};

export async function setupDashboard(app, navigate) {
  const logoutButton = app.querySelector('[data-logout-button]');
  const dashboardContent = app.querySelector('[data-dashboard-content]');
  const newTransactionButton = app.querySelector('[data-new-transaction]');

  const state = {
    filters: {
      type: '',
      category: '',
      month: '',
    },
    categories: [],
    transactions: [],
    editingTransaction: null,
  };

  if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
      await authService.logout();
      navigate('/');
    });
  }

  if (!dashboardContent) return;

  if (newTransactionButton) {
    newTransactionButton.addEventListener('click', () => openTransactionModal(app, state));
  }

  dashboardContent.addEventListener('submit', async (event) => {
    if (event.target.matches('[data-filter-form]')) {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.target));
      state.filters = data;
      await loadTransactions(dashboardContent, state);
    }

    if (event.target.matches('[data-transaction-form]')) {
      event.preventDefault();
      await saveTransaction(app, dashboardContent, state, event.target);
    }
  });

  dashboardContent.addEventListener('click', async (event) => {
    const closeModal = event.target.closest('[data-close-modal]');
    const newButton = event.target.closest('[data-new-transaction]');
    const viewButton = event.target.closest('[data-analytics-view]');
    const editButton = event.target.closest('[data-edit-transaction]');
    const deleteButton = event.target.closest('[data-delete-transaction]');

    if (newButton) {
      openTransactionModal(app, state);
    }

    if (viewButton) {
      setAnalyticsView(dashboardContent, viewButton.dataset.analyticsView);
    }

    if (closeModal) {
      closeTransactionModal(app, state);
    }

    if (editButton) {
      const transaction = state.transactions.find((item) => item.id === editButton.dataset.id);
      if (transaction) openTransactionModal(app, state, transaction);
    }

    if (deleteButton) {
      await deleteTransaction(dashboardContent, state, deleteButton.dataset.id);
    }
  });

  dashboardContent.addEventListener('change', (event) => {
    if (event.target.matches('[data-transaction-type]')) {
      refreshPresetFields(app, event.target.value);
    }

    if (event.target.matches('[data-description-preset]')) {
      const form = event.target.closest('[data-transaction-form]');
      const descriptionInput = form?.querySelector('[name="description"]');
      if (descriptionInput && event.target.value) descriptionInput.value = event.target.value;
    }

    if (event.target.matches('[data-category-preset]')) {
      const form = event.target.closest('[data-transaction-form]');
      const categoryInput = form?.querySelector('[name="category"]');
      const customField = form?.querySelector('[data-custom-category-field]');

      if (!categoryInput || !customField) return;

      if (event.target.value === '__custom') {
        categoryInput.value = '';
        categoryInput.type = 'text';
        customField.hidden = false;
        categoryInput.focus();
        return;
      }

      categoryInput.value = event.target.value;
      categoryInput.type = 'hidden';
      customField.hidden = true;
    }
  });

  await loadTransactions(dashboardContent, state);
}

async function loadTransactions(container, state) {
  container.innerHTML = '<p class="state-message">Carregando transacoes...</p>';
  const result = await transactionService.list(state.filters);

  if (!result.success) {
    container.innerHTML = `<div class="alert alert-error">${escapeHtml(result.message)}</div>`;
    return;
  }

  state.transactions = result.data.transactions;
  state.categories = mergeCategories(state.categories, result.data.categories);
  renderDashboard(container, result.data, state);
}

function renderDashboard(container, data, state) {
  const analytics = buildAnalytics(data.transactions, data.summary);

  container.innerHTML = `
    ${renderFinancialHero(data.summary, analytics)}
    ${renderSummary(data.summary)}
    ${renderAnalytics(analytics)}
    ${renderFilters(state)}
    ${renderTransactions(data.transactions)}
    <div data-modal-root></div>
  `;
}

function renderFinancialHero(summary, analytics) {
  return `
    <section class="finance-hero-panel">
      <div class="hero-insight-main">
        <div>
          <span class="section-eyebrow">Visao inteligente</span>
          <h2>${analytics.mainInsight.title}</h2>
          <p>${analytics.mainInsight.text}</p>
        </div>
        <div class="hero-balance-card">
          <span>Saldo projetado</span>
          <strong>${formatCurrency(summary.balance)}</strong>
          <div class="mini-progress" aria-label="Distribuicao financeira">
            <span style="width: ${analytics.distribution.income}%"></span>
          </div>
          <small>${analytics.distribution.income}% das movimentacoes em receitas</small>
        </div>
      </div>
      <div class="intelligence-strip">
        ${analytics.signals.map(renderSignal).join('')}
      </div>
    </section>
  `;
}

function renderSummary(summary) {
  return `
    <section class="summary-grid" aria-label="Resumo financeiro">
      <article class="metric-card metric-card-featured metric-balance">
        <span class="metric-icon" aria-hidden="true">R$</span>
        <span>Saldo atual</span>
        <strong>${formatCurrency(summary.balance)}</strong>
      </article>
      <article class="metric-card metric-income">
        <span class="metric-icon" aria-hidden="true">+</span>
        <span>Total de receitas</span>
        <strong>${formatCurrency(summary.income)}</strong>
      </article>
      <article class="metric-card metric-expense">
        <span class="metric-icon" aria-hidden="true">-</span>
        <span>Total de despesas</span>
        <strong>${formatCurrency(summary.expense)}</strong>
      </article>
      <article class="metric-card metric-investment">
        <span class="metric-icon" aria-hidden="true">%</span>
        <span>Investimentos</span>
        <strong>${formatCurrency(summary.investment || 0)}</strong>
      </article>
      <article class="metric-card">
        <span class="metric-icon" aria-hidden="true">#</span>
        <span>Transacoes</span>
        <strong>${summary.count}</strong>
      </article>
    </section>
  `;
}

function renderAnalytics(analytics) {
  return `
    <section class="analytics-switcher" aria-label="Alternar visualizacao das analises">
      <button class="analytics-chip active" type="button" data-analytics-view="all">Visao geral</button>
      <button class="analytics-chip" type="button" data-analytics-view="flow">Fluxo</button>
      <button class="analytics-chip" type="button" data-analytics-view="categories">Categorias</button>
      <button class="analytics-chip" type="button" data-analytics-view="distribution">Distribuicao</button>
    </section>
    <section class="analytics-grid" aria-label="Analises financeiras">
      <article class="dashboard-panel chart-panel" data-analytics-card="flow">
        <div class="panel-heading compact">
          <div>
            <h2>Receitas vs despesas</h2>
            <p>Comparativo direto do periodo filtrado.</p>
          </div>
        </div>
        <div class="comparison-bars">
          ${renderComparisonBar('Receitas', analytics.comparison.income, analytics.comparison.max, 'income')}
          ${renderComparisonBar('Despesas', analytics.comparison.expense, analytics.comparison.max, 'expense')}
          ${renderComparisonBar('Investimentos', analytics.comparison.investment, analytics.comparison.max, 'investment')}
        </div>
      </article>
      <article class="dashboard-panel chart-panel" data-analytics-card="flow">
        <div class="panel-heading compact">
          <div>
            <h2>Evolucao mensal</h2>
            <p>Fluxo liquido dos ultimos meses cadastrados.</p>
          </div>
        </div>
        <div class="monthly-chart">
          ${analytics.monthly.map(renderMonthlyBar).join('')}
        </div>
      </article>
      <article class="dashboard-panel chart-panel" data-analytics-card="categories">
        <div class="panel-heading compact">
          <div>
            <h2>Por categoria</h2>
            <p>Onde o dinheiro esta mais concentrado.</p>
          </div>
        </div>
        <div class="category-chart">
          ${analytics.categories.length ? analytics.categories.map(renderCategoryBar).join('') : renderEmptyChart()}
        </div>
      </article>
      <article class="dashboard-panel chart-panel distribution-panel" data-analytics-card="distribution">
        <div class="panel-heading compact">
          <div>
            <h2>Distribuicao financeira</h2>
            <p>Composicao entre receitas, despesas e aportes.</p>
          </div>
        </div>
        <div class="donut-wrap">
          <div class="donut-chart" style="${analytics.donutStyle}" aria-hidden="true"></div>
          <div class="donut-legend">
            <span><i class="legend-income"></i>Receitas ${analytics.distribution.income}%</span>
            <span><i class="legend-expense"></i>Despesas ${analytics.distribution.expense}%</span>
            <span><i class="legend-investment"></i>Investimentos ${analytics.distribution.investment}%</span>
          </div>
        </div>
      </article>
    </section>
  `;
}

function setAnalyticsView(container, view) {
  const chips = container.querySelectorAll('[data-analytics-view]');
  const cards = container.querySelectorAll('[data-analytics-card]');

  chips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.analyticsView === view);
  });

  cards.forEach((card) => {
    const isVisible = view === 'all' || card.dataset.analyticsCard === view;
    card.hidden = !isVisible;
  });
}

function renderFilters(state) {
  return `
    <section class="dashboard-panel filter-panel">
      <div class="filter-heading">
        <div>
          <span class="section-eyebrow">Refinar analise</span>
          <h2>Filtros inteligentes</h2>
        </div>
        <small>Atualize os graficos e transacoes em tempo real</small>
      </div>
      <form class="filter-form" data-filter-form>
        <label>
          <span>Tipo</span>
          <select name="type">
            <option value="">Todos</option>
            <option value="INCOME" ${state.filters.type === 'INCOME' ? 'selected' : ''}>Receitas</option>
            <option value="EXPENSE" ${state.filters.type === 'EXPENSE' ? 'selected' : ''}>Despesas</option>
            <option value="INVESTMENT" ${state.filters.type === 'INVESTMENT' ? 'selected' : ''}>Investimentos</option>
          </select>
        </label>
        <label>
          <span>Categoria</span>
          <select name="category">
            <option value="">Todas</option>
            ${state.categories
              .map(
                (category) =>
                  `<option value="${escapeHtml(category)}" ${
                    state.filters.category === category ? 'selected' : ''
                  }>${escapeHtml(category)}</option>`,
              )
              .join('')}
          </select>
        </label>
        <label>
          <span>Mes</span>
          <input type="month" name="month" value="${escapeHtml(state.filters.month || '')}" />
        </label>
        <button class="button button-secondary" type="submit">Filtrar</button>
      </form>
    </section>
  `;
}

function renderTransactions(transactions) {
  return `
    <section class="dashboard-panel">
      <div class="panel-heading">
        <div>
          <h2>Transacoes recentes</h2>
          <p>Receitas, despesas e movimentacoes cadastradas.</p>
        </div>
        <span>${transactions.length} registros</span>
      </div>
      ${
        transactions.length
          ? `<div class="transaction-list">${transactions.map(renderTransactionRow).join('')}</div>`
          : `<div class="empty-state">
              <h3>Nenhuma transacao encontrada</h3>
              <p>Cadastre sua primeira receita ou despesa para acompanhar seu saldo automaticamente.</p>
              <button class="button button-primary" type="button" data-new-transaction>Nova transacao</button>
            </div>`
      }
    </section>
  `;
}

function renderTransactionRow(transaction) {
  const isIncome = transaction.type === 'INCOME';
  const isInvestment = transaction.type === 'INVESTMENT';
  const signedAmount = isIncome ? transaction.amount : -transaction.amount;
  const typeLabel = isIncome ? 'Receita' : isInvestment ? 'Investimento' : 'Despesa';

  return `
    <article class="transaction-row ${
      isIncome ? 'transaction-income' : isInvestment ? 'transaction-investment' : 'transaction-expense'
    }">
      <div>
        <span class="transaction-type">${typeLabel}</span>
        <h3>${escapeHtml(transaction.description)}</h3>
        <p>${escapeHtml(transaction.category)} · ${formatDate(transaction.date)}</p>
        ${transaction.note ? `<small>${escapeHtml(transaction.note)}</small>` : ''}
      </div>
      <div class="transaction-actions">
        <strong>${formatCurrency(signedAmount)}</strong>
        <button class="text-button" type="button" data-edit-transaction data-id="${transaction.id}">Editar</button>
        <button class="text-button danger" type="button" data-delete-transaction data-id="${transaction.id}">Excluir</button>
      </div>
    </article>
  `;
}

function buildAnalytics(transactions, summary) {
  const comparison = {
    income: summary.income || 0,
    expense: summary.expense || 0,
    investment: summary.investment || 0,
    max: Math.max(summary.income || 0, summary.expense || 0, summary.investment || 0, 1),
  };
  const totalMovement = comparison.income + comparison.expense + comparison.investment;
  const distribution = {
    income: toPercent(comparison.income, totalMovement),
    expense: toPercent(comparison.expense, totalMovement),
    investment: toPercent(comparison.investment, totalMovement),
  };
  const categories = buildCategoryAnalytics(transactions);
  const monthly = buildMonthlyAnalytics(transactions);
  const mainInsight = buildMainInsight(summary);
  const signals = buildSignals(summary, categories);

  return {
    categories,
    comparison,
    distribution,
    donutStyle: buildDonutStyle(distribution),
    mainInsight,
    monthly,
    signals,
  };
}

function buildMainInsight(summary) {
  if (!summary.count) {
    return {
      title: 'Comece criando sua primeira movimentacao',
      text: 'Ao cadastrar receitas, despesas e investimentos, o painel passa a mostrar tendencias e distribuicoes automaticamente.',
    };
  }

  if (summary.balance > 0 && summary.investment > 0) {
    return {
      title: 'Seu fluxo esta positivo e com aportes registrados',
      text: 'O saldo atual esta acima das saidas e parte do dinheiro ja foi direcionada para investimentos.',
    };
  }

  if (summary.balance > 0) {
    return {
      title: 'Seu saldo esta positivo no periodo',
      text: 'As receitas superam as saidas cadastradas. Use os graficos para identificar onde manter consistencia.',
    };
  }

  return {
    title: 'Acompanhe as saidas com mais proximidade',
    text: 'As despesas e aportes estao pressionando o saldo. Revise categorias para ajustar prioridades.',
  };
}

function buildSignals(summary, categories) {
  const burnRate = summary.income ? Math.round((summary.expense / summary.income) * 100) : 0;
  const investmentRate = summary.income ? Math.round((summary.investment / summary.income) * 100) : 0;
  const topCategory = categories[0]?.name || 'Sem categoria';

  return [
    {
      label: 'Pressao de gastos',
      value: `${burnRate}%`,
      text: burnRate > 70 ? 'Pede atencao' : 'Sob controle',
    },
    {
      label: 'Taxa de aporte',
      value: `${investmentRate}%`,
      text: investmentRate > 0 ? 'Investimento ativo' : 'Sem aportes no filtro',
    },
    {
      label: 'Categoria foco',
      value: topCategory,
      text: 'Maior concentracao',
    },
  ];
}

function renderSignal(signal) {
  return `
    <article>
      <span>${signal.label}</span>
      <strong>${escapeHtml(signal.value)}</strong>
      <small>${signal.text}</small>
    </article>
  `;
}

function buildCategoryAnalytics(transactions) {
  const totals = transactions.reduce((acc, transaction) => {
    const key = transaction.category || 'Sem categoria';
    acc[key] = (acc[key] || 0) + Number(transaction.amount);
    return acc;
  }, {});
  const max = Math.max(...Object.values(totals), 1);

  return Object.entries(totals)
    .map(([name, value]) => ({
      name,
      value,
      percent: Math.max(6, Math.round((value / max) * 100)),
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
}

function buildMonthlyAnalytics(transactions) {
  const monthlyTotals = transactions.reduce((acc, transaction) => {
    const date = new Date(transaction.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const amount = Number(transaction.amount);
    const signedAmount = transaction.type === 'INCOME' ? amount : -amount;
    acc[key] = (acc[key] || 0) + signedAmount;
    return acc;
  }, {});
  const entries = Object.entries(monthlyTotals).sort(([a], [b]) => a.localeCompare(b)).slice(-6);
  const max = Math.max(...entries.map(([, value]) => Math.abs(value)), 1);

  if (!entries.length) {
    return [{ label: 'Atual', value: 0, height: 8, positive: true }];
  }

  return entries.map(([key, value]) => ({
    label: formatMonthLabel(key),
    value,
    height: Math.max(8, Math.round((Math.abs(value) / max) * 100)),
    positive: value >= 0,
  }));
}

function renderComparisonBar(label, value, max, tone) {
  const width = Math.max(4, Math.round((value / max) * 100));

  return `
    <div class="comparison-row comparison-${tone}">
      <div>
        <span>${label}</span>
        <strong>${formatCurrency(value)}</strong>
      </div>
      <div class="bar-track">
        <span style="width: ${width}%"></span>
      </div>
    </div>
  `;
}

function renderMonthlyBar(item) {
  return `
    <div class="month-bar ${item.positive ? 'positive' : 'negative'}">
      <span class="month-value">${formatCurrency(item.value)}</span>
      <div style="height: ${item.height}%"></div>
      <small>${item.label}</small>
    </div>
  `;
}

function renderCategoryBar(item) {
  return `
    <div class="category-row">
      <div>
        <span>${escapeHtml(item.name)}</span>
        <strong>${formatCurrency(item.value)}</strong>
      </div>
      <div class="bar-track">
        <span style="width: ${item.percent}%"></span>
      </div>
    </div>
  `;
}

function renderEmptyChart() {
  return `
    <div class="chart-empty">
      <strong>Sem dados ainda</strong>
      <p>Cadastre movimentacoes para visualizar categorias.</p>
    </div>
  `;
}

function buildDonutStyle(distribution) {
  const incomeEnd = distribution.income;
  const expenseEnd = distribution.income + distribution.expense;

  return `--income-end: ${incomeEnd}%; --expense-end: ${expenseEnd}%;`;
}

function toPercent(value, total) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

function formatMonthLabel(key) {
  const [year, month] = key.split('-').map(Number);
  return new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(new Date(year, month - 1, 1));
}

function openTransactionModal(app, state, transaction = null) {
  state.editingTransaction = transaction;
  const modalRoot = app.querySelector('[data-modal-root]');
  if (!modalRoot) return;
  const selectedType = transaction?.type || 'INCOME';
  const selectedPreset = transactionPresets[selectedType];
  const isCustomCategory =
    transaction?.category && !selectedPreset.categories.includes(transaction.category);

  modalRoot.innerHTML = `
    <div class="modal-backdrop" role="presentation">
      <section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="transaction-modal-title">
        <div class="modal-heading">
          <div>
            <span class="section-eyebrow">Movimentacao</span>
            <h2 id="transaction-modal-title">${transaction ? 'Editar transacao' : 'Nova transacao'}</h2>
            <p>Use uma opcao pronta ou personalize os dados da movimentacao.</p>
          </div>
          <button class="icon-button" type="button" data-close-modal aria-label="Fechar">×</button>
        </div>
        <form class="transaction-form" data-transaction-form novalidate>
          <div class="alert alert-error" data-form-alert hidden></div>
          <label>
            <span>Tipo</span>
            <select name="type" required data-transaction-type>
              <option value="INCOME" ${selectedType === 'INCOME' ? 'selected' : ''}>Receita</option>
              <option value="EXPENSE" ${selectedType === 'EXPENSE' ? 'selected' : ''}>Despesa</option>
              <option value="INVESTMENT" ${selectedType === 'INVESTMENT' ? 'selected' : ''}>Investimento / aplicacao</option>
            </select>
          </label>
          <div class="form-grid">
            <label>
              <span>Descricao predefinida</span>
              <select data-description-preset>
                <option value="">Escolher opcao</option>
                ${renderPresetOptions(selectedPreset.descriptions, transaction?.description)}
              </select>
            </label>
            <label>
              <span>Categoria predefinida</span>
              <select data-category-preset>
                <option value="">Escolher categoria</option>
                ${renderPresetOptions(selectedPreset.categories, transaction?.category)}
                <option value="__custom">Outra categoria</option>
              </select>
            </label>
          </div>
          <label>
            <span>Descricao</span>
            <input name="description" required maxlength="120" value="${escapeHtml(transaction?.description || '')}" />
          </label>
          <div class="form-grid">
            <label>
              <span>Valor</span>
              <input name="amount" type="number" min="0.01" step="0.01" required value="${transaction?.amount || ''}" />
            </label>
            <label>
              <span>Data</span>
              <input name="date" type="date" required value="${formatDateInput(transaction?.date)}" />
            </label>
          </div>
          <label data-custom-category-field ${isCustomCategory ? '' : 'hidden'}>
            <span>Categoria</span>
            <input
              name="category"
              type="${isCustomCategory ? 'text' : 'hidden'}"
              required
              maxlength="80"
              value="${escapeHtml(transaction?.category || '')}"
            />
          </label>
          <label>
            <span>Observacao opcional</span>
            <textarea name="note" maxlength="240">${escapeHtml(transaction?.note || '')}</textarea>
          </label>
          <div class="modal-actions">
            <button class="button button-secondary" type="button" data-close-modal>Cancelar</button>
            <button class="button button-primary" type="submit" data-default-label="Salvar">Salvar</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function refreshPresetFields(app, type) {
  const form = app.querySelector('[data-transaction-form]');
  if (!form) return;

  const presets = transactionPresets[type] || transactionPresets.EXPENSE;
  const descriptionSelect = form.querySelector('[data-description-preset]');
  const categorySelect = form.querySelector('[data-category-preset]');
  const categoryInput = form.querySelector('[name="category"]');
  const customField = form.querySelector('[data-custom-category-field]');

  if (descriptionSelect) {
    descriptionSelect.innerHTML = `
      <option value="">Escolher opcao</option>
      ${renderPresetOptions(presets.descriptions)}
    `;
  }

  if (categorySelect) {
    categorySelect.innerHTML = `
      <option value="">Escolher categoria</option>
      ${renderPresetOptions(presets.categories)}
      <option value="__custom">Outra categoria</option>
    `;
  }

  if (categoryInput && customField) {
    categoryInput.value = '';
    categoryInput.type = 'hidden';
    customField.hidden = true;
  }
}

function renderPresetOptions(options, selectedValue = '') {
  return options
    .map(
      (option) =>
        `<option value="${escapeHtml(option)}" ${selectedValue === option ? 'selected' : ''}>${escapeHtml(option)}</option>`,
    )
    .join('');
}

function closeTransactionModal(app, state) {
  state.editingTransaction = null;
  const modalRoot = app.querySelector('[data-modal-root]');
  if (modalRoot) modalRoot.innerHTML = '';
}

async function saveTransaction(app, container, state, form) {
  const alert = form.querySelector('[data-form-alert]');
  const button = form.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(form));
  const validation = validateTransactionForm(data);

  if (!validation.valid) {
    showFormError(alert, validation.message);
    return;
  }

  button.disabled = true;
  button.textContent = 'Salvando...';

  const payload = {
    ...data,
    amount: Number(data.amount),
  };

  const result = state.editingTransaction
    ? await transactionService.update(state.editingTransaction.id, payload)
    : await transactionService.create(payload);

  button.disabled = false;
  button.textContent = button.dataset.defaultLabel;

  if (!result.success) {
    showFormError(alert, result.message);
    return;
  }

  closeTransactionModal(app, state);
  await loadTransactions(container, state);
}

async function deleteTransaction(container, state, id) {
  const result = await transactionService.delete(id);

  if (!result.success) {
    container.insertAdjacentHTML('afterbegin', `<div class="alert alert-error">${escapeHtml(result.message)}</div>`);
    return;
  }

  await loadTransactions(container, state);
}

function showFormError(alert, message) {
  if (!alert) return;
  alert.textContent = message;
  alert.hidden = false;
}

function mergeCategories(existingCategories, nextCategories) {
  return [...new Set([...existingCategories, ...nextCategories])].sort((a, b) => a.localeCompare(b));
}

function formatDateInput(date) {
  if (!date) return new Date().toISOString().slice(0, 10);
  return new Date(date).toISOString().slice(0, 10);
}
