// Keep the chosen résumé language when following links back into the portfolio.
try {
  const lang = document.documentElement.lang.startsWith('en') ? 'en' : 'zh';
  localStorage.setItem('site-lang', lang);
  if (localStorage.getItem('resume-theme') === 'dark') {
    document.querySelector('[data-home]').href = lang === 'en' ? '/en/dark/' : '/dark/';
  }
} catch (_) {
  // Links still work when browser storage is unavailable.
}
