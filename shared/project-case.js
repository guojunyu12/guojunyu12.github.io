// Case pages share the home page's language and theme preferences.
(function () {
  const root = document.documentElement;
  if (root.classList.contains('dark')) {
    for (const link of document.querySelectorAll('a[data-home]')) {
      link.setAttribute('href', link.getAttribute('href').replace('index.html', 'dark/index.html'));
    }
  }
  const language = document.querySelector('a[hreflang]');
  if (language) language.addEventListener('click', function () {
    window.setSiteLang(language.hreflang === 'en' ? 'en' : 'zh');
  });

  const header = document.querySelector('.top');
  function updateHeader() {
    header.classList.toggle('stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', updateHeader, {passive: true});
  updateHeader();

  const figures = document.querySelectorAll('.fig');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) {
    for (const figure of figures) figure.classList.add('in');
    return;
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, {rootMargin: '0px 0px -12% 0px'});
  for (const figure of figures) observer.observe(figure);
})();
