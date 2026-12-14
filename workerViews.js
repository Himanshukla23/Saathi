/* Worker mobile-first screens for SAATHI */
window.SAATHI_WORKER_VIEWS = (function () {
  var icons = window.SAATHI_ICONS;
  var data = window.SAATHI_DATA;
  var i18n = window.SAATHI_I18N;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(lang, key, vars) {
    return i18n.t(lang, key, vars);
  }

  function statusPill(issue, lang) {
    var l = lang || 'en';
    var text = escapeHtml(i18n.statusLabel(l, issue.status));
    if (issue.status === 'Submitted') {
      return '<span class="pill pill--submitted">' + text + '</span>';
    }
    if (issue.status === 'In Progress') {
      return '<span class="pill pill--progress">' + text + '</span>';
    }
    return '<span class="pill pill--resolved">' + text + '</span>';
  }

  function secondaryConfirmationPill(issue, lang) {
    var l = lang || 'en';
    if (issue.status === 'Resolved' && issue.workerConfirmation === 'pending') {
      return '<span class="pill pill--awaiting">' + escapeHtml(t(l, 'pillConfirmSolved')) + '</span>';
    }
    if (issue.status === 'Resolved' && issue.workerConfirmation === 'confirmed') {
      return '<span class="pill pill--closed">' + icons.check(12) + ' ' + escapeHtml(t(l, 'pillClosed')) + '</span>';
    }
    if (issue.workerConfirmation === 'reopened') {
      return '<span class="pill pill--reopened">' + escapeHtml(t(l, 'pillReopened')) + '</span>';
    }
    return '';
  }

  function renderLanguageButton(lang) {
    var meta = i18n.getLanguageMeta(lang);
    return (
      '<button type="button" class="lang-btn" id="worker-lang-btn" data-action="open-language-modal" aria-label="Choose language">' +
        icons.globe(15) +
        '<span>' + escapeHtml(meta.nativeName) + '</span>' +
        '<span aria-hidden="true">&#9662;</span>' +
      '</button>'
    );
  }

  function renderSubnav(title, backTab, lang, rightHtml) {
    return (
      '<div class="worker-subnav-bar">' +
        '<button type="button" class="back-icon-btn" data-action="go-worker-tab" data-tab="' + escapeHtml(backTab) + '" aria-label="Back">' +
          icons.arrowLeft(18) +
        '</button>' +
        '<h1 style="flex:1;">' + escapeHtml(title) + '</h1>' +
        (rightHtml || renderLanguageButton(lang)) +
      '</div>'
    );
  }

  function renderCategoryChips(selectedCategory, lang) {
    var html = '<div class="category-grid" role="radiogroup" aria-label="Issue category">';
    for (var i = 0; i < data.ISSUE_CATEGORIES.length; i++) {
      var cat = data.ISSUE_CATEGORIES[i];
      var isSelected = selectedCategory === cat.id;
      var iconFn = icons[cat.icon] || icons.tag;
      html +=
        '<button type="button" class="category-chip ' + (isSelected ? 'is-selected' : '') + '" ' +
        'data-action="select-category" data-category="' + escapeHtml(cat.id) + '" aria-pressed="' + (isSelected ? 'true' : 'false') + '">' +
          '<span class="category-chip__icon">' + iconFn(18) + '</span>' +
          '<span>' + escapeHtml(i18n.categoryLabel(lang, cat.id)) + '</span>' +
        '</button>';
    }
    html += '</div>';
    return html;
  }

  function renderHome(store, worker, issues, lang) {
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
            '<div class="timeline-title">' + escapeHtml(i18n.checkinTitle(lang, ci.day, ci.title)) + '</div>' +
            '<div class="timeline-sub">' +
              escapeHtml(isDone
                ? t(lang, 'completedOn', { date: ci.completedDate || '' })
                : (isNext ? t(lang, 'nextTap') : t(lang, 'upcoming'))) +
            '</div>' +
          '</div>' +
          (isNext
            ? '<span class="pill pill--next">' + escapeHtml(t(lang, 'pillNext')) + '</span>'
            : (isDone ? '<span class="pill pill--resolved">' + escapeHtml(t(lang, 'pillDone')) + '</span>' : '')) +
        '</div>';
    }

    return (
      '<header class="worker-header">' +
        '<div class="worker-header__top">' +
          '<div class="brand-lockup">' +
            '<span class="brand-logo">' + icons.logo(20) + '</span>' +
            '<span class="brand-name">SAATHI</span>' +
          '</div>' +
          renderLanguageButton(lang) +
        '</div>' +
        '<h1 class="worker-greeting">' + escapeHtml(t(lang, 'greeting', { name: worker.firstName })) + '</h1>' +
        '<p class="worker-subheading">' + escapeHtml(t(lang, 'subheading')) + '</p>' +
      '</header>' +

      '<div class="worker-content">' +
        '<section class="welcome-card">' +
          '<div class="welcome-card__day">' + escapeHtml(t(lang, 'welcomeDay', { day: worker.dayNumber })) + ' &bull; ' + escapeHtml(worker.site) + '</div>' +
          '<p class="welcome-card__text">' + escapeHtml(t(lang, 'welcomeText')) + '</p>' +
        '</section>' +

        '<section class="card" aria-label="Assigned Buddy">' +
          '<h2 class="section-title">' + escapeHtml(t(lang, 'yourBuddy')) + '</h2>' +
          '<div class="buddy-row">' +
            '<div class="avatar">' + escapeHtml(worker.buddy.initials) + '</div>' +
            '<div>' +
              '<div class="buddy-info__name">' + escapeHtml(worker.buddy.name) + '</div>' +
              '<div class="buddy-info__role">' + escapeHtml(t(lang, 'buddyRole')) + '</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn--mint btn--full" data-action="open-buddy-modal">' +
            icons.phone(18) + ' ' + escapeHtml(t(lang, 'contactBuddy')) +
          '</button>' +
        '</section>' +

        '<section class="card" aria-label="30-Day Progress Timeline">' +
          '<h2 class="section-title">' +
            '<span>' + escapeHtml(t(lang, 'timelineTitle')) + '</span>' +
            '<span class="pill pill--closed">' + escapeHtml(t(lang, 'doneFraction', { done: doneCount, total: worker.checkins.length })) + '</span>' +
          '</h2>' +
          '<div class="timeline">' + timelineHtml + '</div>' +
        '</section>' +

        '<section aria-label="Quick actions">' +
          '<h2 class="section-title">' + escapeHtml(t(lang, 'whatToDo')) + '</h2>' +
          '<div class="action-stack">' +
            '<button type="button" class="action-tile action-tile--primary" data-action="go-worker-tab" data-tab="raise">' +
              '<div class="action-tile__left">' +
                '<span class="action-tile__icon">' + icons.plus(20) + '</span>' +
                '<div>' +
                  '<div class="action-tile__title">' + escapeHtml(t(lang, 'raiseIssue')) + '</div>' +
                  '<div class="action-tile__desc">' + escapeHtml(t(lang, 'raiseIssueDesc')) + '</div>' +
                '</div>' +
              '</div>' +
              icons.arrowRight(18) +
            '</button>' +

            '<button type="button" class="action-tile" data-action="go-worker-tab" data-tab="issues">' +
              '<div class="action-tile__left">' +
                '<span class="action-tile__icon action-tile__icon--teal">' + icons.issues(20) + '</span>' +
                '<div>' +
                  '<div class="action-tile__title">' + escapeHtml(t(lang, 'myIssues')) + '</div>' +
                  '<div class="action-tile__desc">' +
                    escapeHtml(activeIssues.length > 0
                      ? t(lang, 'myIssuesActiveDesc', { count: activeIssues.length })
                      : t(lang, 'myIssuesDefaultDesc')) +
                  '</div>' +
                '</div>' +
              '</div>' +
              icons.arrowRight(18) +
            '</button>' +

            '<button type="button" class="action-tile" data-action="open-buddy-modal">' +
              '<div class="action-tile__left">' +
                '<span class="action-tile__icon action-tile__icon--navy">' + icons.phone(20) + '</span>' +
                '<div>' +
                  '<div class="action-tile__title">' + escapeHtml(t(lang, 'contactBuddy')) + '</div>' +
                  '<div class="action-tile__desc">' + escapeHtml(t(lang, 'contactBuddyDesc', { name: worker.buddy.name })) + '</div>' +
                '</div>' +
              '</div>' +
              icons.arrowRight(18) +
            '</button>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function renderCheckin(store, worker, uiState, lang) {
    var nextCheckin = store.getNextCheckin(worker);
    var headingTitle = nextCheckin
      ? i18n.checkinTitle(lang, nextCheckin.day, nextCheckin.title)
      : t(lang, 'ciFollowup');

    if (uiState.checkinSuccess) {
      var res = uiState.checkinSuccess;
      var localizedLabel = res.day ? i18n.checkinTitle(lang, res.day, res.checkinLabel) : t(lang, 'ciFollowup');
      return (
        renderSubnav(t(lang, 'checkinHeader'), 'home', lang) +
        '<div class="worker-content">' +
          '<div class="success-card" id="checkin-success-card">' +
            '<div class="success-card__icon">' + icons.check(30) + '</div>' +
            '<h2 class="success-card__title">' +
              escapeHtml(res.issue ? t(lang, 'checkinSuccessIssueTitle') : t(lang, 'checkinSuccessGoodTitle')) +
            '</h2>' +
            '<p class="success-card__body">' +
              escapeHtml(res.issue
                ? t(lang, 'checkinSuccessIssueBody', { label: localizedLabel })
                : t(lang, 'checkinSuccessGoodBody', { label: localizedLabel })) +
            '</p>' +
            (res.issue
              ? '<div class="ticket-box">' + escapeHtml(t(lang, 'issueIdLabel', { id: res.issue.id })) + '</div>'
              : '') +
            '<div class="action-stack">' +
              (res.issue
                ? '<button type="button" class="btn btn--primary btn--full" data-action="go-worker-tab" data-tab="issues">' + escapeHtml(t(lang, 'viewMyIssues')) + '</button>'
                : '') +
              '<button type="button" class="btn btn--outline btn--full" data-action="go-worker-tab" data-tab="home">' + escapeHtml(t(lang, 'backToHome')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    var form = uiState.checkinForm;
    var needsDetails = form.response === 'I need some help' || form.response === 'I want to report a problem';

    var choices = [
      { value: 'Everything is good', labelKey: 'choiceGood', subKey: 'choiceGoodSub', icon: 'smile', iconClass: 'choice-card__icon--good' },
      { value: 'I need some help', labelKey: 'choiceHelp', subKey: 'choiceHelpSub', icon: 'help', iconClass: 'choice-card__icon--help' },
      { value: 'I want to report a problem', labelKey: 'choiceProblem', subKey: 'choiceProblemSub', icon: 'alert', iconClass: 'choice-card__icon--problem' }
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
            '<div class="choice-card__label">' + escapeHtml(t(lang, c.labelKey)) + '</div>' +
            '<div class="choice-card__sub">' + escapeHtml(t(lang, c.subKey)) + '</div>' +
          '</div>' +
        '</button>';
    }
    choicesHtml += '</div>';

    var detailsHtml = '';
    if (needsDetails) {
      detailsHtml =
        '<div class="card">' +
          '<label class="field-label">' + escapeHtml(t(lang, 'whatNeedHelp')) + '</label>' +
          renderCategoryChips(form.category, lang) +
          (form.errors.category ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(t(lang, form.errors.category)) + '</div>' : '') +
        '</div>' +
        '<div class="card">' +
          '<label class="field-label" for="checkin-description">' + escapeHtml(t(lang, 'addShortDesc')) + '</label>' +
          '<textarea id="checkin-description" class="textarea" data-input="checkin-description" ' +
          'placeholder="' + escapeHtml(t(lang, 'checkinPlaceholder')) + '">' + escapeHtml(form.description) + '</textarea>' +
        '</div>';
    }

    return (
      renderSubnav(t(lang, 'checkinHeader'), 'home', lang) +
      '<div class="worker-content">' +
        '<div class="card">' +
          '<div class="pill pill--closed" style="margin-bottom:10px;">' + escapeHtml(headingTitle) + '</div>' +
          '<h2 class="prompt-question">' + escapeHtml(t(lang, 'checkinQuestion')) + '</h2>' +
          choicesHtml +
          (form.errors.response ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(t(lang, form.errors.response)) + '</div>' : '') +
        '</div>' +

        detailsHtml +

        '<button type="button" class="btn btn--primary btn--full" id="submit-checkin-btn" data-action="submit-checkin">' +
          escapeHtml(t(lang, 'submitCheckin')) +
        '</button>' +
      '</div>'
    );
  }

  function renderRaiseIssue(uiState, lang) {
    if (uiState.raiseSuccess) {
      var issue = uiState.raiseSuccess;
      return (
        renderSubnav(t(lang, 'raiseIssue'), 'home', lang) +
        '<div class="worker-content">' +
          '<div class="success-card" id="raise-success-card">' +
            '<div class="success-card__icon">' + icons.check(30) + '</div>' +
            '<h2 class="success-card__title">' + escapeHtml(t(lang, 'raiseSuccessTitle')) + '</h2>' +
            '<p class="success-card__body">' + escapeHtml(t(lang, 'raiseSuccessBody', { category: i18n.categoryLabel(lang, issue.category) })) + '</p>' +
            '<div class="ticket-box">' + escapeHtml(t(lang, 'ticketIdLabel', { id: issue.id })) + '</div>' +
            '<div class="action-stack">' +
              '<button type="button" class="btn btn--primary btn--full" data-action="go-worker-tab" data-tab="issues">' + escapeHtml(t(lang, 'goToMyIssues')) + '</button>' +
              '<button type="button" class="btn btn--outline btn--full" data-action="go-worker-tab" data-tab="home">' + escapeHtml(t(lang, 'backToHome')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    var form = uiState.raiseForm;
    var methods = [
      { id: 'Phone Call', labelKey: 'methodPhone', icon: 'phone' },
      { id: 'WhatsApp Message', labelKey: 'methodWhatsapp', icon: 'message' },
      { id: 'In-Person (Buddy)', labelKey: 'methodBuddy', icon: 'users' }
    ];

    var methodsHtml = '<div class="contact-method-grid">';
    for (var i = 0; i < methods.length; i++) {
      var m = methods[i];
      var selected = form.preferredContact === m.id;
      methodsHtml +=
        '<button type="button" class="contact-pill ' + (selected ? 'is-selected' : '') + '" ' +
        'data-action="select-contact-method" data-method="' + escapeHtml(m.id) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
          icons[m.icon](18) +
          '<span>' + escapeHtml(t(lang, m.labelKey)) + '</span>' +
        '</button>';
    }
    methodsHtml += '</div>';

    return (
      renderSubnav(t(lang, 'raiseIssue'), 'home', lang) +
      '<div class="worker-content">' +
        '<div class="card">' +
          '<label class="field-label">' + escapeHtml(t(lang, 'stepSelectCategory')) + '</label>' +
          renderCategoryChips(form.category, lang) +
          (form.errors.category ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(t(lang, form.errors.category)) + '</div>' : '') +
        '</div>' +

        '<div class="card">' +
          '<label class="field-label" for="issue-description">' + escapeHtml(t(lang, 'stepDescribeConcern')) + '</label>' +
          '<textarea id="issue-description" class="textarea" data-input="raise-description" ' +
          'placeholder="' + escapeHtml(t(lang, 'raisePlaceholder')) + '">' + escapeHtml(form.description) + '</textarea>' +
          (form.errors.description ? '<div class="form-error">' + icons.alert(15) + ' ' + escapeHtml(t(lang, form.errors.description)) + '</div>' : '') +
        '</div>' +

        '<div class="card">' +
          '<label class="field-label">' + escapeHtml(t(lang, 'stepPreferredContact')) + '</label>' +
          methodsHtml +
        '</div>' +

        '<div class="reassurance-note">' +
          icons.shield(18) +
          '<span>' + escapeHtml(t(lang, 'reassuranceNote')) + '</span>' +
        '</div>' +

        '<button type="button" class="btn btn--primary btn--full" id="submit-issue-btn" data-action="submit-issue">' +
          escapeHtml(t(lang, 'submitIssue')) +
        '</button>' +
      '</div>'
    );
  }

  function renderMyIssues(store, worker, issues, filter, lang) {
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
      var emptyKey = filter === 'active' ? 'noIssuesActiveTitle' : (filter === 'resolved' ? 'noIssuesResolvedTitle' : 'noIssuesAllTitle');
      cardsHtml =
        '<div class="empty-state">' +
          '<div class="empty-state__icon">' + icons.issues(24) + '</div>' +
          '<h3>' + escapeHtml(t(lang, emptyKey)) + '</h3>' +
          '<p>' + escapeHtml(filter === 'resolved' ? t(lang, 'noIssuesResolvedSub') : t(lang, 'noIssuesActiveSub')) + '</p>' +
          (filter !== 'all'
            ? '<button type="button" class="btn btn--outline btn--sm" data-action="set-worker-issue-filter" data-filter="all">' + escapeHtml(t(lang, 'showAllIssues')) + '</button>'
            : '<button type="button" class="btn btn--primary btn--sm" data-action="go-worker-tab" data-tab="raise">' + escapeHtml(t(lang, 'raiseIssue')) + '</button>') +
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
                secondaryConfirmationPill(issue, lang) +
                statusPill(issue, lang) +
              '</div>' +
            '</div>' +
            '<div class="issue-card__cat">' + escapeHtml(i18n.categoryLabel(lang, issue.category)) + '</div>' +
            '<p class="issue-card__desc">' + escapeHtml(issue.description) + '</p>' +
            (needsConfirm
              ? '<div class="confirm-banner" data-stop-card="true">' +
                  '<div class="confirm-banner__title">' + escapeHtml(t(lang, 'isProblemSolved')) + '</div>' +
                  '<div class="confirm-banner__sub">' + escapeHtml(t(lang, 'confirmSolvedPrompt')) + '</div>' +
                  '<div class="confirm-banner__actions">' +
                    '<button type="button" class="btn btn--primary btn--sm" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="true">' + escapeHtml(t(lang, 'yesResolved')) + '</button>' +
                    '<button type="button" class="btn btn--danger-soft btn--sm" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="false">' + escapeHtml(t(lang, 'noStillFacing')) + '</button>' +
                  '</div>' +
                '</div>'
              : '') +
            '<div class="issue-card__meta">' +
              '<span>' + escapeHtml(t(lang, 'reportedLabel', { date: issue.reportedDate })) + '</span>' +
              '<span>' + escapeHtml(issue.assignedTeam === 'Unassigned' ? t(lang, 'teamPending') : t(lang, 'teamNamed', { team: issue.assignedTeam })) + ' &rarr;</span>' +
            '</div>' +
          '</article>';
      }
    }

    var rightBtn = '<button type="button" class="btn btn--primary btn--sm" data-action="go-worker-tab" data-tab="raise">' + icons.plus(15) + ' ' + escapeHtml(t(lang, 'newBtn')) + '</button>';

    return (
      renderSubnav(t(lang, 'myIssues'), 'home', lang, rightBtn) +
      '<div class="worker-content">' +
        '<div class="filter-pills" role="tablist" aria-label="Filter my issues">' +
          '<button type="button" class="filter-pill ' + (filter === 'all' ? 'is-active' : '') + '" data-action="set-worker-issue-filter" data-filter="all">' + escapeHtml(t(lang, 'filterAll')) + ' (' + issues.length + ')</button>' +
          '<button type="button" class="filter-pill ' + (filter === 'active' ? 'is-active' : '') + '" data-action="set-worker-issue-filter" data-filter="active">' + escapeHtml(t(lang, 'filterActive')) + ' (' + activeCount + ')</button>' +
          '<button type="button" class="filter-pill ' + (filter === 'resolved' ? 'is-active' : '') + '" data-action="set-worker-issue-filter" data-filter="resolved">' + escapeHtml(t(lang, 'filterResolved')) + ' (' + resolvedCount + ')</button>' +
        '</div>' +

        cardsHtml +
      '</div>'
    );
  }

  function renderWorkerIssueDetail(issue, lang) {
    if (!issue) {
      return (
        renderSubnav(t(lang, 'issueNotFound'), 'issues', lang) +
        '<div class="worker-content"><div class="empty-state"><h3>' + escapeHtml(t(lang, 'issueNotFound')) + '</h3><button type="button" class="btn btn--primary btn--sm" data-action="go-worker-tab" data-tab="issues">' + escapeHtml(t(lang, 'backToMyIssues')) + '</button></div></div>'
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
      renderSubnav(t(lang, 'issueDetailHeading', { id: issue.id }), 'issues', lang) +
      '<div class="worker-content">' +
        (needsConfirm
          ? '<div class="confirm-banner">' +
              '<h2 class="confirm-banner__title">' + escapeHtml(t(lang, 'isProblemSolved')) + '</h2>' +
              '<p class="confirm-banner__sub">' + escapeHtml(t(lang, 'confirmDetailSub')) + '</p>' +
              '<div class="confirm-banner__actions">' +
                '<button type="button" class="btn btn--primary" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="true">' + icons.check(18) + ' ' + escapeHtml(t(lang, 'yesResolved')) + '</button>' +
                '<button type="button" class="btn btn--danger-soft" data-action="worker-confirm-resolution" data-issue-id="' + escapeHtml(issue.id) + '" data-solved="false">' + icons.alert(18) + ' ' + escapeHtml(t(lang, 'noStillFacing')) + '</button>' +
              '</div>' +
            '</div>'
          : '') +

        '<section class="card">' +
          '<div class="issue-card__top" style="margin-bottom:10px;">' +
            '<span class="issue-id">' + escapeHtml(issue.id) + '</span>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              secondaryConfirmationPill(issue, lang) +
              statusPill(issue, lang) +
            '</div>' +
          '</div>' +
          '<h2 style="margin:0 0 8px;font-size:18px;font-weight:800;">' + escapeHtml(i18n.categoryLabel(lang, issue.category)) + '</h2>' +
          '<p style="margin:0 0 14px;font-size:15px;color:var(--navy-700);">' + escapeHtml(issue.description) + '</p>' +
          '<div class="info-grid">' +
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'reportedOn')) + '</div><div class="info-item__val">' + escapeHtml(issue.reportedDate) + '</div></div>' +
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'assignedTeam')) + '</div><div class="info-item__val">' + escapeHtml(issue.assignedTeam) + '</div></div>' +
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'preferredContact')) + '</div><div class="info-item__val">' + escapeHtml(issue.preferredContact) + '</div></div>' +
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'sourceLabel')) + '</div><div class="info-item__val">' + escapeHtml(issue.source) + '</div></div>' +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<h2 class="section-title">' + escapeHtml(t(lang, 'updatesProgress')) + '</h2>' +
          '<div class="updates-list">' + updatesHtml + '</div>' +
        '</section>' +

        '<button type="button" class="btn btn--outline btn--full" data-action="open-buddy-modal">' +
          icons.phone(18) + ' ' + escapeHtml(t(lang, 'needHelpContactBuddy')) +
        '</button>' +
      '</div>'
    );
  }

  function renderProfile(worker, issues, lang) {
    var doneCount = worker.checkins.filter(function (c) { return c.status === 'completed'; }).length;
    var langMeta = i18n.getLanguageMeta(lang);

    return (
      renderSubnav(t(lang, 'myProfile'), 'home', lang) +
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
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'workSite')) + '</div><div class="info-item__val">' + escapeHtml(worker.site) + '</div></div>' +
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'joiningDate')) + '</div><div class="info-item__val">' + escapeHtml(worker.joiningDate) + '</div></div>' +
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'checkinsDone')) + '</div><div class="info-item__val">' + escapeHtml(t(lang, 'checkinsOf', { done: doneCount, total: worker.checkins.length })) + '</div></div>' +
            '<div><div class="info-item__label">' + escapeHtml(t(lang, 'issuesRaised')) + '</div><div class="info-item__val">' + issues.length + '</div></div>' +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<h2 class="section-title">' + escapeHtml(t(lang, 'preferredLanguage')) + '</h2>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
            '<div>' +
              '<div style="font-size:16px;font-weight:800;color:var(--navy-900);">' + escapeHtml(langMeta.nativeName) + '</div>' +
              '<div style="font-size:13px;color:var(--slate-500);">' + escapeHtml(langMeta.name) + '</div>' +
            '</div>' +
            '<button type="button" class="btn btn--outline btn--sm" data-action="open-language-modal">' +
              icons.globe(16) + ' ' + escapeHtml(t(lang, 'changeLanguage')) +
            '</button>' +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<h2 class="section-title">' + escapeHtml(t(lang, 'assignedBuddy')) + '</h2>' +
          '<div class="buddy-row">' +
            '<div class="avatar">' + escapeHtml(worker.buddy.initials) + '</div>' +
            '<div>' +
              '<div class="buddy-info__name">' + escapeHtml(worker.buddy.name) + '</div>' +
              '<div class="buddy-info__role">' + escapeHtml(t(lang, 'buddyRole')) + '</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn--mint btn--full" data-action="open-buddy-modal">' +
            icons.phone(18) + ' ' + escapeHtml(t(lang, 'contactBuddy')) +
          '</button>' +
        '</section>' +

        '<section class="card">' +
          '<h2 class="section-title">' + escapeHtml(t(lang, 'helplineTitle')) + '</h2>' +
          '<p style="margin:0 0 12px;font-size:14px;color:var(--slate-500);">' + escapeHtml(t(lang, 'helplineDesc')) + '</p>' +
          '<button type="button" class="btn btn--outline btn--full" data-action="simulate-helpline">' +
            icons.phone(18) + ' ' + escapeHtml(t(lang, 'callHelpline')) +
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
    var lang = store.getLanguage();

    var activeBadgeCount = issues.filter(function (item) {
      return item.status !== 'Resolved' || item.workerConfirmation === 'pending';
    }).length;

    var bodyHtml = '';
    if (activeTab === 'home') {
      bodyHtml = renderHome(store, worker, issues, lang);
    } else if (activeTab === 'checkin') {
      bodyHtml = renderCheckin(store, worker, uiState, lang);
    } else if (activeTab === 'raise') {
      bodyHtml = renderRaiseIssue(uiState, lang);
    } else if (activeTab === 'issues') {
      bodyHtml = renderMyIssues(store, worker, issues, state.workerIssueFilter, lang);
    } else if (activeTab === 'issue-detail') {
      bodyHtml = renderWorkerIssueDetail(store.getIssueById(state.selectedIssueId), lang);
    } else if (activeTab === 'profile') {
      bodyHtml = renderProfile(worker, issues, lang);
    }

    var navTab = activeTab === 'issue-detail' ? 'issues' : (activeTab === 'raise' ? 'home' : activeTab);

    return (
      '<div class="worker-stage">' +
        '<div class="worker-shell">' +
          bodyHtml +
          '<nav class="worker-bottom-nav" aria-label="Worker navigation">' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'home' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="home">' +
              icons.home(20) + '<span>' + escapeHtml(t(lang, 'navHome')) + '</span>' +
            '</button>' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'checkin' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="checkin">' +
              icons.checkin(20) + '<span>' + escapeHtml(t(lang, 'navCheckins')) + '</span>' +
            '</button>' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'issues' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="issues">' +
              (activeBadgeCount > 0 ? '<span class="nav-badge">' + activeBadgeCount + '</span>' : '') +
              icons.issues(20) + '<span>' + escapeHtml(t(lang, 'navIssues')) + '</span>' +
            '</button>' +
            '<button type="button" class="worker-nav-item ' + (navTab === 'profile' ? 'is-active' : '') + '" data-action="go-worker-tab" data-tab="profile">' +
              icons.profile(20) + '<span>' + escapeHtml(t(lang, 'navProfile')) + '</span>' +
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
