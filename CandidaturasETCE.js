(function () {
      const mobileToggle = document.getElementById('mobile-nav-toggle');
      const sidebarNav = document.getElementById('sidebar-nav');
      if (mobileToggle && sidebarNav) {
        mobileToggle.addEventListener('click', () => {
          sidebarNav.classList.toggle('hidden');
          sidebarNav.classList.toggle('flex');
        });
      }

      const signBtn = document.getElementById('sign-tce-btn');
      const sigStatus = document.getElementById('signature-status');
      if (signBtn && sigStatus) {
        signBtn.addEventListener('click', () => {
          signBtn.disabled = true;
          signBtn.className = 'w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-success-container text-on-success-container border border-success cursor-default shrink-0';
          signBtn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">verified</span><span class="font-label text-label-lg">TCE Assinado Digitalmente</span>';
          sigStatus.textContent = 'Assinado eletronicamente em 03/12/2026 • Hash SHA-256 validado';
          sigStatus.className = 'font-body text-body-md text-on-success-container';
        });
      }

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
