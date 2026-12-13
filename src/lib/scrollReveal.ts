/**
 * One-time scroll reveal. Elements stay visible until this marks offscreen
 * ones as pending, so copy is in the HTML for crawlers and no-JS visitors.
 */
export function initScrollReveal(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          const wasPending = el.classList.contains('is-pending');
          el.classList.add('is-visible');
          el.classList.remove('is-pending');
          observer.unobserve(el);
          if (wasPending) {
            const clearWillChange = () => {
              el.style.willChange = '';
            };
            el.addEventListener('transitionend', clearWillChange, { once: true });
            window.setTimeout(clearWillChange, 1000);
          }
          return;
        }
        if (!el.classList.contains('is-visible') && !el.classList.contains('is-pending')) {
          el.classList.add('is-pending');
          el.style.willChange = 'opacity, transform';
        }
      });
    },
    { threshold: 0.15 },
  );

  const seen = new WeakSet<Element>();

  const watch = (el: Element) => {
    if (!(el instanceof HTMLElement)) return;
    if (seen.has(el)) return;
    seen.add(el);
    observer.observe(el);
  };

  const watchTree = (node: Node) => {
    if (!(node instanceof Element)) return;
    if (node.matches('[data-reveal]')) watch(node);
    node.querySelectorAll('[data-reveal]').forEach(watch);
  };

  document.querySelectorAll('[data-reveal]').forEach(watch);

  const mutations = new MutationObserver(records => {
    records.forEach(record => {
      record.addedNodes.forEach(watchTree);
    });
  });
  mutations.observe(document.body, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    mutations.disconnect();
  };
}
