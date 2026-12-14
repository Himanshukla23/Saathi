/* State store with localStorage persistence for SAATHI prototype */
window.SAATHI_STORE = (function () {
  var STORAGE_KEY = 'saathi_prototype_state_v1';
  var state = loadState();
  var listeners = [];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.workers) && Array.isArray(parsed.issues)) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback safely if localStorage is blocked
    }
    return window.SAATHI_DATA.createInitialState();
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota / private mode errors
    }
  }

  function notify() {
    saveState();
    for (var i = 0; i < listeners.length; i++) {
      listeners[i](state);
    }
  }

  function formatNowDate() {
    var d = new Date();
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var day = d.getDate();
    return (day < 10 ? '0' + day : day) + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function formatNowDateTime() {
    var d = new Date();
    var h = d.getHours();
    var m = d.getMinutes();
    var ampm = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12 || 12;
    var mm = m < 10 ? '0' + m : m;
    var hh = h12 < 10 ? '0' + h12 : h12;
    return formatNowDate() + ', ' + hh + ':' + mm + ' ' + ampm;
  }

  function getState() {
    return state;
  }

  function subscribe(fn) {
    listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (item) {
        return item !== fn;
      });
    };
  }

  function getCurrentWorker() {
    for (var i = 0; i < state.workers.length; i++) {
      if (state.workers[i].id === state.currentWorkerId) {
        return state.workers[i];
      }
    }
    return state.workers[0];
  }

  function getNextCheckin(worker) {
    for (var i = 0; i < worker.checkins.length; i++) {
      if (worker.checkins[i].status !== 'completed') {
        return worker.checkins[i];
      }
    }
    return null;
  }

  function getWorkerIssues(workerId) {
    return state.issues.filter(function (issue) {
      return issue.workerId === workerId;
    });
  }

  function getIssueById(issueId) {
    for (var i = 0; i < state.issues.length; i++) {
      if (state.issues[i].id === issueId) {
        return state.issues[i];
      }
    }
    return null;
  }

  function getKpis() {
    var completedCheckins = 0;
    for (var i = 0; i < state.workers.length; i++) {
      var list = state.workers[i].checkins;
      for (var j = 0; j < list.length; j++) {
        if (list[j].status === 'completed') completedCheckins++;
      }
    }
    var openCount = 0;
    var resolvedCount = 0;
    for (var k = 0; k < state.issues.length; k++) {
      if (state.issues[k].status === 'Resolved') {
        resolvedCount++;
      } else {
        openCount++;
      }
    }
    return {
      totalJoiners: state.workers.length,
      checkinsCompleted: completedCheckins,
      openIssues: openCount,
      resolvedIssues: resolvedCount
    };
  }

  function getLanguage() {
    return state.language || 'en';
  }

  function setLanguage(langCode) {
    state.language = langCode || 'en';
    var worker = getCurrentWorker();
    var meta = window.SAATHI_I18N ? window.SAATHI_I18N.getLanguageMeta(state.language) : null;
    if (worker && meta) {
      worker.preferredLanguage = meta.name + (meta.nativeName !== meta.name ? ' (' + meta.nativeName + ')' : '');
      for (var i = 0; i < state.issues.length; i++) {
        if (state.issues[i].workerId === worker.id) {
          state.issues[i].workerLanguage = worker.preferredLanguage;
        }
      }
    }
    notify();
  }

  function setRole(role) {
    state.role = role === 'hr' ? 'hr' : 'worker';
    if (state.role === 'worker' && state.workerTab === 'issue-detail') {
      state.workerTab = 'issues';
    }
    if (state.role === 'hr' && state.hrTab === 'issue-detail') {
      state.hrTab = 'dashboard';
    }
    state.selectedIssueId = null;
    notify();
  }

  function setWorkerTab(tab, issueId) {
    state.workerTab = tab;
    if (typeof issueId !== 'undefined') {
      state.selectedIssueId = issueId;
    }
    notify();
  }

  function setHrTab(tab, issueId) {
    state.hrTab = tab;
    if (typeof issueId !== 'undefined') {
      state.selectedIssueId = issueId;
    }
    notify();
  }

  function setWorkerIssueFilter(filter) {
    state.workerIssueFilter = filter;
    notify();
  }

  function setHrFilter(filter) {
    state.hrStatusFilter = filter;
    notify();
  }

  function setHrSearch(query) {
    state.hrSearchQuery = query;
    notify();
  }

  function createIssue(payload) {
    var worker = getCurrentWorker();
    var id = 'STH-' + state.nextIssueNumber;
    state.nextIssueNumber += 1;

    var cleanDesc = (payload.description || '').trim();
    var summary = payload.summary || (cleanDesc.length > 56 ? cleanDesc.slice(0, 56) + '...' : cleanDesc) || (payload.category + ' support request');

    var newIssue = {
      id: id,
      workerId: worker.id,
      workerName: worker.name,
      workerRole: worker.role,
      site: worker.site,
      joiningDate: worker.joiningDate,
      buddyName: worker.buddy.name,
      workerLanguage: worker.preferredLanguage || 'English',
      category: payload.category,
      summary: summary,
      description: cleanDesc || ('Worker reported a concern about ' + payload.category + '.'),
      reportedDate: formatNowDate(),
      preferredContact: payload.preferredContact || 'Phone Call',
      source: payload.source || 'Direct Report',
      assignedTeam: 'Unassigned',
      ownerName: '',
      status: 'Submitted',
      workerConfirmation: 'none',
      reopenedCount: 0,
      updates: [
        {
          id: 'u-' + Date.now(),
          date: formatNowDateTime(),
          author: worker.name + ' (Worker)',
          type: 'worker',
          message: 'Issue submitted via ' + (payload.source || 'Direct Report') + ' (' + payload.category + ').'
        }
      ]
    };

    state.issues.unshift(newIssue);
    notify();
    return newIssue;
  }

  function submitCheckin(payload) {
    var worker = getCurrentWorker();
    var nextCheckin = getNextCheckin(worker);
    var checkinLabel = 'Extra Check-in';

    if (nextCheckin) {
      nextCheckin.status = 'completed';
      nextCheckin.response = payload.response;
      nextCheckin.completedDate = formatNowDate();
      checkinLabel = 'Day ' + nextCheckin.day + ' Check-in';
    } else {
      worker.checkins.push({
        day: 30,
        title: 'Follow-up check-in',
        status: 'completed',
        response: payload.response,
        completedDate: formatNowDate()
      });
    }

    var createdIssue = null;
    if (payload.response !== 'Everything is good') {
      var desc = (payload.description || '').trim();
      if (!desc) {
        desc = worker.firstName + ' selected "' + payload.response + '" for ' + payload.category + ' during ' + checkinLabel + '.';
      }
      createdIssue = createIssue({
        category: payload.category,
        summary: payload.category + ' (' + checkinLabel + ')',
        description: desc,
        preferredContact: 'Phone Call',
        source: checkinLabel
      });
    } else {
      notify();
    }

    return {
      day: nextCheckin ? nextCheckin.day : null,
      checkinLabel: checkinLabel,
      issue: createdIssue
    };
  }

  function updateIssueByHr(issueId, payload) {
    var issue = getIssueById(issueId);
    if (!issue) return null;

    var changes = [];
    if (payload.assignedTeam && payload.assignedTeam !== issue.assignedTeam) {
      issue.assignedTeam = payload.assignedTeam;
      issue.ownerName = payload.assignedTeam === 'Unassigned' ? '' : (payload.assignedTeam + ' Team');
      changes.push('Assigned to ' + payload.assignedTeam);
    }

    if (payload.status && payload.status !== issue.status) {
      issue.status = payload.status;
      changes.push('Status updated to ' + payload.status);
      if (payload.status === 'Resolved') {
        issue.workerConfirmation = 'pending';
      } else if (issue.workerConfirmation === 'pending') {
        issue.workerConfirmation = 'none';
      }
    }

    var note = (payload.note || '').trim();
    if (changes.length > 0 || note) {
      var parts = [];
      if (changes.length > 0) parts.push(changes.join(' • '));
      if (note) parts.push(note);
      issue.updates.push({
        id: 'u-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        date: formatNowDateTime(),
        author: (issue.assignedTeam && issue.assignedTeam !== 'Unassigned' ? issue.assignedTeam + ' / HR' : 'HR / Operations'),
        type: 'hr',
        message: parts.join(' — ')
      });
      notify();
    }

    return issue;
  }

  function confirmIssueResolution(issueId, solved, workerNote) {
    var issue = getIssueById(issueId);
    if (!issue) return null;

    if (solved) {
      issue.status = 'Resolved';
      issue.workerConfirmation = 'confirmed';
      issue.updates.push({
        id: 'u-' + Date.now(),
        date: formatNowDateTime(),
        author: issue.workerName + ' (Worker)',
        type: 'worker',
        message: 'Confirmed: Problem is solved. Issue marked as fully closed.'
      });
    } else {
      issue.status = issue.assignedTeam && issue.assignedTeam !== 'Unassigned' ? 'In Progress' : 'Submitted';
      issue.workerConfirmation = 'reopened';
      issue.reopenedCount = (issue.reopenedCount || 0) + 1;
      var extra = (workerNote || '').trim();
      issue.updates.push({
        id: 'u-' + Date.now(),
        date: formatNowDateTime(),
        author: issue.workerName + ' (Worker)',
        type: 'worker',
        message: 'Reopened issue: Worker selected "No, still facing the issue".' + (extra ? ' Note: ' + extra : '')
      });
    }

    notify();
    return issue;
  }

  function resetDemo() {
    state = clone(window.SAATHI_DATA.createInitialState());
    notify();
  }

  return {
    getState: getState,
    subscribe: subscribe,
    getCurrentWorker: getCurrentWorker,
    getNextCheckin: getNextCheckin,
    getWorkerIssues: getWorkerIssues,
    getIssueById: getIssueById,
    getKpis: getKpis,
    getLanguage: getLanguage,
    setLanguage: setLanguage,
    setRole: setRole,
    setWorkerTab: setWorkerTab,
    setHrTab: setHrTab,
    setWorkerIssueFilter: setWorkerIssueFilter,
    setHrFilter: setHrFilter,
    setHrSearch: setHrSearch,
    createIssue: createIssue,
    submitCheckin: submitCheckin,
    updateIssueByHr: updateIssueByHr,
    confirmIssueResolution: confirmIssueResolution,
    resetDemo: resetDemo
  };
})();
