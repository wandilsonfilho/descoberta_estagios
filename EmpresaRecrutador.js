(function () {
      const mobileToggle = document.getElementById('mobile-nav-toggle');
      const sidebarNav = document.getElementById('sidebar-nav');
      if (mobileToggle && sidebarNav) {
        mobileToggle.addEventListener('click', () => {
          sidebarNav.classList.toggle('hidden');
          sidebarNav.classList.toggle('flex');
        });
      }

      const hoursInput = document.getElementById('job-hours');
      const hoursBar = document.getElementById('hours-bar');
      const hoursFeedback = document.getElementById('hours-feedback');
      const publishBtn = document.getElementById('publish-submit-btn');

      if (hoursInput && hoursBar && hoursFeedback && publishBtn) {
        hoursInput.addEventListener('input', () => {
          const val = parseInt(hoursInput.value || '0', 10);
          const pct = Math.min(100, Math.max(0, Math.round((val / 30) * 100)));
          hoursBar.style.width = `${pct}%`;

          if (val > 30) {
            hoursBar.className = 'h-full bg-error rounded-full transition-colors duration-state-change';
            hoursFeedback.className = 'flex items-center gap-xs text-on-error-container';
            hoursFeedback.innerHTML = '<span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">error</span><span class="font-label text-label-sm tabular-nums">' + val + 'h/sem — Excede o teto legal de 30h semanais</span>';
            publishBtn.disabled = true;
            publishBtn.classList.add('opacity-50', 'cursor-not-allowed');
          } else {
            hoursBar.className = 'h-full bg-success rounded-full transition-colors duration-state-change';
            hoursFeedback.className = 'flex items-center gap-xs text-on-success-container';
            hoursFeedback.innerHTML = '<span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">check_circle</span><span class="font-label text-label-sm tabular-nums">' + val + 'h/sem — Compatível com o teto legal (máx. 30h)</span>';
            publishBtn.disabled = false;
            publishBtn.classList.remove('opacity-50', 'cursor-not-allowed');
          }
        });
      }

      const publishForm = document.getElementById('publish-job-form');
      const publishToast = document.getElementById('publish-toast');
      if (publishForm && publishToast) {
        publishForm.addEventListener('submit', (e) => {
          e.preventDefault();
          publishToast.classList.remove('hidden');
        });
      }

      document.querySelectorAll('[data-select-candidate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.disabled = true;
          btn.className = 'inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-success-container text-on-success-container border border-success cursor-default whitespace-nowrap';
          btn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span><span class="font-label text-label-md">Selecionado • TCE Enviado</span>';
        });
      });

      document.querySelectorAll('[data-suggest-shift]').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.disabled = true;
          btn.className = 'inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container border border-primary cursor-default whitespace-nowrap';
          btn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">send</span><span class="font-label text-label-md">Proposta Tarde Enviada</span>';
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
        if (role === 'empresa') {
          roleBanner.classList.add('hidden');
        } else {
          roleBannerText.textContent = 'Visão Coordenador IES — A tela de auditoria de grade horária e homologação de TCE pela IES pode ser gerada na próxima etapa.';
          roleBanner.classList.remove('hidden');
        }
      }

      roleBtns.forEach((b) => b.addEventListener('click', () => {
        const role = b.getAttribute('data-role-btn');
        if (role === 'coordenador') {
          window.location.href = 'CoordenadorEstagio.html';
        } else {
          setRole(role);
        }
      }));
      if (roleReset) roleReset.addEventListener('click', () => setRole('empresa'));
    })();
