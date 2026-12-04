(function () {
      const PROFILE_STORAGE_KEY = 'estagiomatch.studentProfile';
      const mobileToggle = document.getElementById('mobile-nav-toggle');
      const sidebarNav = document.getElementById('sidebar-nav');
      if (mobileToggle && sidebarNav) {
        mobileToggle.addEventListener('click', () => {
          sidebarNav.classList.toggle('hidden');
          sidebarNav.classList.toggle('flex');
        });
      }

      const flexSwitch = document.getElementById('flex-priority-switch');
      const profileButton = document.getElementById('discover-compatible-jobs');

      function setRemotePreference(isEnabled) {
        if (!flexSwitch) return;

        flexSwitch.setAttribute('aria-checked', String(isEnabled));
        const thumb = flexSwitch.querySelector('span');

        if (isEnabled) {
          flexSwitch.classList.remove('bg-surface-container');
          flexSwitch.classList.add('bg-primary');
          thumb?.classList.remove('translate-x-0');
          thumb?.classList.add('translate-x-5');
        } else {
          flexSwitch.classList.remove('bg-primary');
          flexSwitch.classList.add('bg-surface-container');
          thumb?.classList.remove('translate-x-5');
          thumb?.classList.add('translate-x-0');
        }
      }

      try {
        const savedProfile = JSON.parse(
          localStorage.getItem(PROFILE_STORAGE_KEY) || 'null',
        );
        if (savedProfile && typeof savedProfile.prioritizeRemote === 'boolean') {
          setRemotePreference(savedProfile.prioritizeRemote);
        }
      } catch (error) {
        console.warn('[EstágioMatch] Não foi possível ler o perfil salvo.', error);
      }

      if (flexSwitch) {
        flexSwitch.addEventListener('click', () => {
          const isChecked = flexSwitch.getAttribute('aria-checked') === 'true';
          setRemotePreference(!isChecked);
        });
      }

      function courseArea(course) {
        const normalized = String(course || '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();

        if (normalized.includes('sistemas para internet')
          || normalized.includes('tecnologia')
          || normalized.includes('computacao')
          || normalized.includes('informatica')) {
          return 'tecnologia';
        }

        if (normalized.includes('administr')) return 'administracao';
        if (normalized.includes('marketing') || normalized.includes('publicidade')) return 'marketing';
        if (normalized.includes('direito')) return 'direito';
        if (normalized.includes('engenharia')) return 'engenharia';
        if (normalized.includes('saude') || normalized.includes('enfermagem')) return 'saude';
        if (normalized.includes('educacao') || normalized.includes('pedagogia')) return 'educacao';
        return 'nao_informado';
      }

      if (profileButton) {
        profileButton.addEventListener('click', (event) => {
          event.preventDefault();

          const course = document.getElementById('student-course')?.textContent.trim() || '';
          const semester = document.getElementById('student-semester')?.textContent.trim() || '';
          const shift = document.getElementById('student-shift')?.textContent.trim() || '';
          const freeHours = document.getElementById('free-hours')?.textContent.trim() || '';
          const profile = {
            name: document.getElementById('student-header-title')?.textContent.trim() || 'Estudante',
            course,
            area: courseArea(course),
            semester,
            shift,
            freeHours,
            prioritizeRemote: flexSwitch?.getAttribute('aria-checked') === 'true',
            updatedAt: new Date().toISOString(),
          };

          try {
            localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
          } catch (error) {
            console.error('[EstágioMatch] Não foi possível salvar o perfil.', error);
            window.alert('Não foi possível salvar o perfil neste navegador. Verifique as configurações de armazenamento.');
            return;
          }

          const destination = new URL(profileButton.href, window.location.href);
          const currentQuery = new URLSearchParams(window.location.search);
          if (currentQuery.has('api')) {
            destination.searchParams.set('api', currentQuery.get('api'));
          }
          window.location.href = destination.href;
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
