(function () {
  'use strict';

  const DEFAULT_API_URL = 'https://estagios-api.onrender.com';
  const PAGE_SIZE = 20;
  const REQUEST_TIMEOUT_MS = 60000;
  const PROFILE_STORAGE_KEY = 'estagiomatch.studentProfile';

  const query = new URLSearchParams(window.location.search);
  const configuredApi = query.get('api')
    || window.ESTAGIOS_API_URL
    || document.querySelector('meta[name="estagios-api-url"]')?.content
    || DEFAULT_API_URL;

  const API_BASE_URL = String(configuredApi).replace(/\/+$/, '');

  const AREA_LABELS = {
    tecnologia: 'Tecnologia',
    administracao: 'Administração',
    marketing: 'Marketing',
    direito: 'Direito',
    engenharia: 'Engenharia',
    saude: 'Saúde',
    educacao: 'Educação',
    nao_informado: 'Não informado',
  };

  const MODALITY_META = {
    presencial: {
      label: 'Presencial',
      icon: 'apartment',
      classes: 'bg-success-container text-on-success-container',
    },
    remoto: {
      label: 'Remoto',
      icon: 'wifi',
      classes: 'bg-primary-container text-on-primary-container',
    },
    hibrido: {
      label: 'Híbrido',
      icon: 'devices',
      classes: 'bg-accent-container text-on-accent-container',
    },
    nao_informado: {
      label: 'Não informado',
      icon: 'help',
      classes: 'bg-secondary-container text-on-secondary-container',
    },
  };

  const SOURCE_LABELS = {
    ciee: 'CIEE',
    bne: 'BNE',
    adzuna: 'Adzuna',
    greenhouse: 'Greenhouse',
  };

  const DATE_FORMATTER = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const els = {
    mobileToggle: document.getElementById('mobile-nav-toggle'),
    sidebarNav: document.getElementById('sidebar-nav'),
    areaSelect: document.getElementById('filter-area'),
    modalitySelect: document.getElementById('filter-modality'),
    searchInput: document.getElementById('filter-search'),
    clearButton: document.getElementById('filter-clear'),
    refreshButton: document.getElementById('filter-refresh'),
    grid: document.getElementById('jobs-grid'),
    state: document.getElementById('jobs-state'),
    more: document.getElementById('jobs-more'),
    visibleCount: document.getElementById('visible-count'),
    navJobsCount: document.getElementById('nav-jobs-count'),
    profileBanner: document.getElementById('profile-banner'),
    profileBannerText: document.getElementById('profile-banner-text'),
    allJobsLink: document.getElementById('all-jobs-link'),
    heading: document.getElementById('jobs-heading'),
    description: document.getElementById('jobs-description'),
  };

  let savedProfile = null;
  try {
    savedProfile = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || 'null');
  } catch (error) {
    console.warn('[EstágioMatch] Não foi possível ler o perfil salvo.', error);
  }

  const profileMode = query.get('perfil') === '1' && Boolean(savedProfile);

  const state = {
    page: 1,
    pages: 0,
    total: 0,
    items: [],
    loading: false,
    requestId: 0,
  };

  let searchTimer = null;

  function allJobsUrl() {
    const url = new URL('DescobertaDeVagas.html', window.location.href);
    if (query.has('api')) url.searchParams.set('api', query.get('api'));
    return url.href;
  }

  if (profileMode) {
    if (els.areaSelect && savedProfile.area) {
      els.areaSelect.value = savedProfile.area;
    }

    if (els.modalitySelect && savedProfile.prioritizeRemote) {
      els.modalitySelect.value = 'remoto';
    }

    const student = savedProfile.name || 'seu perfil';
    const course = savedProfile.course || 'curso não informado';
    const remoteText = savedProfile.prioritizeRemote
      ? 'com preferência por vagas remotas'
      : 'sem filtro fixo de modalidade';

    if (els.profileBanner && els.profileBannerText) {
      els.profileBannerText.textContent = `Resultados filtrados pelo perfil de ${student}: ${course} (${areaLabel(savedProfile.area || 'nao_informado')}) ${remoteText}.`;
      els.profileBanner.classList.remove('hidden');
    }

    if (els.heading) els.heading.textContent = 'Vagas compatíveis com seu perfil';
    if (els.description) {
      els.description.textContent = 'Área do curso e preferência de modalidade aplicadas automaticamente. Você pode ajustar os filtros abaixo.';
    }
  }

  if (els.allJobsLink) {
    els.allJobsLink.href = allJobsUrl();
  }

  if (els.mobileToggle && els.sidebarNav) {
    els.mobileToggle.addEventListener('click', () => {
      els.sidebarNav.classList.toggle('hidden');
      els.sidebarNav.classList.toggle('flex');
    });
  }

  function escapeHtml(value) {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return String(value ?? '').replace(
      /[&<>"']/g,
      (char) => entities[char],
    );
  }

  function safeUrl(value) {
    if (!value) return '';

    try {
      const url = new URL(value, window.location.href);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }

  function formatDate(value) {
    if (!value) return '';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';

    return DATE_FORMATTER.format(date);
  }

  function truncate(value, maxLength) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    if (text.length <= maxLength) return text;

    return `${text.slice(0, maxLength).replace(/\s+\S*$/, '')}…`;
  }

  function areaLabel(value) {
    const key = String(value || 'nao_informado');
    if (AREA_LABELS[key]) return AREA_LABELS[key];

    return key
      .replace(/_/g, ' ')
      .replace(/^\w/, (char) => char.toUpperCase());
  }

  function modalityMeta(value) {
    return MODALITY_META[value] || MODALITY_META.nao_informado;
  }

  function sourceLabel(value) {
    const key = String(value || 'fonte').toLowerCase();
    return SOURCE_LABELS[key] || key.toUpperCase();
  }

  function jobLocation(job) {
    if (job.city && job.state) return `${job.city} / ${job.state}`;
    if (job.city) return job.city;
    if (job.state) return job.state;
    return job.location || 'Local não informado';
  }

  function jobCard(job) {
    const modality = modalityMeta(job.modality);
    const url = safeUrl(job.url);

    const title = escapeHtml(job.title || 'Vaga de estágio');
    const company = escapeHtml(job.company || 'Empresa não informada');
    const location = escapeHtml(jobLocation(job));
    const area = escapeHtml(areaLabel(job.area));
    const description = escapeHtml(
      truncate(job.description || 'Sem descrição cadastrada.', 260),
    );
    const source = escapeHtml(sourceLabel(job.source));

    const salary = job.salary
      ? `
        <span class="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-md">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">payments</span>
          <span class="font-mono text-mono-sm tabular-nums">${escapeHtml(job.salary)}</span>
        </span>
      `
      : '';

    const published = job.published_at
      ? `
        <span class="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-low text-on-surface-variant font-label text-label-md">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">event</span>
          <span>Publicada em ${escapeHtml(formatDate(job.published_at))}</span>
        </span>
      `
      : '';

    const action = url
      ? `
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-primary text-on-primary shadow-sm hover:bg-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change shrink-0">
          <span class="font-label text-label-lg">Ver vaga</span>
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">open_in_new</span>
        </a>
      `
      : `
        <span class="font-label text-label-md text-on-surface-variant">Link indisponível</span>
      `;

    return `
      <article data-job-card class="bg-surface-container-lowest border border-outline-variant rounded-lg p-xl shadow-sm flex flex-col justify-between gap-lg hover:shadow-md transition-shadow duration-surface-enter h-full">
        <div class="flex flex-col gap-md">
          <header class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-sm">
            <div class="flex flex-col gap-xs min-w-0">
              <h2 class="font-title text-title-lg text-on-surface text-balance">${title}</h2>
              <p class="font-body text-body-md text-on-surface-variant text-balance">${company}</p>
            </div>
            <span class="inline-flex items-center gap-xs px-md py-xs rounded-full ${modality.classes} shrink-0 self-start">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">${modality.icon}</span>
              <span class="font-label text-label-sm">${modality.label}</span>
            </span>
          </header>

          <div class="flex flex-wrap gap-sm">
            <span class="px-md py-xs rounded-full bg-surface-container-low text-on-surface-variant font-label text-label-md">${area}</span>
            <span class="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-low text-on-surface-variant font-label text-label-md">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>
              <span>${location}</span>
            </span>
            ${salary}
            ${published}
          </div>

          <p class="font-body text-body-md text-on-surface-variant line-clamp-3">${description}</p>
        </div>

        <footer class="pt-md border-t border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
          <span class="inline-flex items-center gap-xs text-on-surface-variant font-label text-label-md">
            <span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">database</span>
            <span>Fonte: ${source}</span>
          </span>
          ${action}
        </footer>
      </article>
    `;
  }

  function showState({ icon = 'info', title, detail = '', retry = false, spin = false }) {
    if (!els.state) return;

    els.state.classList.remove('hidden');
    els.state.innerHTML = `
      <span class="material-symbols-outlined text-headline-lg text-primary ${spin ? 'animate-spin' : ''}" aria-hidden="true">${escapeHtml(icon)}</span>
      <p class="font-body text-body-lg text-on-surface">${escapeHtml(title)}</p>
      ${detail ? `<p class="font-label text-label-md text-on-surface-variant max-w-xl">${escapeHtml(detail)}</p>` : ''}
      ${retry ? `
        <button id="jobs-retry" type="button" class="mt-sm inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-primary text-on-primary shadow-sm hover:bg-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">refresh</span>
          <span class="font-label text-label-lg">Tentar novamente</span>
        </button>
      ` : ''}
    `;

    if (retry) {
      document.getElementById('jobs-retry')?.addEventListener('click', () => {
        loadJobs({ page: 1 });
      });
    }
  }

  function hideState() {
    els.state?.classList.add('hidden');
  }

  function updateCount() {
    if (els.visibleCount) {
      const shown = state.items.length;

      if (shown < state.total) {
        els.visibleCount.textContent = `${shown} de ${state.total} vagas`;
      } else if (state.total === 1) {
        els.visibleCount.textContent = '1 vaga encontrada';
      } else {
        els.visibleCount.textContent = `${state.total} vagas encontradas`;
      }
    }

    if (els.navJobsCount) {
      els.navJobsCount.textContent = String(state.total);
    }
  }

  function renderMore() {
    if (!els.more) return;

    if (state.page < state.pages) {
      els.more.innerHTML = `
        <button id="jobs-load-more" type="button" class="inline-flex items-center justify-center gap-sm px-lg py-md rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">expand_more</span>
          <span class="font-label text-label-lg">Carregar mais vagas</span>
        </button>
      `;

      document.getElementById('jobs-load-more')?.addEventListener('click', () => {
        loadJobs({ page: state.page + 1, append: true });
      });
    } else {
      els.more.innerHTML = '';
    }
  }

  function renderJobs() {
    if (!els.grid) return;

    els.grid.innerHTML = state.items.map(jobCard).join('');

    if (state.items.length) {
      hideState();
    } else {
      showState({
        icon: 'search_off',
        title: 'Nenhuma vaga encontrada',
        detail: 'Ajuste os filtros ou atualize a coleta no painel da API.',
      });
    }

    renderMore();
    updateCount();
  }

  function buildParams(page) {
    const params = new URLSearchParams({
      page: String(page),
      page_size: String(PAGE_SIZE),
    });

    const search = els.searchInput?.value.trim();
    if (search) params.set('busca', search);

    const area = els.areaSelect?.value;
    if (area && area !== 'todas') params.set('area', area);

    const modality = els.modalitySelect?.value;
    if (modality && modality !== 'todas') {
      params.set('modalidade', modality);
    }

    return params;
  }

  async function loadJobs({ page = 1, append = false } = {}) {
    const requestId = ++state.requestId;
    const controller = new AbortController();
    let timedOut = false;

    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    state.loading = true;

    if (!append) {
      state.items = [];
      state.total = 0;
      state.pages = 0;
      state.page = 1;

      if (els.grid) els.grid.innerHTML = '';
      if (els.more) els.more.innerHTML = '';
      if (els.visibleCount) {
        els.visibleCount.textContent = 'Carregando vagas...';
      }
      if (els.navJobsCount) els.navJobsCount.textContent = '—';

      showState({
        icon: 'progress_activity',
        title: 'Carregando vagas do banco de dados...',
        detail: 'A API pode levar alguns segundos para acordar.',
        spin: true,
      });
    } else {
      const button = document.getElementById('jobs-load-more');
      if (button) {
        button.disabled = true;
        button.textContent = 'Carregando...';
      }
    }

    try {
      const params = buildParams(page);
      const response = await fetch(
        `${API_BASE_URL}/vagas?${params.toString()}`,
        {
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        },
      );

      if (!response.ok) {
        throw new Error(`A API respondeu ${response.status}.`);
      }

      const data = await response.json();

      if (requestId !== state.requestId) return;

      const items = Array.isArray(data.items) ? data.items : [];

      state.items = append ? [...state.items, ...items] : items;
      state.total = Number(data.total) || 0;
      state.pages = Number(data.pages) || 0;
      state.page = Number(data.page) || page;

      renderJobs();
    } catch (error) {
      if (requestId !== state.requestId) return;

      console.error('[EstágioMatch] Erro ao carregar /vagas:', error);

      const detail = timedOut
        ? 'A API demorou para responder. Tente novamente em alguns segundos.'
        : 'Não foi possível carregar as vagas. Verifique a conexão e tente novamente.';

      if (append) {
        if (els.more) {
          els.more.innerHTML = `
            <button id="jobs-load-more" type="button" class="inline-flex items-center justify-center gap-sm px-lg py-md rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">refresh</span>
              <span class="font-label text-label-lg">Tentar novamente</span>
            </button>
          `;

          document.getElementById('jobs-load-more')?.addEventListener('click', () => {
            loadJobs({ page: state.page + 1, append: true });
          });
        }
      } else {
        if (els.grid) els.grid.innerHTML = '';
        if (els.visibleCount) {
          els.visibleCount.textContent = 'Falha ao carregar';
        }

        showState({
          icon: 'cloud_off',
          title: 'Falha ao carregar as vagas',
          detail,
          retry: true,
        });
      }
    } finally {
      clearTimeout(timeoutId);

      if (requestId === state.requestId) {
        state.loading = false;
      }
    }
  }

  if (els.searchInput) {
    els.searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => loadJobs({ page: 1 }), 350);
    });

    els.searchInput.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;

      event.preventDefault();
      clearTimeout(searchTimer);
      loadJobs({ page: 1 });
    });
  }

  els.areaSelect?.addEventListener('change', () => loadJobs({ page: 1 }));
  els.modalitySelect?.addEventListener('change', () => loadJobs({ page: 1 }));

  els.clearButton?.addEventListener('click', () => {
    if (profileMode) {
      window.location.href = allJobsUrl();
      return;
    }

    if (els.searchInput) els.searchInput.value = '';
    if (els.areaSelect) els.areaSelect.value = 'todas';
    if (els.modalitySelect) els.modalitySelect.value = 'todas';
    loadJobs({ page: 1 });
  });

  els.refreshButton?.addEventListener('click', () => {
    loadJobs({ page: 1 });
  });

  const roleBtns = document.querySelectorAll('[data-role-btn]');
  const roleBanner = document.getElementById('role-banner');
  const roleBannerText = document.getElementById('role-banner-text');
  const roleReset = document.getElementById('role-banner-reset');

  function setRole(role) {
    roleBtns.forEach((button) => {
      const active = button.getAttribute('data-role-btn') === role;

      button.setAttribute('aria-pressed', String(active));
      button.className = active
        ? 'px-md py-xs rounded-sm bg-navy text-on-navy font-label text-label-md transition-colors duration-state-change'
        : 'px-md py-xs rounded-sm text-on-surface-variant hover:text-on-surface font-label text-label-md transition-colors duration-state-change';
    });

    if (!roleBanner || !roleBannerText) return;

    if (role === 'estudante') {
      roleBanner.classList.add('hidden');
    } else if (role === 'empresa') {
      roleBannerText.textContent = 'Visão Empresa (Recrutador) — Nesta primeira etapa estamos demonstrando o fluxo completo do Estudante. O painel de publicação de vagas e seleção pode ser gerado na próxima etapa.';
      roleBanner.classList.remove('hidden');
    } else {
      roleBannerText.textContent = 'Visão Coordenador IES — Nesta primeira etapa estamos demonstrando o fluxo completo do Estudante. O painel de auditoria de carga horária e homologação de TCE pode ser gerado na próxima etapa.';
      roleBanner.classList.remove('hidden');
    }
  }

  roleBtns.forEach((button) => {
    button.addEventListener('click', () => {
      const role = button.getAttribute('data-role-btn');

      if (role === 'empresa') {
        window.location.href = 'EmpresaRecrutador.html';
      } else if (role === 'coordenador') {
        window.location.href = 'CoordenadorEstagio.html';
      } else {
        setRole(role);
      }
    });
  });

  roleReset?.addEventListener('click', () => setRole('estudante'));

  console.info(
    `[EstágioMatch] Carregando vagas de ${API_BASE_URL}/vagas${profileMode ? ' (perfil ativo)' : ''}`,
  );
  loadJobs({ page: 1 });
})();
