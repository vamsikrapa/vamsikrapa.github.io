// Language switcher (uses Google Translate's cookie + hidden widget)
(function () {
  var select = document.getElementById('langSelect');
  if (!select) return;

  var match = document.cookie.match(/googtrans=\/en\/(\w+)/);
  if (match) select.value = match[1];

  select.addEventListener('change', function () {
    var lang = select.value;
    var host = window.location.hostname;

    if (lang === 'en') {
      var past = '; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = 'googtrans=' + past;
      document.cookie = 'googtrans=' + past + '; domain=.' + host;
      window.location.reload();
      return;
    }

    document.cookie = 'googtrans=/en/' + lang + '; path=/';
    document.cookie = 'googtrans=/en/' + lang + '; path=/; domain=.' + host;

    var tries = 0;
    (function apply() {
      var combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
      } else if (tries++ < 10) {
        setTimeout(apply, 300);
      } else {
        window.location.reload();
      }
    })();
  });
})();

// Contact form → Google Sheets
(function () {
  var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyMj8fOYIVE9WP7qFFiRho-ip2d7PBhGKAlD4a2Wz2eI_O1oZuHuqz15L1B57T_3tA/exec';
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var button = form.querySelector('button');
    var data = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value
    };

    button.disabled = true;
    status.className = '';
    status.textContent = 'Sending…';

    fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function () {
      status.textContent = 'Thanks, I got your message and will reply soon.';
      form.reset();
    }).catch(function () {
      status.className = 'error';
      status.textContent = 'That didn\'t go through. Please email me directly instead.';
    }).finally(function () {
      button.disabled = false;
    });
  });
})();

// Highlight the section you're reading in the header
(function () {
  var links = document.querySelectorAll('.site-nav a');
  if (!('IntersectionObserver' in window) || !links.length) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (a) { a.classList.remove('active'); });
        var link = byId[entry.target.id];
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  Object.keys(byId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();
