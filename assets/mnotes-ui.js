/* M Notes Shared Apple UI Enhancer: Instant Light/Dark + Aa Size + Mobile Nav */
(function () {
  const THEME_KEY = 'mnotes_theme_v1';
  const FONT_KEY = 'mnotes_font_v1';
  const SIZES = [15, 17, 19];
  const SIZE_LABELS = ['A−', 'Aa', 'A+'];

  // Apply saved theme immediately (default: crisp Apple Light? Keep dark default w/ 1-tap Light!)
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  let fontIdx = parseInt(localStorage.getItem(FONT_KEY) || '1', 10);
  if (isNaN(fontIdx) || fontIdx < 0 || fontIdx > 2) fontIdx = 1;
  document.documentElement.style.setProperty('--mn-reading-size', SIZES[fontIdx] + 'px');

  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    const btn = document.getElementById('mn-theme-btn');
    if (btn) btn.textContent = t === 'light' ? '🌙' : '☀️';
  }
  function cycleFont() {
    fontIdx = (fontIdx + 1) % SIZES.length;
    localStorage.setItem(FONT_KEY, String(fontIdx));
    document.documentElement.style.setProperty('--mn-reading-size', SIZES[fontIdx] + 'px');
    const btn = document.getElementById('mn-font-btn');
    if (btn) btn.textContent = SIZE_LABELS[fontIdx];
  }

  function init() {
    const path = location.pathname;
    const links = [
      { key: 'home', label: 'Home', ico: '🏠', href: '/' },
      { key: 'ca', label: 'CA', ico: '📰', href: '/bpsc/' },
      { key: 'bio', label: 'Bio', ico: '🧬', href: '/bpsc-biology/' },
      { key: 'chem', label: 'Chem', ico: '⚗️', href: '/chemistry/' },
      { key: 'mh', label: 'History', ico: '🏛️', href: '/modern-history/' },
      { key: 'pol', label: 'Polity', ico: '⚖️', href: '/upsc/polity-static/' },
      { key: 'wm', label: 'War Mode', ico: '⚡', href: '/war-mode/' },
      { key: 'qb', label: 'Q-Bank', ico: '📝', href: '/question-bank/' }
    ];
    function isActive(l) {
      if (l.key === 'home') return path === '/' || path === '/index.html';
      return path.startsWith(l.href);
    }

    // 1. Add compact Theme + Font buttons to header
    const headerRow = document.querySelector('header > div');
    if (headerRow && !document.getElementById('mn-theme-btn')) {
      const wrap = document.createElement('div');
      wrap.className = 'mn-controls';
      wrap.innerHTML = `
        <button id="mn-font-btn" type="button" class="mn-ctrl-btn" title="Reading text size" aria-label="Change text size">${SIZE_LABELS[fontIdx]}</button>
        <button id="mn-theme-btn" type="button" class="mn-ctrl-btn" title="Switch Light / Dark mode" aria-label="Switch theme">${savedTheme === 'light' ? '🌙' : '☀️'}</button>
      `;
      headerRow.appendChild(wrap);
      document.getElementById('mn-theme-btn').addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        setTheme(cur === 'light' ? 'dark' : 'light');
      });
      document.getElementById('mn-font-btn').addEventListener('click', cycleFont);
    }

    // 2. Inject Mobile-only swipeable Subject Strip right below <header>
    const header = document.querySelector('header');
    if (header && !document.querySelector('.mn-mobile-strip')) {
      const strip = document.createElement('div');
      strip.className = 'mn-mobile-strip';
      strip.setAttribute('aria-label', 'Switch subject');
      strip.innerHTML = links.map(l =>
        `<a href="${l.href}" class="mn-strip-pill ${isActive(l) ? 'active' : ''}">${l.ico} ${l.label}</a>`
      ).join('');
      header.insertAdjacentElement('afterend', strip);
    }

    // 3. Inject fixed thumb-friendly Mobile Bottom Navigation Bar (6 core routes)
    if (!document.querySelector('.mn-bottom-nav')) {
      const bLinks = links.filter(l => l.key !== 'wm' && l.key !== 'chem'); // War Mode stays 1 tap in top pill strip!
      const bnav = document.createElement('nav');
      bnav.className = 'mn-bottom-nav';
      bnav.setAttribute('aria-label', 'Mobile navigation');
      bnav.innerHTML = bLinks.map(l =>
        `<a href="${l.href}" class="mn-bnav-item ${isActive(l) ? 'active' : ''}"><span class="mn-ico">${l.ico}</span><span>${l.label}</span></a>`
      ).join('');
      document.body.appendChild(bnav);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
