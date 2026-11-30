function setupTheme() {
  const controls = document.querySelectorAll('[data-toggle-theme]');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try {
    preference = localStorage.getItem('cisco-theme');
  } catch {
    // The theme still works when browser storage is unavailable.
  }
  if (preference !== 'dark' && preference !== 'light') preference = null;

  function renderTheme() {
    const theme = preference ?? (systemTheme.matches ? 'dark' : 'light');
    const label = theme === 'dark' ? '切换到浅色模式' : '切换到深色模式';
    document.documentElement.dataset.theme = theme;
    controls.forEach((control) => {
      control.setAttribute('aria-label', label);
      control.title = label;
    });
  }

  controls.forEach((control) => control.addEventListener('click', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('cisco-theme', preference);
    } catch {
      // Keep the preference for the current page.
    }
    renderTheme();
  }));
  systemTheme.addEventListener('change', renderTheme);
  renderTheme();
}

function setupFilters() {
  const filters = document.querySelectorAll('[data-filter]');
  const posts = document.querySelectorAll('[data-post-category]');
  const status = document.getElementById('filter-status');
  filters.forEach((filter) => filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    let visible = 0;
    posts.forEach((post) => {
      post.hidden = category !== 'all' && post.dataset.postCategory !== category;
      if (!post.hidden) visible += 1;
    });
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button === filter)));
    if (status) {
      status.classList.toggle('visually-hidden', visible > 0);
      status.textContent = visible ? `显示 ${visible} 篇文章` : '最近发布中没有这个分类的文章。';
    }
  }));
}

function searchable(text) {
  return text.normalize('NFKC').toLowerCase().trim();
}

function setupSearch() {
  const dialog = document.getElementById('search-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const status = document.getElementById('search-status');
  if (!input || !results || !status) return;

  let index;
  let pending;
  let opener;

  function renderResults() {
    if (!index) return;
    const query = searchable(input.value);
    const words = query.split(/\s+/);
    const matches = query ? index.filter(({ searchText }) => words.every((word) => searchText.includes(word))) : index;
    const shown = matches.slice(0, 8);
    results.replaceChildren();

    shown.forEach(({ title, description, url, date }) => {
      const item = document.createElement('li');
      item.className = 'search-result';
      const link = document.createElement('a');
      link.href = url;

      const heading = document.createElement('span');
      heading.className = 'search-result-title';
      heading.textContent = title;
      link.append(heading);

      if (date) {
        const metadata = document.createElement('time');
        metadata.className = 'search-result-meta';
        metadata.dateTime = date;
        metadata.textContent = date;
        link.append(metadata);
      }
      if (description) {
        const summary = document.createElement('span');
        summary.className = 'search-result-description';
        summary.textContent = description;
        link.append(summary);
      }

      item.append(link);
      results.append(item);
    });

    if (!matches.length) {
      status.textContent = query ? '没有找到相关文章。' : '暂时没有可搜索的文章。';
    } else if (!query) {
      status.textContent = '最近发布';
    } else {
      status.textContent = matches.length > shown.length
        ? `找到 ${matches.length} 篇文章，显示前 ${shown.length} 篇。`
        : `找到 ${matches.length} 篇文章。`;
    }
  }

  async function loadIndex() {
    status.textContent = '正在加载文章索引…';
    try {
      const response = await fetch('/search.json');
      if (!response.ok) throw new Error('Search index unavailable');
      const entries = await response.json();
      index = entries.flatMap((entry) => {
        if (!entry || typeof entry.title !== 'string' || typeof entry.url !== 'string') return [];
        const url = new URL(entry.url, window.location.href);
        if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return [];
        const tags = Array.isArray(entry.tags) ? entry.tags : [];
        const searchText = searchable([entry.title, entry.description, entry.date, entry.category, entry.category_label, ...tags].join(' '));
        return [{ ...entry, url: url.href, searchText }];
      });
      renderResults();
    } catch {
      status.textContent = '暂时无法加载搜索。可以从文章归档浏览。';
    } finally {
      pending = null;
    }
  }

  function openSearch(trigger) {
    if (dialog.open) return;
    opener = trigger;
    dialog.showModal();
    input.focus();
    input.select();
    if (index) renderResults();
    else if (!pending) pending = loadIndex();
  }

  document.querySelectorAll('[data-open-search]').forEach((button) => {
    button.addEventListener('click', () => openSearch(button));
  });
  dialog.querySelectorAll('[data-close-search]').forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('close', () => opener?.focus());
  input.addEventListener('input', renderResults);
  input.form?.addEventListener('submit', (event) => {
    event.preventDefault();
    results.querySelector('a')?.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.repeat || event.altKey || event.shiftKey) return;
    if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))) return;
    event.preventDefault();
    openSearch(document.activeElement);
  });
}

setupTheme();
setupFilters();
setupSearch();
