(function () {
      const mobileToggle = document.getElementById('mobile-nav-toggle');
      const sidebarNav = document.getElementById('sidebar-nav');
      if (mobileToggle && sidebarNav) {
        mobileToggle.addEventListener('click', () => {
          sidebarNav.classList.toggle('hidden');
          sidebarNav.classList.toggle('flex');
        });
      }

      const flexSwitch = document.getElementById('flex-priority-switch');
      if (flexSwitch) {
        flexSwitch.addEventListener('click', () => {
          const isChecked = flexSwitch.getAttribute('aria-checked') === 'true';
          const next = !isChecked;
          flexSwitch.setAttribute('aria-checked', String(next));
          const thumb = flexSwitch.querySelector('span');
          if (next) {
            flexSwitch.classList.remove('bg-surface-container');
            flexSwitch.classList.add('bg-primary');
            if (thumb) {
              thumb.classList.remove('translate-x-0');
              thumb.classList.add('translate-x-5');
            }
          } else {
            flexSwitch.classList.remove('bg-primary');
            flexSwitch.classList.add('bg-surface-container');
            if (thumb) {
              thumb.classList.remove('translate-x-5');
              thumb.classList.add('translate-x-0');
            }
          }
        });
      }

      const freeHoursEl = document.getElementById('free-hours');
      const slotButtons = document.querySelectorAll('[data-slot-toggle]');
      slotButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const state = btn.getAttribute('data-slot-toggle');
          const title = btn.querySelector('span:first-child');
          const sub = btn.querySelector('span:last-child');
          if (state === 'free') {
            btn.setAttribute('data-slot-toggle', 'unavailable');
            btn.className = 'w-full h-full min-h-[84px] p-md rounded bg-surface-container-low text-on-surface-variant border border-outline-variant hover:shadow-sm transition-shadow duration-state-change text-left flex flex-col justify-between gap-xs';
            if (title) title.textContent = 'Indisponível / Estudo';
            if (sub) sub.textContent = 'Bloqueado pelo aluno';
          } else {
            btn.setAttribute('data-slot-toggle', 'free');
            btn.className = 'w-full h-full min-h-[84px] p-md rounded bg-success-container text-on-success-container border border-success hover:shadow-sm transition-shadow duration-state-change text-left flex flex-col justify-between gap-xs';
            if (title) title.textContent = 'Janela Livre para Estágio';
            if (sub) sub.textContent = '4h disponíveis';
          }
          const freeCount = document.querySelectorAll('[data-slot-toggle="free"]').length;
          if (freeHoursEl) freeHoursEl.textContent = `${freeCount * 4}h/sem`;
        });
      });

      const roleBtns = document.querySelectorAll('[data-role-btn]');
      const roleBanner = document.getElementById('role-banner');
      const roleBannerText = document.getElementById('role-banner-text');
      const roleReset = document.getElementById('role-banner-reset');

      function setRole(role) {
        roleBtns.forEach((b) => {
          const active = b.getAttribute('data-role-btn') === role;
          b.setAttribute('aria-pressed', String(active));
          b.className = active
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

      roleBtns.forEach((b) => b.addEventListener('click', () => {
        const role = b.getAttribute('data-role-btn');
        if (role === 'empresa') {
          window.location.href = 'EmpresaRecrutador.html';
        } else if (role === 'coordenador') {
          window.location.href = 'CoordenadorEstagio.html';
        } else {
          setRole(role);
        }
      }));
      if (roleReset) roleReset.addEventListener('click', () => setRole('estudante'));
    })();
