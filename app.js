/* Main controller, event routing, forms, modals, and toasts for SAATHI */
(function () {
  var store = window.SAATHI_STORE;
  var icons = window.SAATHI_ICONS;
  var workerViews = window.SAATHI_WORKER_VIEWS;
  var hrViews = window.SAATHI_HR_VIEWS;
  var escapeHtml = workerViews.escapeHtml;

  var appRoot = document.getElementById('app-root');
  var modalRoot = document.getElementById('modal-root');
  var toastRoot = document.getElementById('toast-root');
  var switchWorkerBtn = document.getElementById('switch-worker');
  var switchHrBtn = document.getElementById('switch-hr');
  var resetDemoBtn = document.getElementById('reset-demo-btn');

  function defaultUiState() {
    return {
      checkinForm: {
        response: '',
        category: '',
        description: '',
        errors: {}
      },
      checkinSuccess: null,
      raiseForm: {
        category: '',
        description: '',
        preferredContact: 'Phone Call',
        errors: {}
      },
      raiseSuccess: null,
      hrEditForm: {
        issueId: null,
        assignedTeam: 'Unassigned',
        status: 'Submitted',
        note: '',
        error: ''
      }
    };
  }

  var uiState = defaultUiState();

  function scrollToTop() {
    window.scrollTo(0, 0);
    var wc = appRoot.querySelector('.worker-content');
    if (wc) wc.scrollTop = 0;
  }

  function showToast(message) {
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = icons.check(18) + '<span>' + escapeHtml(message) + '</span>';
    toastRoot.appendChild(el);
    window.setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3400);
  }

  function openBuddyModal() {
    var worker = store.getCurrentWorker();
    var buddy = worker.buddy;
    modalRoot.innerHTML =
      '<div class="modal-card">' +
        '<div class="modal-header">' +
          '<h2 id="modal-title">Contact Your Buddy</h2>' +
          '<button type="button" class="icon-close-btn" data-action="close-modal" aria-label="Close">' + icons.close(18) + '</button>' +
        '</div>' +
        '<div class="buddy-row">' +
          '<div class="avatar">' + escapeHtml(buddy.initials) + '</div>' +
          '<div>' +
            '<div class="buddy-info__name">' + escapeHtml(buddy.name) + '</div>' +
            '<div class="buddy-info__role">' + escapeHtml(buddy.role) + '</div>' +
            '<div style="font-size:13px;color:var(--teal-700);font-weight:700;margin-top:2px;">' + escapeHtml(buddy.phone) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="action-stack">' +
          '<button type="button" class="btn btn--primary btn--full" data-action="simulate-buddy-contact" data-method="Call">' +
            icons.phone(18) + ' Call ' + escapeHtml(buddy.name) +
          '</button>' +
          '<button type="button" class="btn btn--mint btn--full" data-action="simulate-buddy-contact" data-method="WhatsApp">' +
            icons.message(18) + ' Send WhatsApp Message' +
          '</button>' +
          '<button type="button" class="btn btn--outline btn--full" data-action="simulate-buddy-contact" data-method="Callback">' +
            icons.clock(18) + ' Request Callback Today' +
          '</button>' +
        '</div>' +
      '</div>';
    modalRoot.classList.remove('hidden');
  }

  function closeModal() {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  }

  function syncHrEditForm() {
    var state = store.getState();
    if (state.role === 'hr' && state.hrTab === 'issue-detail' && state.selectedIssueId) {
      var issue = store.getIssueById(state.selectedIssueId);
      if (issue && uiState.hrEditForm.issueId !== issue.id) {
        uiState.hrEditForm = {
          issueId: issue.id,
          assignedTeam: issue.assignedTeam,
          status: issue.status,
          note: '',
          error: ''
        };
      }
    } else if (state.hrTab !== 'issue-detail') {
      uiState.hrEditForm.issueId = null;
    }
  }

  function renderApp() {
    var state = store.getState();
    syncHrEditForm();

    switchWorkerBtn.classList.toggle('is-active', state.role === 'worker');
    switchHrBtn.classList.toggle('is-active', state.role === 'hr');

    // Preserve active search input focus/caret if user is typing in HR search
    var activeId = document.activeElement && document.activeElement.id;
    var caretPos = activeId === 'hr-search-input' ? document.activeElement.selectionStart : null;

    if (state.role === 'worker') {
      appRoot.innerHTML = workerViews.render(store, uiState);
    } else {
      appRoot.innerHTML = hrViews.render(store, uiState);
    }

    if (activeId === 'hr-search-input') {
      var searchEl = document.getElementById('hr-search-input');
      if (searchEl) {
        searchEl.focus();
        if (caretPos !== null) {
          searchEl.setSelectionRange(caretPos, caretPos);
        }
      }
    }
  }

  function handleAction(target) {
    var action = target.getAttribute('data-action');
    if (!action) return;

    if (action === 'go-worker-tab') {
      var tab = target.getAttribute('data-tab');
      if (tab === 'checkin') {
        uiState.checkinSuccess = null;
      }
      if (tab === 'raise') {
        uiState.raiseSuccess = null;
      }
      store.setWorkerTab(tab, null);
      scrollToTop();
      return;
    }

    if (action === 'select-checkin-response') {
      uiState.checkinForm.response = target.getAttribute('data-value');
      uiState.checkinForm.errors.response = '';
      if (uiState.checkinForm.response === 'Everything is good') {
        uiState.checkinForm.category = '';
        uiState.checkinForm.errors.category = '';
      }
      renderApp();
      return;
    }

    if (action === 'select-category') {
      var cat = target.getAttribute('data-category');
      var state = store.getState();
      if (state.workerTab === 'checkin') {
        uiState.checkinForm.category = cat;
        uiState.checkinForm.errors.category = '';
      } else if (state.workerTab === 'raise') {
        uiState.raiseForm.category = cat;
        uiState.raiseForm.errors.category = '';
      }
      renderApp();
      return;
    }

    if (action === 'select-contact-method') {
      uiState.raiseForm.preferredContact = target.getAttribute('data-method');
      renderApp();
      return;
    }

    if (action === 'submit-checkin') {
      var form = uiState.checkinForm;
      var errors = {};
      if (!form.response) {
        errors.response = 'Please choose how your work is going.';
      }
      var needsCat = form.response === 'I need some help' || form.response === 'I want to report a problem';
      if (needsCat && !form.category) {
        errors.category = 'Please choose what you need help with.';
      }
      if (Object.keys(errors).length > 0) {
        form.errors = errors;
        renderApp();
        return;
      }

      var result = store.submitCheckin({
        response: form.response,
        category: form.category,
        description: form.description
      });
      uiState.checkinForm = { response: '', category: '', description: '', errors: {} };
      uiState.checkinSuccess = result;
      showToast(result.issue ? ('Check-in submitted & Issue ' + result.issue.id + ' created') : 'Check-in submitted!');
      renderApp();
      scrollToTop();
      return;
    }

    if (action === 'submit-issue') {
      var rForm = uiState.raiseForm;
      var rErrors = {};
      if (!rForm.category) {
        rErrors.category = 'Please select an issue category.';
      }
      if (!rForm.description || !rForm.description.trim()) {
        rErrors.description = 'Please describe your concern in a few words.';
      }
      if (Object.keys(rErrors).length > 0) {
        rForm.errors = rErrors;
        renderApp();
        return;
      }

      var created = store.createIssue({
        category: rForm.category,
        description: rForm.description,
        preferredContact: rForm.preferredContact,
        source: 'Direct Report'
      });
      uiState.raiseForm = { category: '', description: '', preferredContact: 'Phone Call', errors: {} };
      uiState.raiseSuccess = created;
      showToast('Issue ' + created.id + ' submitted successfully');
      renderApp();
      scrollToTop();
      return;
    }

    if (action === 'set-worker-issue-filter') {
      store.setWorkerIssueFilter(target.getAttribute('data-filter'));
      return;
    }

    if (action === 'open-worker-issue') {
      store.setWorkerTab('issue-detail', target.getAttribute('data-issue-id'));
      scrollToTop();
      return;
    }

    if (action === 'worker-confirm-resolution') {
      var issueId = target.getAttribute('data-issue-id');
      var solved = target.getAttribute('data-solved') === 'true';
      store.confirmIssueResolution(issueId, solved, '');
      showToast(solved ? ('Issue ' + issueId + ' confirmed resolved!') : ('Issue ' + issueId + ' reopened for support team'));
      return;
    }

    if (action === 'open-buddy-modal') {
      openBuddyModal();
      return;
    }

    if (action === 'close-modal') {
      closeModal();
      return;
    }

    if (action === 'simulate-buddy-contact') {
      var method = target.getAttribute('data-method');
      var buddy = store.getCurrentWorker().buddy;
      closeModal();
      if (method === 'Call') {
        showToast('Simulated call started with ' + buddy.name + ' (' + buddy.phone + ')');
      } else if (method === 'WhatsApp') {
        showToast('Simulated WhatsApp chat opened with ' + buddy.name);
      } else {
        showToast('Callback request sent to ' + buddy.name + '!');
      }
      return;
    }

    if (action === 'simulate-helpline') {
      showToast('Connecting to 24x7 SAATHI Toll-Free Helpline (Simulated)');
      return;
    }

    if (action === 'go-hr-tab') {
      store.setHrTab(target.getAttribute('data-tab'), null);
      scrollToTop();
      return;
    }

    if (action === 'set-hr-filter') {
      store.setHrFilter(target.getAttribute('data-filter'));
      return;
    }

    if (action === 'clear-hr-filters') {
      store.setHrFilter('all');
      store.setHrSearch('');
      return;
    }

    if (action === 'filter-hr-by-worker') {
      store.setHrSearch(target.getAttribute('data-worker-name'));
      store.setHrFilter('all');
      store.setHrTab('issues', null);
      scrollToTop();
      return;
    }

    if (action === 'open-hr-issue') {
      var id = target.getAttribute('data-issue-id');
      var issue = store.getIssueById(id);
      if (issue) {
        uiState.hrEditForm = {
          issueId: issue.id,
          assignedTeam: issue.assignedTeam,
          status: issue.status,
          note: '',
          error: ''
        };
      }
      store.setHrTab('issue-detail', id);
      scrollToTop();
      return;
    }

    if (action === 'hr-save-issue') {
      var targetId = target.getAttribute('data-issue-id');
      var existing = store.getIssueById(targetId);
      var edit = uiState.hrEditForm;
      var nothingChanged =
        existing &&
        edit.assignedTeam === existing.assignedTeam &&
        edit.status === existing.status &&
        (!edit.note || !edit.note.trim());

      if (nothingChanged) {
        edit.error = 'Change team/status or enter an update note for the worker.';
        renderApp();
        return;
      }

      edit.error = '';
      store.updateIssueByHr(targetId, {
        assignedTeam: edit.assignedTeam,
        status: edit.status,
        note: edit.note
      });
      uiState.hrEditForm.note = '';
      showToast('Issue ' + targetId + ' updated. Worker can see this update.');
      renderApp();
    }
  }

  document.addEventListener('click', function (e) {
    var actionTarget = e.target.closest('[data-action]');
    if (!actionTarget) {
      if (e.target === modalRoot) {
        closeModal();
      }
      return;
    }
    // Prevent card click when clicking buttons inside confirmation banner on card
    if (actionTarget.getAttribute('data-action') === 'worker-confirm-resolution') {
      e.stopPropagation();
    }
    handleAction(actionTarget);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modalRoot.classList.contains('hidden')) {
      closeModal();
      return;
    }
    if (e.key === 'Enter' && e.target.hasAttribute('data-action') && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      handleAction(e.target);
    }
  });

  document.addEventListener('input', function (e) {
    var inputKey = e.target.getAttribute('data-input');
    if (!inputKey) return;

    if (inputKey === 'checkin-description') {
      uiState.checkinForm.description = e.target.value;
    } else if (inputKey === 'raise-description') {
      uiState.raiseForm.description = e.target.value;
      if (uiState.raiseForm.errors.description && e.target.value.trim()) {
        uiState.raiseForm.errors.description = '';
      }
    } else if (inputKey === 'hr-note') {
      uiState.hrEditForm.note = e.target.value;
      uiState.hrEditForm.error = '';
    } else if (inputKey === 'hr-search') {
      store.setHrSearch(e.target.value);
    }
  });

  document.addEventListener('change', function (e) {
    var inputKey = e.target.getAttribute('data-input');
    if (!inputKey) return;

    if (inputKey === 'hr-assign-team') {
      uiState.hrEditForm.assignedTeam = e.target.value;
      uiState.hrEditForm.error = '';
    } else if (inputKey === 'hr-status') {
      uiState.hrEditForm.status = e.target.value;
      uiState.hrEditForm.error = '';
    }
  });

  switchWorkerBtn.addEventListener('click', function () {
    store.setRole('worker');
    scrollToTop();
  });

  switchHrBtn.addEventListener('click', function () {
    store.setRole('hr');
    scrollToTop();
  });

  resetDemoBtn.addEventListener('click', function () {
    uiState = defaultUiState();
    store.resetDemo();
    showToast('Demo data reset to initial state');
  });

  store.subscribe(renderApp);
  renderApp();
})();
