// KO/EN switch. The initial language is set inline in _includes/head.html before the page paints;
// this file only wires up the buttons.
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-set-lang]');

  function syncButtons(lang) {
    for (var i = 0; i < buttons.length; i++) {
      var pressed = buttons[i].getAttribute('data-set-lang') === lang;
      buttons[i].setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  }

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = root.getAttribute('data-title-' + lang) || document.title;
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}
    try {
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    } catch (e) {}
    syncButtons(lang);
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function (event) {
      setLang(event.currentTarget.getAttribute('data-set-lang'));
    });
  }

  syncButtons(root.getAttribute('data-lang') === 'en' ? 'en' : 'ko');
})();
