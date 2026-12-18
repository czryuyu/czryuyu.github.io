// Keep legacy case links on the current portfolio homepage shell.
(() => {
  const current = new URL(window.location.href);
  if (!['dictionary-gen1', 'eink'].includes(current.searchParams.get('project'))) return;
  const home = new URL('./', current);
  if (current.pathname === home.pathname) return;
  home.search = current.search;
  home.hash = current.hash;
  window.location.replace(home.href);
})();
