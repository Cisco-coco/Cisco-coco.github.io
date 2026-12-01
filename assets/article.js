function setupCopyLink() {
  const button = document.querySelector('[data-copy-link]');
  const status = document.querySelector('[data-copy-status]');
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!button || !status || !canonical || !navigator.clipboard?.writeText) return;

  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(canonical.href);
      status.textContent = '链接已复制';
    } catch {
      status.textContent = '请从地址栏复制链接';
    }
  });
}

function setupReadingProgress() {
  const progress = document.querySelector('.reading-progress');
  const fill = progress?.querySelector('.reading-progress-fill');
  const body = document.querySelector('.article-page .prose');
  if (!fill || !body) return;

  let queued = false;
  function measure() {
    queued = false;
    const bounds = body.getBoundingClientRect();
    const distance = bounds.height - innerHeight * 0.65;
    const fraction = distance > 0 ? (innerHeight * 0.2 - bounds.top) / distance : 0;
    progress.classList.toggle('is-active', fraction > 0 && bounds.bottom > 0);
    fill.style.transform = `scaleX(${Math.min(1, Math.max(0, fraction))})`;
  }
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(measure);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(body);
  schedule();
}

function setupDiscussion() {
  const panel = document.getElementById('discussion');
  const button = panel?.querySelector('[data-load-discussion]');
  const status = panel?.querySelector('[data-discussion-status]');
  const mount = panel?.querySelector('.giscus');
  if (!button || !status || !mount) return;

  const origin = 'https://giscus.app';
  const frame = () => mount.querySelector('iframe.giscus-frame');
  const theme = () => {
    const mode = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    return `https://cisco-coco.github.io/assets/giscus-${mode}.css`;
  };
  let state = 'idle';
  let timeout;
  let script;

  function showTheme() {
    frame()?.contentWindow?.postMessage({ giscus: { setConfig: { theme: theme() } } }, origin);
  }

  function ready() {
    if (state !== 'loading') return;
    state = 'ready';
    clearTimeout(timeout);
    mount.removeAttribute('aria-busy');
    button.hidden = true;
    status.textContent = '';
    showTheme();
  }

  function failed() {
    clearTimeout(timeout);
    state = 'failed';
    mount.removeAttribute('aria-busy');
    mount.hidden = true;
    button.hidden = false;
    button.disabled = false;
    button.textContent = '重新加载';
    status.textContent = '暂时无法加载评论。你可以重试或前往 GitHub 讨论区。';
  }

  function load() {
    if (state === 'loading' || state === 'ready') return;
    state = 'loading';
    mount.hidden = false;
    mount.setAttribute('aria-busy', 'true');
    button.disabled = true;
    status.textContent = '正在加载评论…';
    timeout = setTimeout(failed, 15000);

    const existing = frame();
    if (existing) {
      existing.setAttribute('src', existing.src);
      return;
    }
    script?.remove();
    script = document.createElement('script');
    script.src = `${origin}/client.js`;
    script.crossOrigin = 'anonymous';
    script.async = true;
    Object.assign(script.dataset, {
      ...panel.dataset,
      mapping: 'specific',
      strict: '1',
      reactionsEnabled: '1',
      inputPosition: 'top',
      theme: theme(),
      lang: 'zh-CN',
      loading: 'lazy',
    });
    script.addEventListener('load', () => {
      const embedded = frame();
      if (embedded) embedded.title = '文章评论与点赞';
      else if (state === 'loading') failed();
    }, { once: true });
    script.addEventListener('error', failed, { once: true });
    panel.append(script);
  }

  window.addEventListener('message', (event) => {
    if (event.origin !== origin || event.source !== frame()?.contentWindow) return;
    const data = event.data?.giscus;
    if (!data || state === 'failed') return;
    if (typeof data.error === 'string') {
      if (data.error.includes('Discussion not found')) ready();
      else if (!/Bad credentials|Invalid state value|State has expired/.test(data.error)) failed();
    } else if (typeof data.resizeHeight === 'number' && data.resizeHeight > 0) {
      ready();
    }
  });
  new MutationObserver(showTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  button.hidden = false;
  button.addEventListener('click', load);
  if (new URLSearchParams(location.search).has('giscus')) {
    panel.scrollIntoView();
    load();
  }
}

setupCopyLink();
setupReadingProgress();
setupDiscussion();
