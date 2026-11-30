(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('is-stuck', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.hero');
  if (hero && !reduceMotion) {
    hero.classList.add('is-animate');
  }

  // 受付先未定のダミーフォーム：送信せず案内のみ表示
  Array.prototype.forEach.call(document.querySelectorAll('form[action="#"]'), function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      window.alert('現在、フォームの受付先を準備中です。恐れ入りますが、お電話（072-630-2802）にてお問い合わせください。');
    });
  });

  var targets = document.querySelectorAll(
    '.section .h2, .section .lead, .issue, .solve, .feat__item, .feat__visual,' +
    '.prod__card, .matrix, .stat, .apps li, .ptz > *, .about > *, .svcAcc,' +
    '.svc__card, .profile, .faq, .formCard, .cta__title, .cta__lead, .cta__btns'
  );

  if (!('IntersectionObserver' in window) || reduceMotion) {
    return;
  }

  Array.prototype.forEach.call(targets, function (el) {
    el.classList.add('reveal');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  Array.prototype.forEach.call(targets, function (el) {
    io.observe(el);
  });
})();
