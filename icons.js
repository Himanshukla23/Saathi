/* Crisp inline SVG icons (zero external dependencies) */
window.SAATHI_ICONS = (function () {
  function svg(paths, size) {
    var s = size || 20;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      paths +
      '</svg>'
    );
  }

  return {
    logo: function (size) {
      return svg(
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' +
        '<path d="M9 12l2 2 4-4"/>',
        size || 20
      );
    },
    home: function (size) {
      return svg('<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', size);
    },
    checkin: function (size) {
      return svg(
        '<rect x="3" y="4" width="18" height="18" rx="3"/>' +
        '<path d="M8 2v4M16 2v4M3 10h18M9 15l2 2 4-4"/>',
        size
      );
    },
    issues: function (size) {
      return svg(
        '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
        '<path d="M14 2v6h6M8 13h8M8 17h5"/>',
        size
      );
    },
    profile: function (size) {
      return svg(
        '<circle cx="12" cy="8" r="4"/>' +
        '<path d="M4 21a8 8 0 0 1 16 0"/>',
        size
      );
    },
    phone: function (size) {
      return svg(
        '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
        size
      );
    },
    message: function (size) {
      return svg(
        '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        size
      );
    },
    plus: function (size) {
      return svg('<path d="M12 5v14M5 12h14"/>', size);
    },
    arrowRight: function (size) {
      return svg('<path d="M5 12h14M13 5l7 7-7 7"/>', size);
    },
    arrowLeft: function (size) {
      return svg('<path d="M19 12H5M11 19l-7-7 7-7"/>', size);
    },
    check: function (size) {
      return svg('<path d="M20 6L9 17l-5-5"/>', size);
    },
    smile: function (size) {
      return svg(
        '<circle cx="12" cy="12" r="10"/>' +
        '<path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
        size
      );
    },
    help: function (size) {
      return svg(
        '<circle cx="12" cy="12" r="10"/>' +
        '<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
        size
      );
    },
    alert: function (size) {
      return svg(
        '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>' +
        '<path d="M12 9v4M12 17h.01"/>',
        size
      );
    },
    wallet: function (size) {
      return svg(
        '<rect x="2" y="5" width="20" height="14" rx="2"/>' +
        '<path d="M16 12h2M2 10h20"/>',
        size
      );
    },
    clock: function (size) {
      return svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', size);
    },
    bed: function (size) {
      return svg(
        '<path d="M2 7v11M2 14h20v4M22 14v-2a3 3 0 0 0-3-3H8v5M6 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>',
        size
      );
    },
    users: function (size) {
      return svg(
        '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>' +
        '<circle cx="9" cy="7" r="4"/>' +
        '<path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
        size
      );
    },
    tag: function (size) {
      return svg(
        '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>' +
        '<path d="M7 7h.01"/>',
        size
      );
    },
    dashboard: function (size) {
      return svg(
        '<rect x="3" y="3" width="7" height="9" rx="1"/>' +
        '<rect x="14" y="3" width="7" height="5" rx="1"/>' +
        '<rect x="14" y="12" width="7" height="9" rx="1"/>' +
        '<rect x="3" y="16" width="7" height="5" rx="1"/>',
        size
      );
    },
    close: function (size) {
      return svg('<path d="M18 6L6 18M6 6l12 12"/>', size);
    },
    shield: function (size) {
      return svg(
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        size
      );
    },
    globe: function (size) {
      return svg(
        '<circle cx="12" cy="12" r="10"/>' +
        '<path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
        size
      );
    }
  };
})();
