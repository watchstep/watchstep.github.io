// KO/EN switch and Resume/Career details tabs. The initial language and tab are set
// inline in _includes/head.html before the page paints; this file wires up the controls.
(function () {
  var root = document.documentElement;
  var langButtons = document.querySelectorAll('[data-set-lang]');
  var viewLinks = document.querySelectorAll('[data-view-link]');
  var navLinks = document.querySelectorAll('.topnav-links [data-view-link]');

  function currentLang() {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
  }

  function currentView() {
    return root.getAttribute('data-view') === 'career' ? 'career' : 'resume';
  }

  function viewFromHash() {
    return location.hash === '#career' ? 'career' : 'resume';
  }

  function updateTitle() {
    var title = root.getAttribute('data-title-' + currentLang() + '-' + currentView());
    if (title) document.title = title;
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

  function setView(view, addToHistory) {
    if (addToHistory && view !== currentView()) {
      history.pushState(null, '', view === 'career' ? '#career' : location.pathname + location.search);
    }
    root.setAttribute('data-view', view);
    updateTitle();
    syncControls();
    window.scrollTo(0, 0);
  }

  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener('click', function (event) {
      setLang(event.currentTarget.getAttribute('data-set-lang'));
    });
  }

  for (var j = 0; j < viewLinks.length; j++) {
    viewLinks[j].addEventListener('click', function (event) {
      event.preventDefault();
      setView(event.currentTarget.getAttribute('data-view-link'), true);
    });
  }

  // Back/forward and hand-edited #career in the address bar.
  window.addEventListener('popstate', function () {
    setView(viewFromHash(), false);
  });
  window.addEventListener('hashchange', function () {
    setView(viewFromHash(), false);
  });

  syncControls();
})();
