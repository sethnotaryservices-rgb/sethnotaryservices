(function () {
  // Warm Christmas / December theme — keep class + snow; banner is in HTML
  document.body.classList.add('theme-december');
  if (!document.querySelector('.december-snow')) {
    var snow = document.createElement('div');
    snow.className = 'december-snow';
    snow.setAttribute('aria-hidden', 'true');
    var flakes = '';
    for (var i = 0; i < 28; i++) {
      var left = (i * 3.7 + (i % 5) * 2.1) % 100;
      var delay = ((i * 0.37) % 8).toFixed(2);
      var dur = (9 + (i % 7) * 1.3).toFixed(1);
      flakes += '<span style="left:' + left + '%;animation-delay:' + delay + 's;animation-duration:' + dur + 's"></span>';
    }
    snow.innerHTML = flakes;
    document.body.appendChild(snow);
  }
})();
(function () {
  // Header contrast: original cream over blue, navy over cream
  var header = document.querySelector('.header');
  var sections = document.querySelectorAll('[data-bg]');
  function setHeaderContrast() {
    if (!header || !sections.length) return;
    var y = window.scrollY + header.offsetHeight;
    var current = null;
    sections.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var elTop = rect.top + window.scrollY;
      var elBottom = elTop + rect.height;
      if (elTop <= y && y <= elBottom) current = el;
    });
    if (!current) {
      sections.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        var elTop = rect.top + window.scrollY;
        if (elTop <= y) current = el;
      });
      if (!current) current = sections[0];
    }
    var bg = current.getAttribute('data-bg');
    header.classList.toggle('header--over-light', bg === 'dark');
  }
  setHeaderContrast();
  window.addEventListener('scroll', function () { setHeaderContrast(); }, { passive: true });
  window.addEventListener('resize', setHeaderContrast);
})();
(function () {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      var target = document.querySelector(targetId);
      if (target) {
        var headerHeight = document.querySelector('.header').offsetHeight;
        var targetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        target.classList.remove('section-navigated');
        target.offsetHeight;
        target.classList.add('section-navigated');
        window.setTimeout(function () { target.classList.remove('section-navigated'); }, 2200);
      }
    });
  });

  // Quote form submit (no backend – show message or open mailto)
  var form = document.querySelector('.quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]').value;
      var phone = form.querySelector('[name="phone"]').value;
      var email = form.querySelector('[name="email"]').value;
      var message = form.querySelector('[name="message"]').value;
      var subject = 'Contact Request';
      var body = 'Name: ' + name + '\nPhone: ' + phone + '\nEmail: ' + email + '\n\nMessage:\n' + message;
      var mailto = 'mailto:Sethnotaryservices@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      window.location.href = mailto;
    });
  }
})();
