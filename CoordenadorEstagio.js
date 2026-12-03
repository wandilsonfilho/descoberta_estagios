(function () {
      const mobileToggle = document.getElementById('mobile-nav-toggle');
      const sidebarNav = document.getElementById('sidebar-nav');
      if (mobileToggle && sidebarNav) {
        mobileToggle.addEventListener('click', () => {
          sidebarNav.classList.toggle('hidden');
          sidebarNav.classList.toggle('flex');
        });
      }

      const approveBtn = document.getElementById('btn-approve-tce');
      const returnBtn = document.getElementById('btn-return-adjustment');
      const feedback = document.getElementById('audit-feedback');
      const feedbackText = document.getElementById('audit-feedback-text');

      if (approveBtn && returnBtn && feedback && feedbackText) {
        approveBtn.addEventListener('click', () => {
          feedback.className = 'p-md rounded bg-success-container text-on-success-container border border-success flex items-center gap-md';
          feedbackText.textContent = 'Termo de Compromisso (TCE-2026-0418) homologado pela IES e liberado para assinatura digital das partes.';
          approveBtn.disabled = true;
          returnBtn.disabled = true;
          approveBtn.classList.add('opacity-60', 'cursor-default');
          returnBtn.classList.add('opacity-60', 'cursor-default');
        });

        returnBtn.addEventListener('click', () => {
          feedback.className = 'p-md rounded bg-warning-container text-on-warning-container border border-warning flex items-center gap-md';
          feedbackText.textContent = 'Processo devolvido à empresa e ao estudante para ajuste de horário na grade proposta.';
        });
      }
    })();
