/* HR / Operations Desktop Dashboard & Issue Resolution Views */
window.SAATHI_HR_VIEWS = (function () {
  var icons = window.SAATHI_ICONS;
  var data = window.SAATHI_DATA;
  var workerViews = window.SAATHI_WORKER_VIEWS;
  var escapeHtml = workerViews.escapeHtml;
  var statusPill = workerViews.statusPill;
  var secondaryConfirmationPill = workerViews.secondaryConfirmationPill;

  function filterIssues(issues, statusFilter, searchQuery) {
    var q = (searchQuery || '').trim().toLowerCase();
    return issues.filter(function (issue) {
      if (statusFilter === 'open' && issue.status !== 'Submitted') return false;
      if (statusFilter === 'in_progress' && issue.status !== 'In Progress') return false;
      if (statusFilter === 'resolved' && issue.status !== 'Resolved') return false;
      if (q) {
        var haystack = [
          issue.id,
          issue.workerName,
          issue.site,
          issue.category,
          issue.assignedTeam,
          issue.summary,
          issue.description
        ].join(' ').toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderKpis(kpis) {
    return (
      '<section class="kpi-grid" aria-label="Programme key metrics">' +
        '<div class="kpi-card">' +
          '<div>' +
            '<div class="kpi-card__label">Total New Joiners</div>' +
            '<div class="kpi-card__value">' + kpis.totalJoiners + '</div>' +
            '<div class="kpi-card__sub">Active in first 30 days</div>' +
          '</div>' +
          '<span class="kpi-icon kpi-icon--navy">' + icons.users(22) + '</span>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div>' +
            '<div class="kpi-card__label">Check-ins Completed</div>' +
            '<div class="kpi-card__value">' + kpis.checkinsCompleted + '</div>' +
            '<div class="kpi-card__sub">Days 3, 7, 15 &amp; 30</div>' +
          '</div>' +
          '<span class="kpi-icon kpi-icon--teal">' + icons.checkin(22) + '</span>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div>' +
            '<div class="kpi-card__label">Open Issues</div>' +
            '<div class="kpi-card__value">' + kpis.openIssues + '</div>' +
            '<div class="kpi-card__sub">Submitted &amp; In Progress</div>' +
          '</div>' +
          '<span class="kpi-icon kpi-icon--amber">' + icons.alert(22) + '</span>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div>' +
            '<div class="kpi-card__label">Resolved Issues</div>' +
            '<div class="kpi-card__value">' + kpis.resolvedIssues + '</div>' +
            '<div class="kpi-card__sub">Includes worker confirmation</div>' +
          '</div>' +
          '<span class="kpi-icon kpi-icon--mint">' + icons.check(22) + '</span>' +
        '</div>' +
      '</section>'
    );
  }

  function renderIssueTableSection(state, title) {
    var allIssues = state.issues;
    var openCount = allIssues.filter(function (i) { return i.status === 'Submitted'; }).length;
    var progressCount = allIssues.filter(function (i) { return i.status === 'In Progress'; }).length;
    var resolvedCount = allIssues.filter(function (i) { return i.status === 'Resolved'; }).length;
    var filtered = filterIssues(allIssues, state.hrStatusFilter, state.hrSearchQuery);

    var filterBar =
      '<div class="filter-pills" role="tablist" aria-label="Filter issues by status">' +
        '<button type="button" class="filter-pill ' + (state.hrStatusFilter === 'all' ? 'is-active' : '') + '" data-action="set-hr-filter" data-filter="all">All Issues (' + allIssues.length + ')</button>' +
        '<button type="button" class="filter-pill ' + (state.hrStatusFilter === 'open' ? 'is-active' : '') + '" data-action="set-hr-filter" data-filter="open">Open (' + openCount + ')</button>' +
        '<button type="button" class="filter-pill ' + (state.hrStatusFilter === 'in_progress' ? 'is-active' : '') + '" data-action="set-hr-filter" data-filter="in_progress">In Progress (' + progressCount + ')</button>' +
        '<button type="button" class="filter-pill ' + (state.hrStatusFilter === 'resolved' ? 'is-active' : '') + '" data-action="set-hr-filter" data-filter="resolved">Resolved (' + resolvedCount + ')</button>' +
      '</div>';

    var tableContent = '';
    if (filtered.length === 0) {
      tableContent =
        '<div style="padding:28px;">' +
          '<div class="empty-state">' +
            '<div class="empty-state__icon">' + icons.issues(24) + '</div>' +
            '<h3>No matching issues found</h3>' +
            '<p>Try changing the status filter or clearing the search box.</p>' +
            '<button type="button" class="btn btn--outline btn--sm" data-action="clear-hr-filters">Show All Issues</button>' +
          '</div>' +
        '</div>';
    } else {
      var rowsHtml = '';
      for (var i = 0; i < filtered.length; i++) {
        var issue = filtered[i];
        rowsHtml +=
          '<tr>' +
            '<td>' +
              '<div class="worker-cell__name">' + escapeHtml(issue.workerName) + '</div>' +
              '<div class="worker-cell__sub">' + escapeHtml(issue.id) + ' &bull; ' + escapeHtml(issue.workerRole) + '</div>' +
            '</td>' +
            '<td>' + escapeHtml(issue.site) + '</td>' +
            '<td>' +
              '<div style="font-weight:600;">' + escapeHtml(issue.category) + '</div>' +
              '<div class="worker-cell__sub">' + escapeHtml(issue.summary) + '</div>' +
            '</td>' +
            '<td>' + escapeHtml(issue.reportedDate) + '</td>' +
            '<td>' +
              '<span style="font-weight:700;color:' + (issue.assignedTeam === 'Unassigned' ? 'var(--amber-700)' : 'var(--navy-900)') + ';">' +
                escapeHtml(issue.assignedTeam) +
              '</span>' +
            '</td>' +
            '<td>' +
              '<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;">' +
                statusPill(issue) +
                secondaryConfirmationPill(issue) +
              '</div>' +
            '</td>' +
            '<td>' +
              '<button type="button" class="btn btn--outline btn--sm" data-action="open-hr-issue" data-issue-id="' + escapeHtml(issue.id) + '">' +
                'Open &amp; Manage' +
              '</button>' +
            '</td>' +
          '</tr>';
      }

      tableContent =
        '<div class="table-scroll">' +
          '<table class="data-table">' +
            '<thead>' +
              '<tr>' +
                '<th>Worker Name</th>' +
                '<th>Site</th>' +
                '<th>Issue Category</th>' +
                '<th>Reported Date</th>' +
                '<th>Assigned Team</th>' +
                '<th>Status</th>' +
                '<th>Action</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>';
    }

    return (
      '<section class="table-card">' +
        '<div class="table-toolbar">' +
          '<div>' +
            '<h2 style="margin:0 0 8px;font-size:17px;font-weight:800;">' + escapeHtml(title) + '</h2>' +
            filterBar +
          '</div>' +
          '<div class="table-search">' +
            '<input type="search" class="input" id="hr-search-input" data-input="hr-search" ' +
              'value="' + escapeHtml(state.hrSearchQuery) + '" placeholder="Search worker, ID, site, category..." aria-label="Search issues" />' +
          '</div>' +
        '</div>' +
        tableContent +
      '</section>'
    );
  }

  function renderDashboard(store) {
    var state = store.getState();
    var kpis = store.getKpis();

    return (
      '<div class="hr-page-head">' +
        '<div>' +
          '<h1>HR &amp; Operations Dashboard</h1>' +
          '<p>Monitor first 30-day check-ins, route worker concerns, and verify resolutions.</p>' +
        '</div>' +
      '</div>' +
      renderKpis(kpis) +
      renderIssueTableSection(state, 'Issue Management Queue')
    );
  }

  function renderIssuesPage(store) {
    var state = store.getState();
    return (
      '<div class="hr-page-head">' +
        '<div>' +
          '<h1>All Worker Issues</h1>' +
          '<p>Assign owners, update status, and share clear updates visible to workers.</p>' +
        '</div>' +
      '</div>' +
      renderIssueTableSection(state, 'Issue Queue')
    );
  }

  function renderWorkersPage(store) {
    var state = store.getState();
    var cardsHtml = '';
    for (var i = 0; i < state.workers.length; i++) {
      var w = state.workers[i];
      var nextCi = store.getNextCheckin(w);
      var workerIssues = store.getWorkerIssues(w.id);
      var openIssuesCount = workerIssues.filter(function (iss) { return iss.status !== 'Resolved'; }).length;

      var dotsHtml = '<div class="checkin-dots">';
      for (var j = 0; j < w.checkins.length; j++) {
        var ci = w.checkins[j];
        var cls = ci.status === 'completed' ? 'is-done' : (nextCi && nextCi.day === ci.day ? 'is-next' : '');
        dotsHtml += '<div class="checkin-mini ' + cls + '">Day ' + ci.day + '</div>';
      }
      dotsHtml += '</div>';

      cardsHtml +=
        '<article class="worker-profile-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<div class="avatar avatar--navy" style="width:42px;height:42px;font-size:14px;">' +
                escapeHtml(w.name.split(' ').map(function (p) { return p[0]; }).join('').slice(0, 2)) +
              '</div>' +
              '<div>' +
                '<div class="buddy-info__name">' + escapeHtml(w.name) + '</div>' +
                '<div class="buddy-info__role">' + escapeHtml(w.role) + ' &bull; ' + escapeHtml(w.id) + '</div>' +
              '</div>' +
            '</div>' +
            '<span class="pill pill--closed">Day ' + w.dayNumber + '</span>' +
          '</div>' +

          '<div class="info-grid">' +
            '<div><div class="info-item__label">Site</div><div class="info-item__val">' + escapeHtml(w.site) + '</div></div>' +
            '<div><div class="info-item__label">Buddy</div><div class="info-item__val">' + escapeHtml(w.buddy.name) + '</div></div>' +
            '<div><div class="info-item__label">Joined</div><div class="info-item__val">' + escapeHtml(w.joiningDate) + '</div></div>' +
            '<div><div class="info-item__label">Open Issues</div><div class="info-item__val">' + openIssuesCount + '</div></div>' +
          '</div>' +

          '<div>' +
            '<div class="info-item__label" style="margin-bottom:6px;">30-Day Check-ins</div>' +
            dotsHtml +
          '</div>' +

          '<button type="button" class="btn btn--outline btn--sm btn--full" data-action="filter-hr-by-worker" data-worker-name="' + escapeHtml(w.name) + '">' +
            'View Issues (' + workerIssues.length + ')' +
          '</button>' +
        '</article>';
    }

    return (
      '<div class="hr-page-head">' +
        '<div>' +
          '<h1>New Joiners (First 30 Days)</h1>' +
          '<p>Track buddy assignments and scheduled check-in completion across sites.</p>' +
        '</div>' +
      '</div>' +
      '<section class="workers-grid">' + cardsHtml + '</section>'
    );
  }

  function renderIssueDetail(store, uiState) {
    var state = store.getState();
    var issue = store.getIssueById(state.selectedIssueId);

    if (!issue) {
      return (
        '<div class="empty-state">' +
          '<h3>Issue not found</h3>' +
          '<button type="button" class="btn btn--primary btn--sm" data-action="go-hr-tab" data-tab="issues">Back to Issues</button>' +
        '</div>'
      );
    }

    var hrForm = uiState.hrEditForm;
    var teamOptions = '';
    for (var i = 0; i < data.TEAMS.length; i++) {
      var t = data.TEAMS[i];
      teamOptions += '<option value="' + escapeHtml(t) + '" ' + (hrForm.assignedTeam === t ? 'selected' : '') + '>' + escapeHtml(t) + '</option>';
    }

    var statusOptions = '';
    for (var j = 0; j < data.STATUSES.length; j++) {
      var st = data.STATUSES[j];
      statusOptions += '<option value="' + escapeHtml(st) + '" ' + (hrForm.status === st ? 'selected' : '') + '>' + escapeHtml(st) + '</option>';
    }

    var timelineHtml = '';
    for (var k = 0; k < issue.updates.length; k++) {
      var u = issue.updates[k];
      timelineHtml +=
        '<div class="update-entry">' +
          '<div class="update-entry__meta">' +
            '<span>' + escapeHtml(u.author) + '</span>' +
            '<span>&bull;</span>' +
            '<span>' + escapeHtml(u.date) + '</span>' +
          '</div>' +
          '<div class="update-entry__text">' + escapeHtml(u.message) + '</div>' +
        '</div>';
    }

    var confirmationCallout = '';
    if (issue.status === 'Resolved' && issue.workerConfirmation === 'pending') {
      confirmationCallout =
        '<div class="reassurance-note" style="background:var(--amber-50);border-color:#FCD34D;color:var(--amber-700);">' +
          icons.alert(18) +
          '<span>Marked Resolved: Waiting for <strong>' + escapeHtml(issue.workerName) + '</strong> to confirm if the problem is solved before final closure.</span>' +
        '</div>';
    } else if (issue.status === 'Resolved' && issue.workerConfirmation === 'confirmed') {
      confirmationCallout =
        '<div class="reassurance-note">' +
          icons.check(18) +
          '<span>Worker confirmed problem is solved. Ticket is fully closed.</span>' +
        '</div>';
    } else if (issue.workerConfirmation === 'reopened') {
      confirmationCallout =
        '<div class="reassurance-note" style="background:var(--red-50);border-color:var(--red-100);color:var(--red-700);">' +
          icons.alert(18) +
          '<span>Reopened by worker: <strong>' + escapeHtml(issue.workerName) + '</strong> reported they are still facing this issue.</span>' +
        '</div>';
    }

    return (
      '<div style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn--outline btn--sm" data-action="go-hr-tab" data-tab="dashboard">' +
          icons.arrowLeft(16) + ' Back to Dashboard' +
        '</button>' +
        '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
          secondaryConfirmationPill(issue) +
          statusPill(issue) +
        '</div>' +
      '</div>' +

      '<div class="detail-grid">' +
        '<div class="detail-stack">' +
          '<section class="card">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap;">' +
              '<span class="issue-id" style="font-size:15px;">' + escapeHtml(issue.id) + '</span>' +
              '<span style="font-size:13px;color:var(--slate-500);font-weight:600;">Reported ' + escapeHtml(issue.reportedDate) + ' &bull; ' + escapeHtml(issue.source) + '</span>' +
            '</div>' +
            '<h1 style="margin:0 0 8px;font-size:21px;font-weight:800;">' + escapeHtml(issue.category) + '</h1>' +
            '<p style="margin:0;font-size:15px;color:var(--navy-700);line-height:1.55;">' + escapeHtml(issue.description) + '</p>' +
          '</section>' +

          '<section class="card">' +
            '<h2 class="section-title">Worker Details</h2>' +
            '<div class="info-grid">' +
              '<div><div class="info-item__label">Worker Name</div><div class="info-item__val">' + escapeHtml(issue.workerName) + ' (' + escapeHtml(issue.workerRole) + ')</div></div>' +
              '<div><div class="info-item__label">Work Site</div><div class="info-item__val">' + escapeHtml(issue.site) + '</div></div>' +
              '<div><div class="info-item__label">Joining Date</div><div class="info-item__val">' + escapeHtml(issue.joiningDate) + '</div></div>' +
              '<div><div class="info-item__label">Assigned Buddy</div><div class="info-item__val">' + escapeHtml(issue.buddyName) + '</div></div>' +
              '<div><div class="info-item__label">Preferred Contact</div><div class="info-item__val">' + escapeHtml(issue.preferredContact) + '</div></div>' +
              '<div><div class="info-item__label">Assigned Team</div><div class="info-item__val">' + escapeHtml(issue.assignedTeam) + '</div></div>' +
              '<div><div class="info-item__label">Preferred Language</div><div class="info-item__val">' + escapeHtml(issue.workerLanguage || 'English') + '</div></div>' +
            '</div>' +
          '</section>' +

          '<section class="card">' +
            '<h2 class="section-title">Status Timeline (Worker-Visible Updates)</h2>' +
            '<div class="updates-list">' + timelineHtml + '</div>' +
          '</section>' +
        '</div>' +

        '<aside class="detail-stack">' +
          confirmationCallout +
          '<section class="card">' +
            '<h2 class="section-title">Internal Action &amp; Resolution</h2>' +

            '<div style="display:flex;flex-direction:column;gap:14px;">' +
              '<div>' +
                '<label class="field-label" for="hr-assign-team">Assign Owner / Team</label>' +
                '<select id="hr-assign-team" class="select" data-input="hr-assign-team">' + teamOptions + '</select>' +
              '</div>' +

              '<div>' +
                '<label class="field-label" for="hr-status-select">Update Status</label>' +
                '<select id="hr-status-select" class="select" data-input="hr-status">' + statusOptions + '</select>' +
              '</div>' +

              '<div>' +
                '<label class="field-label" for="hr-resolution-note">Add Update / Resolution Note (visible to worker)</label>' +
                '<textarea id="hr-resolution-note" class="textarea" data-input="hr-note" ' +
                'placeholder="Write a simple update the worker can read in My Issues...">' + escapeHtml(hrForm.note) + '</textarea>' +
                (hrForm.error ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(hrForm.error) + '</div>' : '') +
              '</div>' +

              '<div class="reassurance-note" style="background:var(--bg-subtle);border-color:var(--border);color:var(--navy-700);">' +
                icons.shield(16) +
                '<span>Note: When marked <strong>Resolved</strong>, the worker must confirm resolution before final closure.</span>' +
              '</div>' +

              '<button type="button" class="btn btn--primary btn--full" id="hr-save-issue-btn" data-action="hr-save-issue" data-issue-id="' + escapeHtml(issue.id) + '">' +
                'Save &amp; Update Worker' +
              '</button>' +
            '</div>' +
          '</section>' +
        '</aside>' +
      '</div>'
    );
  }

  function render(store, uiState) {
    var state = store.getState();
    var activeTab = state.hrTab;
    var navTab = activeTab === 'issue-detail' ? 'issues' : activeTab;

    var mainHtml = '';
    if (activeTab === 'dashboard') {
      mainHtml = renderDashboard(store);
    } else if (activeTab === 'issues') {
      mainHtml = renderIssuesPage(store);
    } else if (activeTab === 'workers') {
      mainHtml = renderWorkersPage(store);
    } else if (activeTab === 'issue-detail') {
      mainHtml = renderIssueDetail(store, uiState);
    }

    return (
      '<div class="hr-shell">' +
        '<header class="hr-topbar">' +
          '<div class="brand-lockup">' +
            '<span class="brand-logo">' + icons.logo(20) + '</span>' +
            '<div>' +
              '<div class="brand-name" style="line-height:1.1;">SAATHI</div>' +
              '<div style="font-size:12px;color:var(--slate-500);font-weight:600;">HR &amp; Operations Console</div>' +
            '</div>' +
          '</div>' +

          '<nav class="hr-nav" aria-label="HR navigation">' +
            '<button type="button" class="hr-nav__btn ' + (navTab === 'dashboard' ? 'is-active' : '') + '" data-action="go-hr-tab" data-tab="dashboard">' +
              icons.dashboard(17) + ' Dashboard' +
            '</button>' +
            '<button type="button" class="hr-nav__btn ' + (navTab === 'issues' ? 'is-active' : '') + '" data-action="go-hr-tab" data-tab="issues">' +
              icons.issues(17) + ' Issues' +
            '</button>' +
            '<button type="button" class="hr-nav__btn ' + (navTab === 'workers' ? 'is-active' : '') + '" data-action="go-hr-tab" data-tab="workers">' +
              icons.users(17) + ' Workers' +
            '</button>' +
          '</nav>' +
        '</header>' +

        mainHtml +
      '</div>'
    );
  }

  return {
    render: render
  };
})();
