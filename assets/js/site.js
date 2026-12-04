// KO/EN switch, tab navigation, and jumps from a Resume row to its entry
// in Career Description (#career-<key>). The initial language and tab are set inline in
// _includes/head.html before the page paints; this file wires up the controls.
(function () {
  var root = document.documentElement;
  var langButtons = document.querySelectorAll('[data-set-lang]');
  var viewLinks = document.querySelectorAll('[data-view-link]');
  var navLinks = document.querySelectorAll('.topnav-links [data-view-link]');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var returnKey = null; // Resume row to scroll back to from the "← Resume" crumb

  function currentLang() {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
  }

  function currentView() {
    return root.getAttribute('data-view') || 'resume';
  }

  function parseHash() {
    if (location.hash === '#projects') return { view: 'projects', key: null };
    var match = /^#career(?:-(.+))?$/.exec(location.hash);
    return match ? { view: 'career', key: match[1] || null } : { view: 'resume', key: null };
  }

  function find(lang, view, selector) {
    return document.querySelector('.l-' + lang + ' .view-' + view + ' ' + selector);
  }

  // Tab title, plus the printed footer text, which CSS can't switch by language on its own.
  var footerStyle = document.createElement('style');
  document.head.appendChild(footerStyle);

  function updateTitle() {
    var key = currentLang() + '-' + currentView();
    var title = root.getAttribute('data-title-' + key);
    if (title) document.title = title;
    var footer = root.getAttribute('data-footer-' + key) || '';
    footerStyle.textContent = '@page { @bottom-left { content: ' + JSON.stringify(footer) + '; } }';
  }

  function syncControls() {
    var lang = currentLang();
    var view = currentView();
    for (var i = 0; i < langButtons.length; i++) {
      var pressed = langButtons[i].getAttribute('data-set-lang') === lang;
      langButtons[i].setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
    for (var j = 0; j < navLinks.length; j++) {
      if (navLinks[j].getAttribute('data-view-link') === view) {
        navLinks[j].setAttribute('aria-current', 'page');
      } else {
        navLinks[j].removeAttribute('aria-current');
      }
    }
  }

  function scrollToElement(el, block) {
    var top = el.getBoundingClientRect().top + window.pageYOffset;
    if (block === 'center') top -= Math.max(0, (window.innerHeight - el.offsetHeight) / 2);
    else top -= 24;
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  // The crumb at the top of Career Description: "← Resume / <entry title>", in both languages.
  function updateCrumbs(key) {
    ['ko', 'en'].forEach(function (lang) {
      var bar = find(lang, 'career', '.crumb-bar');
      if (!bar) return;
      var target = key && find(lang, 'career', '[data-anchor="' + key + '"]');
      if (target) {
        bar.querySelector('.crumb-current').textContent = target.getAttribute('data-anchor-title');
        bar.hidden = false;
      } else {
        bar.hidden = true;
      }
    });
  }

  function highlight(el) {
    el.classList.remove('is-target');
    void el.offsetWidth; // restart the animation when the same entry is opened again
    el.classList.add('is-target');
  }

  function showAnchor(key) {
    var target = find(currentLang(), 'career', '[data-anchor="' + key + '"]');
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }
    scrollToElement(target, 'top');
    // A company section is long; mark only its heading row. Projects and activities are short.
    highlight(target.querySelector(':scope > .row') || target);
  }

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}
    try {
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    } catch (e) {}
    updateTitle();
    syncControls();
  }

  function setView(view, key, addToHistory) {
    var hash = view === 'resume' ? '' : '#' + view;
    if (view === 'career' && key) hash += '-' + key;
    if (addToHistory && location.hash !== hash) {
      history.pushState(null, '', hash || location.pathname + location.search);
    }
    root.setAttribute('data-view', view);
    updateTitle();
    syncControls();
    if (view === 'career') {
      updateCrumbs(key);
      if (key) showAnchor(key);
      else window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }

  function returnToRow() {
    var row = returnKey && find(currentLang(), 'resume', '[data-row-key="' + returnKey + '"]');
    if (!row) return;
    scrollToElement(row, 'center');
    var link = row.querySelector('.row-link');
    if (link) link.focus({ preventScroll: true });
  }

  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener('click', function (event) {
      setLang(event.currentTarget.getAttribute('data-set-lang'));
    });
  }

  for (var j = 0; j < viewLinks.length; j++) {
    viewLinks[j].addEventListener('click', function (event) {
      var link = event.currentTarget;
      var key = link.getAttribute('data-anchor-key');
      event.preventDefault();
      if (key) returnKey = key;
      setView(link.getAttribute('data-view-link'), key, true);
      if (link.hasAttribute('data-return')) returnToRow();
      if (link.closest('.view-projects')) {
        document.querySelector('.topnav-links [aria-current="page"]').focus({ preventScroll: true });
      }
    });
  }

  // Back/forward and hand-edited hashes in the address bar.
  function onHistoryChange() {
    var state = parseHash();
    setView(state.view, state.key, false);
  }
  window.addEventListener('popstate', onHistoryChange);
  window.addEventListener('hashchange', onHistoryChange);

  syncControls();
  updateTitle();

  // Opened from a shared link such as /#career-jinhaksa.
  var initial = parseHash();
  if (initial.view === 'career' && initial.key) {
    returnKey = initial.key;
    updateCrumbs(initial.key);
    showAnchor(initial.key);
  }
})();
