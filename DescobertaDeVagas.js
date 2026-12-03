(function () {
      const mobileToggle = document.getElementById('mobile-nav-toggle');
      const sidebarNav = document.getElementById('sidebar-nav');
      if (mobileToggle && sidebarNav) {
        mobileToggle.addEventListener('click', () => {
          sidebarNav.classList.toggle('hidden');
          sidebarNav.classList.toggle('flex');
        });
      }

      const areaSelect = document.getElementById('filter-area');
      const modalitySelect = document.getElementById('filter-modality');
      const shiftSelect = document.getElementById('filter-shift');
      const hoursSelect = document.getElementById('filter-hours');
      const hideConflictSwitch = document.getElementById('hide-conflicts-switch');
      const cards = document.querySelectorAll('[data-job-card]');
      const visibleCount = document.getElementById('visible-count');

      function applyFilters() {
        const area = areaSelect.value;
        const modality = modalitySelect.value;
        const shift = shiftSelect.value;
        const maxHours = parseInt(hoursSelect.value, 10);
        const hideConflict = hideConflictSwitch.getAttribute('aria-checked') === 'true';

        let shown = 0;
        cards.forEach((card) => {
          const cArea = card.getAttribute('data-area');
          const cModality = card.getAttribute('data-modality');
          const cShift = card.getAttribute('data-shift');
          const cHours = parseInt(card.getAttribute('data-hours'), 10);
          const cConflict = card.getAttribute('data-conflict') === 'true';

          const matchArea = area === 'todas' || cArea === area;
          const matchModality = modality === 'todas' || cModality === modality;
          const matchShift = shift === 'todos' || cShift === shift;
          const matchHours = cHours <= maxHours;
          const matchConflict = !hideConflict || !cConflict;

          if (matchArea && matchModality && matchShift && matchHours && matchConflict) {
            card.classList.remove('hidden');
            shown += 1;
          } else {
            card.classList.add('hidden');
          }
        });
        if (visibleCount) {
          visibleCount.textContent = shown === 1 ? '1 vaga exibida' : `${shown} vagas exibidas`;
        }
      }

      [areaSelect, modalitySelect, shiftSelect, hoursSelect].forEach((el) => {
        if (el) el.addEventListener('change', applyFilters);
      });

      if (hideConflictSwitch) {
        hideConflictSwitch.addEventListener('click', () => {
          const isChecked = hideConflictSwitch.getAttribute('aria-checked') === 'true';
          const next = !isChecked;
          hideConflictSwitch.setAttribute('aria-checked', String(next));
          const thumb = hideConflictSwitch.querySelector('span');
          if (next) {
            hideConflictSwitch.classList.remove('bg-surface-container');
            hideConflictSwitch.classList.add('bg-primary');
            if (thumb) {
              thumb.classList.remove('translate-x-0');
              thumb.classList.add('translate-x-5');
            }
          } else {
            hideConflictSwitch.classList.remove('bg-primary');
            hideConflictSwitch.classList.add('bg-surface-container');
            if (thumb) {
              thumb.classList.remove('translate-x-5');
              thumb.classList.add('translate-x-0');
            }
          }
          applyFilters();
        });
      }

      document.querySelectorAll('[data-apply-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.disabled = true;
          btn.className = 'inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-success-container text-on-success-container border border-success cursor-default shrink-0';
          btn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span><span class="font-label text-label-lg">Candidatura Enviada</span>';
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
