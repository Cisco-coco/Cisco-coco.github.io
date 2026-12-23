(() => {
  const control = document.querySelector('.season-control');
  const main = document.querySelector('main');
  if (!control || !main || !CSS.supports('translate', '0 1px')) return;

  const trigger = control.querySelector('.season-trigger');
  const panel = document.getElementById('season-panel');
  const status = panel.querySelector('.season-status');
  const buttons = [...panel.querySelectorAll('[data-season]')];
  const choices = new Map(buttons.map(button => [button.dataset.season, button]));
  const cover = main.querySelector('.cover');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'cisco-season';
  const random = (min, max) => min + Math.random() * (max - min);
  const profiles = {
    // Density per million pixels, size range and falling speed (px/s).
    spring: { density: 76, size: [10, 21], speed: [28, 62] },
    summer: { density: 320, size: [13, 30], speed: [450, 810] },
    autumn: { density: 58, size: [14, 26], speed: [35, 74] },
    winter: { density: 225, size: [2, 6], speed: [21, 56] },
  };
  let mode = 'auto';
  let effect;
  let coverVisible = true;

  function createField(position) {
    const field = document.createElement('div');
    field.className = 'season-field season-' + position;
    field.setAttribute('aria-hidden', 'true');
    if (position === 'cover') cover.querySelector('img').after(field);
    else document.body.append(field);
    return field;
  }

  const sides = [createField('left'), createField('right')];
  const photo = cover ? createField('cover') : null;

  function populate(field, width, height) {
    const previous = field.dataset.effect;
    const travel = height + 64;
    field.style.setProperty('--travel', travel + 'px');
    if (previous === effect && field.dataset.width === String(width) &&
        Math.abs(Number(field.dataset.height) - height) < 100) return;
    field.dataset.width = width;
    field.dataset.height = height;
    field.dataset.effect = effect;
    if (previous) field.classList.remove(previous);
    field.classList.add(effect);
    if (effect === 'off' || width <= 0 || height <= 0) {
      field.replaceChildren();
      return;
    }

    const { density, size, speed } = profiles[effect];
    const rain = effect === 'summer';
    const snow = effect === 'winter';
    const overPhoto = field === photo;
    const narrow = width < 65;
    const area = Math.max(width, 42) * height;
    const count = Math.min(rain ? 135 : 92, Math.ceil(area * density / 1e6));
    const slant = Math.min(width * .8, travel * .176);
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const crystal = snow && i % 6 === 0;
      const particle = crystal
        ? choices.get('winter').querySelector('svg').cloneNode(true)
        : document.createElement('span');
      const depth = random(.05, 1);
      const diameter = crystal ? random(9, 17) : size[0] + depth * (size[1] - size[0]);
      const seconds = travel / (speed[0] + depth * (speed[1] - speed[0]));
      const drift = rain ? -slant : random(-.13, .13) * Math.min(width, 360);
      const alpha = rain ? .18 + depth * .36 : .4 + depth * .48;
      const style = particle.style;
      style.left = (rain ? random(0, width + slant) : random(.06, .94) * width) + 'px';
      style.setProperty('--size', diameter * (narrow && !rain ? .68 : 1) + 'px');
      style.setProperty('--time', seconds + 's');
      style.setProperty('--delay', -seconds * (i + Math.random()) / count + 's');
      style.setProperty('--drift', drift + 'px');
      style.setProperty('--alpha', alpha * (overPhoto ? 1 : .85));
      if (rain) {
        style.transform = 'rotate(' + Math.atan(slant / travel) + 'rad)';
      } else {
        style.setProperty('--sway', Math.min(width * .15, random(10, 44)) + 'px');
        style.setProperty('--period', random(3, 7) + 's');
        style.marginLeft = -diameter * (narrow ? .34 : .5) + 'px';
        if (i % 2) style.animationDirection = snow ? 'normal, alternate-reverse' : 'normal, reverse';
      }
      fragment.append(particle);
    }
    field.replaceChildren(fragment);
  }

  function layout() {
    const gutter = Math.floor(main.getBoundingClientRect().left);
    const width = cover?.clientWidth;
    const height = cover?.clientHeight;
    for (const field of sides) {
      field.style.width = gutter + 'px';
      populate(field, gutter, window.innerHeight);
    }
    if (photo) populate(photo, width, height);
  }

  function pause() {
    for (const field of sides) field.classList.toggle('paused', document.hidden);
    photo?.classList.toggle('paused', document.hidden || !coverVisible);
  }

  function render() {
    // December, January and February form the first group.
    const season = ['winter', 'spring', 'summer', 'autumn'][Math.floor((new Date().getMonth() + 1) % 12 / 3)];
    const automatic = mode === 'auto';
    effect = automatic ? (reduced.matches ? 'off' : season) : mode;
    const current = choices.get(effect);
    const label = effect === 'off'
      ? (automatic ? '系统已减少动效' : '已关闭')
      : (automatic ? '自动 · ' : '') + current.textContent.trim();
    status.textContent = label;
    trigger.title = '季节特效：' + label;
    trigger.setAttribute('aria-label', trigger.title);
    trigger.replaceChildren(current.querySelector('svg').cloneNode(true));
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.season === mode));
    }
    layout();
    pause();
  }

  function setOpen(open) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  trigger.addEventListener('click', () => setOpen(panel.hidden));
  for (const button of buttons) {
    button.addEventListener('click', () => {
      mode = button.dataset.season;
      try { localStorage.setItem(key, mode); } catch { /* Use this page only. */ }
      render();
      setOpen(false);
      trigger.focus();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      setOpen(false);
      trigger.focus();
    }
  });
  function dismiss(event) {
    if (!panel.hidden && !control.contains(event.target)) setOpen(false);
  }
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);

  function restore() {
    try {
      const stored = localStorage.getItem(key);
      mode = choices.has(stored) ? stored : 'auto';
    } catch { /* Keep the in-memory preference. */ }
    render();
  }

  if (photo && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      coverVisible = entry.isIntersecting;
      pause();
    });
    observer.observe(cover);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else render();
  });
  window.addEventListener('resize', layout);
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) restore(); });
  reduced.addEventListener('change', render);
  control.hidden = false;
  restore();
})();
