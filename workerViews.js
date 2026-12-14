/* Worker mobile-first screens for SAATHI */
window.SAATHI_WORKER_VIEWS = (function () {
  var icons = window.SAATHI_ICONS;
  var data = window.SAATHI_DATA;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function statusPill(issue) {
    if (issue.status === 'Submitted') {
      return '<span class="pill pill--submitted">Submitted</span>';
    }
    if (issue.status === 'In Progress') {
      return '<span class="pill pill--progress">In Progress</span>';
    }
    return '<span class="pill pill--resolved">Resolved</span>';
  }

  function secondaryConfirmationPill(issue) {
    if (issue.status === 'Resolved' && issue.workerConfirmation === 'pending') {
      return '<span class="pill pill--awaiting">Confirm if solved</span>';
    }
    if (issue.status === 'Resolved' && issue.workerConfirmation === 'confirmed') {
      return '<span class="pill pill--closed">' + icons.check(12) + ' Closed</span>';
    }
    if (issue.workerConfirmation === 'reopened') {
      return '<span class="pill pill--reopened">Reopened</span>';
    }
    return '';
  }

  function renderCategoryChips(selectedCategory) {
    var html = '<div class="category-grid" role="radiogroup" aria-label="Issue category">';
    for (var i = 0; i < data.ISSUE_CATEGORIES.length; i++) {
      var cat = data.ISSUE_CATEGORIES[i];
      var isSelected = selectedCategory === cat.id;
      var iconFn = icons[cat.icon] || icons.tag;
      html +=
        '<button type="button" class="category-chip ' + (isSelected ? 'is-selected' : '') + '" ' +
        'data-action="select-category" data-category="' + escapeHtml(cat.id) + '" aria-pressed="' + (isSelected ? 'true' : 'false') + '">' +
          '<span class="category-chip__icon">' + iconFn(18) + '</span>' +
          '<span>' + escapeHtml(cat.label) + '</span>' +
        '</button>';
    }
    html += '</div>';
    return html;
  }

  function renderHome(store, worker, issues) {
    var nextCheckin = store.getNextCheckin(worker);
    var activeIssues = issues.filter(function (item) {
      return item.status !== 'Resolved' || item.workerConfirmation === 'pending';
    });
    var doneCount = worker.checkins.filter(function (c) {
      return c.status === 'completed';
    }).length;

    var timelineHtml = '';
    for (var i = 0; i < worker.checkins.length; i++) {
      var ci = worker.checkins[i];
      var isDone = ci.status === 'completed';
      var isNext = nextCheckin && nextCheckin.day === ci.day;
      var rowClass = isDone ? 'timeline-item--done' : (isNext ? 'timeline-item--next' : '');
      var dotClass = isDone ? 'timeline-dot--done' : (isNext ? 'timeline-dot--next' : 'timeline-dot--upcoming');
      var dotContent = isDone ? icons.check(16) : ('D' + ci.day);
      var tagAttr = isNext ? ' data-action="go-worker-tab" data-tab="checkin" role="button" tabindex="0"' : '';

      timelineHtml +=
        '<div class="timeline-item ' + rowClass + '"' + tagAttr + '>' +
          '<span class="timeline-dot ' + dotClass + '">' + dotContent + '</span>' +
          '<div class="timeline-body">' +
            '<div class="timeline-title">' + escapeHtml(ci.title) + '</div>' +
            '<div class="timeline-sub">' +
              (isDone
                ? ('Completed on ' + escapeHtml(ci.completedDate || ''))
                : (isNext ? 'Next upcoming check-in • Tap to complete' : 'Upcoming check-in')) +
            '</div>' +
          '</div>' +
          (isNext ? '<span class="pill pill--next">Next</span>' : (isDone ? '<span class="pill pill--resolved">Done</span>' : '')) +
        '</div>';
    }

    return (
      '<header class="worker-header">' +
        '<div class="worker-header__top">' +
          '<div class="brand-lockup">' +
            '<span class="brand-logo">' + icons.logo(20) + '</span>' +
            '<span class="brand-name">SAATHI</span>' +
          '</div>' +
          '<span class="brand-tag">First 30 Days</span>' +
        '</div>' +
        '<h1 class="worker-greeting">Namaste, ' + escapeHtml(worker.firstName) + ' &#x1F44B;</h1>' +
        '<p class="worker-subheading">We\'re here to support you.</p>' +
      '</header>' +

      '<div class="worker-content">' +
        '<section class="welcome-card">' +
          '<div class="welcome-card__day">Day ' + worker.dayNumber + ' of 30 &bull; ' + escapeHtml(worker.site) + '</div>' +
          '<p class="welcome-card__text">Your first 30 days matter. Your SAATHI buddy is here to help.</p>' +
        '</section>' +

        '<section class="card" aria-label="Assigned Buddy">' +
          '<h2 class="section-title">Your SAATHI Buddy</h2>' +
          '<div class="buddy-row">' +
            '<div class="avatar">' + escapeHtml(worker.buddy.initials) + '</div>' +
            '<div>' +
              '<div class="buddy-info__name">' + escapeHtml(worker.buddy.name) + '</div>' +
              '<div class="buddy-info__role">' + escapeHtml(worker.buddy.role) + '</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn--mint btn--full" data-action="open-buddy-modal">' +
            icons.phone(18) + ' Contact Buddy' +
          '</button>' +
        '</section>' +

        '<section class="card" aria-label="30-Day Progress Timeline">' +
          '<h2 class="section-title">' +
            '<span>30-Day Check-in Timeline</span>' +
            '<span class="pill pill--closed">' + doneCount + ' / ' + worker.checkins.length + ' done</span>' +
          '</h2>' +
          '<div class="timeline">' + timelineHtml + '</div>' +
        '</section>' +

        '<section aria-label="Quick actions">' +
          '<h2 class="section-title">What would you like to do?</h2>' +
          '<div class="action-stack">' +
            '<button type="button" class="action-tile action-tile--primary" data-action="go-worker-tab" data-tab="raise">' +
              '<div class="action-tile__left">' +
                '<span class="action-tile__icon">' + icons.plus(20) + '</span>' +
                '<div>' +
                  '<div class="action-tile__title">Raise an Issue</div>' +
                  '<div class="action-tile__desc">Report salary, shift, hostel or site concerns</div>' +
                '</div>' +
              '</div>' +
              icons.arrowRight(18) +
            '</button>' +

            '<button type="button" class="action-tile" data-action="go-worker-tab" data-tab="issues">' +
              '<div class="action-tile__left">' +
                '<span class="action-tile__icon action-tile__icon--teal">' + icons.issues(20) + '</span>' +
                '<div>' +
                  '<div class="action-tile__title">My Issues</div>' +
                  '<div class="action-tile__desc">' +
                    (activeIssues.length > 0
                      ? (activeIssues.length + ' active issue' + (activeIssues.length > 1 ? 's' : '') + ' &bull; Check updates')
                      : 'View submitted issues & updates') +
                  '</div>' +
                '</div>' +
              '</div>' +
              icons.arrowRight(18) +
            '</button>' +

            '<button type="button" class="action-tile" data-action="open-buddy-modal">' +
              '<div class="action-tile__left">' +
                '<span class="action-tile__icon action-tile__icon--navy">' + icons.phone(20) + '</span>' +
                '<div>' +
                  '<div class="action-tile__title">Contact Buddy</div>' +
                  '<div class="action-tile__desc">Call or message ' + escapeHtml(worker.buddy.name) + ' directly</div>' +
                '</div>' +
              '</div>' +
              icons.arrowRight(18) +
            '</button>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function renderCheckin(store, worker, uiState) {
    var nextCheckin = store.getNextCheckin(worker);
    var headingTitle = nextCheckin ? nextCheckin.title : 'Follow-up Check-in';

    if (uiState.checkinSuccess) {
      var res = uiState.checkinSuccess;
      return (
        '<div class="worker-subnav-bar">' +
          '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="home" aria-label="Back to Home">' + icons.arrowLeft(18) + '</button>' +
          '<h1>Check-in</h1>' +
        '</div>' +
        '<div class="worker-content">' +
          '<div class="success-card" id="checkin-success-card">' +
            '<div class="success-card__icon">' + icons.check(30) + '</div>' +
            '<h2 class="success-card__title">' +
              (res.issue ? 'Your check-in &amp; concern have been submitted!' : 'Thank you! Check-in saved.') +
            '</h2>' +
            '<p class="success-card__body">' +
              (res.issue
                ? 'Your ' + escapeHtml(res.checkinLabel) + ' is complete. We shared your concern with the support team so they can help you quickly.'
                : 'Your ' + escapeHtml(res.checkinLabel) + ' is complete. We are happy to hear work is going well!') +
            '</p>' +
            (res.issue
              ? '<div class="ticket-box">Issue ID: ' + escapeHtml(res.issue.id) + '</div>'
              : '') +
            '<div class="action-stack">' +
              (res.issue
                ? '<button type="button" class="btn btn--primary btn--full" data-action="go-worker-tab" data-tab="issues">View My Issues</button>'
                : '') +
              '<button type="button" class="btn btn--outline btn--full" data-action="go-worker-tab" data-tab="home">Back to Home</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    var form = uiState.checkinForm;
    var needsDetails = form.response === 'I need some help' || form.response === 'I want to report a problem';

    var choices = [
      { value: 'Everything is good', sub: 'Work and stay are going smoothly', icon: 'smile', iconClass: 'choice-card__icon--good' },
      { value: 'I need some help', sub: 'I have a question or need support', icon: 'help', iconClass: 'choice-card__icon--help' },
      { value: 'I want to report a problem', sub: 'Something needs urgent attention', icon: 'alert', iconClass: 'choice-card__icon--problem' }
    ];

    var choicesHtml = '<div class="choice-list">';
    for (var i = 0; i < choices.length; i++) {
      var c = choices[i];
      var selected = form.response === c.value;
      choicesHtml +=
        '<button type="button" class="choice-card ' + (selected ? 'is-selected' : '') + '" ' +
        'data-action="select-checkin-response" data-value="' + escapeHtml(c.value) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
          '<span class="choice-card__icon ' + c.iconClass + '">' + icons[c.icon](22) + '</span>' +
          '<div>' +
            '<div class="choice-card__label">' + escapeHtml(c.value) + '</div>' +
            '<div class="choice-card__sub">' + escapeHtml(c.sub) + '</div>' +
          '</div>' +
        '</button>';
    }
    choicesHtml += '</div>';

    var detailsHtml = '';
    if (needsDetails) {
      detailsHtml =
        '<div class="card">' +
          '<label class="field-label">What do you need help with?</label>' +
          renderCategoryChips(form.category) +
          (form.errors.category ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(form.errors.category) + '</div>' : '') +
        '</div>' +
        '<div class="card">' +
          '<label class="field-label" for="checkin-description">Add a short description (optional)</label>' +
          '<textarea id="checkin-description" class="textarea" data-input="checkin-description" ' +
          'placeholder="Example: Overtime hours were missing or room fan needs repair...">' + escapeHtml(form.description) + '</textarea>' +
        '</div>';
    }

    return (
      '<div class="worker-subnav-bar">' +
        '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="home" aria-label="Back to Home">' + icons.arrowLeft(18) + '</button>' +
        '<h1>Check-in</h1>' +
      '</div>' +

      '<div class="worker-content">' +
        '<div class="card">' +
          '<div class="pill pill--closed" style="margin-bottom:10px;">' + escapeHtml(headingTitle) + '</div>' +
          '<h2 class="prompt-question">How is your experience at work?</h2>' +
          choicesHtml +
          (form.errors.response ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(form.errors.response) + '</div>' : '') +
        '</div>' +

        detailsHtml +

        '<button type="button" class="btn btn--primary btn--full" id="submit-checkin-btn" data-action="submit-checkin">' +
          'Submit Check-in' +
        '</button>' +
      '</div>'
    );
  }

  function renderRaiseIssue(uiState) {
    if (uiState.raiseSuccess) {
      var issue = uiState.raiseSuccess;
      return (
        '<div class="worker-subnav-bar">' +
          '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="home" aria-label="Back to Home">' + icons.arrowLeft(18) + '</button>' +
          '<h1>Raise an Issue</h1>' +
        '</div>' +
        '<div class="worker-content">' +
          '<div class="success-card" id="raise-success-card">' +
            '<div class="success-card__icon">' + icons.check(30) + '</div>' +
            '<h2 class="success-card__title">Your issue has been submitted successfully.</h2>' +
            '<p class="success-card__body">We have logged your concern about <strong>' + escapeHtml(issue.category) + '</strong>. You can track all updates in My Issues.</p>' +
            '<div class="ticket-box">Ticket ID: ' + escapeHtml(issue.id) + '</div>' +
            '<div class="action-stack">' +
              '<button type="button" class="btn btn--primary btn--full" data-action="go-worker-tab" data-tab="issues">Go to My Issues</button>' +
              '<button type="button" class="btn btn--outline btn--full" data-action="go-worker-tab" data-tab="home">Back to Home</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    var form = uiState.raiseForm;
    var methods = [
      { id: 'Phone Call', icon: 'phone' },
      { id: 'WhatsApp Message', icon: 'message' },
      { id: 'In-Person (Buddy)', icon: 'users' }
    ];

    var methodsHtml = '<div class="contact-method-grid">';
    for (var i = 0; i < methods.length; i++) {
      var m = methods[i];
      var selected = form.preferredContact === m.id;
      methodsHtml +=
        '<button type="button" class="contact-pill ' + (selected ? 'is-selected' : '') + '" ' +
        'data-action="select-contact-method" data-method="' + escapeHtml(m.id) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
          icons[m.icon](18) +
          '<span>' + escapeHtml(m.id) + '</span>' +
        '</button>';
    }
    methodsHtml += '</div>';

    return (
      '<div class="worker-subnav-bar">' +
        '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="home" aria-label="Back to Home">' + icons.arrowLeft(18) + '</button>' +
        '<h1>Raise an Issue</h1>' +
      '</div>' +

      '<div class="worker-content">' +
        '<div class="card">' +
          '<label class="field-label">1. Select issue category</label>' +
          renderCategoryChips(form.category) +
          (form.errors.category ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(form.errors.category) + '</div>' : '') +
        '</div>' +

        '<div class="card">' +
          '<label class="field-label" for="issue-description">2. Describe your concern</label>' +
          '<textarea id="issue-description" class="textarea" data-input="raise-description" ' +
          'placeholder="Write in simple words what happened and how we can help...">' + escapeHtml(form.description) + '</textarea>' +
          (form.errors.description ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(form.errors.description) + '</div>' : '') +
        '</div>' +

        '<div class="card">' +
          '<label class="field-label">3. Preferred contact method</label>' +
          methodsHtml +
        '</div>' +

        '<div class="reassurance-note">' +
          icons.shield(18) +
          '<span>Your concern will be shared with the responsible team.</span>' +
        '</div>' +

        '<button type="button" class="btn btn--primary btn--full" id="submit-issue-btn" data-action="submit-issue">' +
          'Submit Issue' +
        '</button>' +
      '</div>'
    );
  }

  function renderMyIssues(store, worker, issues, filter) {
    var activeCount = issues.filter(function (i) {
      return i.status !== 'Resolved' || i.workerConfirmation === 'pending';
    }).length;
    var resolvedCount = issues.filter(function (i) { return i.status === 'Resolved'; }).length;

    var filtered = issues.filter(function (item) {
      if (filter === 'active') return item.status !== 'Resolved' || item.workerConfirmation === 'pending';
      if (filter === 'resolved') return item.status === 'Resolved';
      return true;
    });

    var cardsHtml = '';
    if (filtered.length === 0) {
      cardsHtml =
        '<div class="empty-state">' +
          '<div class="empty-state__icon">' + icons.issues(24) + '</div>' +
          '<h3>No ' + (filter === 'all' ? '' : filter + ' ') + 'issues found</h3>' +
          '<p>' + (filter === 'resolved'
            ? 'No issues are marked resolved yet.'
            : 'If you face any problem at work or stay, raise an issue anytime.') + '</p>' +
          (filter !== 'all'
            ? '<button type="button" class="btn btn--outline btn--sm" data-action="set-worker-issue-filter" data-filter="all">Show All Issues</button>'
            : '<button type="button" class="btn btn--primary btn--sm" data-action="go-worker-tab" data-tab="raise">Raise an Issue</button>') +
        '</div>';
    } else {
      for (var i = 0; i < filtered.length; i++) {
        var issue = filtered[i];
        var needsConfirm = issue.status === 'Resolved' && issue.workerConfirmation === 'pending';

        cardsHtml +=
          '<article class="issue-card issue-card--clickable" data-action="open-worker-issue" data-issue-id="' + escapeHtml(issue.id) + '" tabindex="0">' +
            '<div class="issue-card__top">' +
              '<span class="issue-id">' + escapeHtml(issue.id) + '</span>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                secondaryConfirmationPill(issue) +
                statusPill(issue) +
              '</div>' +
            '</div>' +
            '<div class="issue-card__cat">' + escapeHtml(issue.category) + '</div>' +
            '<p class="issue-card__desc">' + escapeHtml(issue.description) + '</p>' +
            (needsConfirm
              ? '<div class="confirm-banner" data-stop-card="true">' +
                  '<div class="confirm-banner__title">Is your problem solved?</div>' +
                  '<div class="confirm-banner__sub">Support team marked this resolved. Please confirm below.</div>' +
                  '<div class="confirm-banner__actions">' +
                    '<button type="button" class="btn btn--primary btn--sm" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="true">Yes, resolved</button>' +
                    '<button type="button" class="btn btn--danger-soft btn--sm" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="false">No, still facing the issue</button>' +
                  '</div>' +
                '</div>'
              : '') +
            '<div class="issue-card__meta">' +
              '<span>Reported: ' + escapeHtml(issue.reportedDate) + '</span>' +
              '<span>' + escapeHtml(issue.assignedTeam === 'Unassigned' ? 'Team: Pending' : ('Team: ' + issue.assignedTeam)) + ' &rarr;</span>' +
            '</div>' +
          '</article>';
      }
    }

    return (
      '<div class="worker-subnav-bar">' +
        '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="home" aria-label="Back to Home">' + icons.arrowLeft(18) + '</button>' +
        '<h1 style="flex:1;">My Issues</h1>' +
        '<button type="button" class="btn btn--primary btn--sm" data-action="go-worker-tab" data-tab="raise">' + icons.plus(15) + ' New</button>' +
      '</div>' +

      '<div class="worker-content">' +
        '<div class="filter-pills" role="tablist" aria-label="Filter my issues">' +
          '<button type="button" class="filter-pill ' + (filter === 'all' ? 'is-active' : '') + '" data-action="set-worker-issue-filter" data-filter="all">All (' + issues.length + ')</button>' +
          '<button type="button" class="filter-pill ' + (filter === 'active' ? 'is-active' : '') + '" data-action="set-worker-issue-filter" data-filter="active">Active (' + activeCount + ')</button>' +
          '<button type="button" class="filter-pill ' + (filter === 'resolved' ? 'is-active' : '') + '" data-action="set-worker-issue-filter" data-filter="resolved">Resolved (' + resolvedCount + ')</button>' +
        '</div>' +

        cardsHtml +
      '</div>'
    );
  }

  function renderWorkerIssueDetail(issue) {
    if (!issue) {
      return (
        '<div class="worker-subnav-bar">' +
          '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="issues">' + icons.arrowLeft(18) + '</button>' +
          '<h1>Issue Not Found</h1>' +
        '</div>' +
        '<div class="worker-content"><div class="empty-state"><h3>Issue not found</h3><button type="button" class="btn btn--primary btn--sm" data-action="go-worker-tab" data-tab="issues">Back to My Issues</button></div></div>'
      );
    }

    var updatesHtml = '';
    for (var i = 0; i < issue.updates.length; i++) {
      var u = issue.updates[i];
      updatesHtml +=
        '<div class="update-entry">' +
          '<div class="update-entry__meta">' +
            '<span>' + escapeHtml(u.author) + '</span>' +
            '<span>&bull;</span>' +
            '<span>' + escapeHtml(u.date) + '</span>' +
          '</div>' +
          '<div class="update-entry__text">' + escapeHtml(u.message) + '</div>' +
        '</div>';
    }

    var needsConfirm = issue.status === 'Resolved' && issue.workerConfirmation !== 'confirmed';

    return (
      '<div class="worker-subnav-bar">' +
        '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="issues" aria-label="Back to My Issues">' + icons.arrowLeft(18) + '</button>' +
        '<h1>Issue ' + escapeHtml(issue.id) + '</h1>' +
      '</div>' +

      '<div class="worker-content">' +
        (needsConfirm
          ? '<div class="confirm-banner">' +
              '<h2 class="confirm-banner__title">Is your problem solved?</h2>' +
              '<p class="confirm-banner__sub">The team marked your issue as resolved. Please confirm if everything is fixed.</p>' +
              '<div class="confirm-banner__actions">' +
                '<button type="button" class="btn btn--primary" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="true">' + icons.check(18) + ' Yes, resolved</button>' +
                '<button type="button" class="btn btn--danger-soft" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="false">' + icons.alert(18) + ' No, still facing the issue</button>' +
              '</div>' +
            '</div>'
          : '') +

        '<section class="card">' +
          '<div class="issue-card__top" style="margin-bottom:10px;">' +
            '<span class="issue-id">' + escapeHtml(issue.id) + '</span>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              secondaryConfirmationPill(issue) +
              statusPill(issue) +
            '</div>' +
          '</div>' +
          '<h2 style="margin:0 0 8px;font-size:18px;font-weight:800;">' + escapeHtml(issue.category) + '</h2>' +
          '<p style="margin:0 0 14px;font-size:15px;color:var(--navy-700);">' + escapeHtml(issue.description) + '</p>' +
          '<div class="info-grid">' +
            '<div><div class="info-item__label">Reported On</div><div class="info-item__val">' + escapeHtml(issue.reportedDate) + '</div></div>' +
            '<div><div class="info-item__label">Assigned Team</div><div class="info-item__val">' + escapeHtml(issue.assignedTeam) + '</div></div>' +
            '<div><div class="info-item__label">Preferred Contact</div><div class="info-item__val">' + escapeHtml(issue.preferredContact) + '</div></div>' +
            '<div><div class="info-item__label">Source</div><div class="info-item__val">' + escapeHtml(issue.source) + '</div></div>' +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<h2 class="section-title">Updates &amp; Progress</h2>' +
          '<div class="updates-list">' + updatesHtml + '</div>' +
        '</section>' +

        '<button type="button" class="btn btn--outline btn--full" data-action="open-buddy-modal">' +
          icons.phone(18) + ' Need Help? Contact Buddy' +
        '</button>' +
      '</div>'
    );
  }

  function renderProfile(worker, issues) {
    var doneCount = worker.checkins.filter(function (c) { return c.status === 'completed'; }).length;

    return (
      '<div class="worker-subnav-bar">' +
        '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="home" aria-label="Back to Home">' + icons.arrowLeft(18) + '</button>' +
        '<h1>My Profile</h1>' +
      '</div>' +

      '<div class="worker-content">' +
        '<section class="card">' +
          '<div class="buddy-row">' +
            '<div class="avatar avatar--navy" style="width:56px;height:56px;font-size:18px;">RK</div>' +
            '<div>' +
              '<div class="buddy-info__name" style="font-size:18px;">' + escapeHtml(worker.name) + '</div>' +
              '<div class="buddy-info__role">' + escapeHtml(worker.role) + ' &bull; ' + escapeHtml(worker.id) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="info-grid">' +
            '<div><div class="info-item__label">Work Site</div><div class="info-item__val">' + escapeHtml(worker.site) + '</div></div>' +
            '<div><div class="info-item__label">Joining Date</div><div class="info-item__val">' + escapeHtml(worker.joiningDate) + '</div></div>' +
            '<div><div class="info-item__label">Check-ins Done</div><div class="info-item__val">' + doneCount + ' of ' + worker.checkins.length + '</div></div>' +
            '<div><div class="info-item__label">Issues Raised</div><div class="info-item__val">' + issues.length + '</div></div>' +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<h2 class="section-title">Assigned SAATHI Buddy</h2>' +
          '<div class="buddy-row">' +
            '<div class="avatar">' + escapeHtml(worker.buddy.initials) + '</div>' +
            '<div>' +
              '<div class="buddy-info__name">' + escapeHtml(worker.buddy.name) + '</div>' +
              '<div class="buddy-info__role">' + escapeHtml(worker.buddy.role) + '</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn--mint btn--full" data-action="open-buddy-modal">' +
            icons.phone(18) + ' Contact Buddy' +
          '</button>' +
        '</section>' +

        '<section class="card">' +
          '<h2 class="section-title">24x7 Worker Helpline</h2>' +
          '<p style="margin:0 0 12px;font-size:14px;color:var(--slate-500);">Toll-free confidential support for any urgent concern during your first 30 days.</p>' +
          '<button type="button" class="btn btn--outline btn--full" data-action="simulate-helpline">' +
            icons.phone(18) + ' Call 1800-102-SAATHI' +
          '</button>' +
        '</section>' +
      '</div>'
    );
  }

  function render(store, uiState) {
    var state = store.getState();
    var worker = store.getCurrentWorker();
    var issues = store.getWorkerIssues(worker.id);
    var activeTab = state.workerTab;

    var activeBadgeCount = issues.filter(function (item) {
      return item.status !== 'Resolved' || item.workerConfirmation === 'pending';
    }).length;

    var bodyHtml = '';
    if (activeTab === 'home') {
      bodyHtml = renderHome(store, worker, issues);
    } else if (activeTab === 'checkin') {
      bodyHtml = renderCheckin(store, worker, uiState);
    } else if (activeTab === 'raise') {
      bodyHtml = renderRaiseIssue(uiState);
    } else if (activeTab === 'issues') {
      bodyHtml = renderMyIssues(store, worker, issues, state.workerIssueFilter);
    } else if (activeTab === 'issue-detail') {
      bodyHtml = renderWorkerIssueDetail(store.getIssueById(state.selectedIssueId));
    } else if (activeTab === 'profile') {
      bodyHtml = renderProfile(worker, issues);
    }

    var navTab = activeTab === 'issue-detail' ? 'issues' : (activeTab === 'raise' ? 'home' : activeTab);

    return (
      '<div class="worker-stage">' +
        '<div class="worker-shell">' +
          bodyHtml +
          '<nav class="worker-bottom-nav" aria-label="Worker navigation">' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'home' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="home">' +
              icons.home(20) + '<span>Home</span>' +
            '</button>' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'checkin' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="checkin">' +
              icons.checkin(20) + '<span>Check-ins</span>' +
            '</button>' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'issues' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="issues">' +
              (activeBadgeCount > 0 ? '<span class="nav-badge">' + activeBadgeCount + '</span>' : '') +
              icons.issues(20) + '<span>My Issues</span>' +
            '</button>' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'profile' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="profile">' +
              icons.profile(20) + '<span>Profile</span>' +
            '</button>' +
          '</nav>' +
        '</div>' +
      '</div>'
    );
  }

  return {
    render: render,
    escapeHtml: escapeHtml,
    statusPill: statusPill,
    secondaryConfirmationPill: secondaryConfirmationPill
  };
})();
