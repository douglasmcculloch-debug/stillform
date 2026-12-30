(function () {
  'use strict';

  const PALETTES = [
    { id: 'studio', name: 'Sunlit Studio', swatch: '#cfbda5' },
    { id: 'sage', name: 'Sage Mat', swatch: '#9db49a' },
    { id: 'mist', name: 'Nordic Mist', swatch: '#9ec2cd' },
    { id: 'clay', name: 'Warm Clay', swatch: '#c9a390' },
    { id: 'slate', name: 'Calm Slate', swatch: '#97afc7' },
    { id: 'mono', name: 'Stone Mono', swatch: '#7a7a74' }
  ];

  const PALETTE_KEY = 'stillform_palette';
  const THEME_KEY = 'stillform_theme';
  const validIds = new Set(PALETTES.map((p) => p.id));

  function getSavedPalette() {
    try {
      const p = localStorage.getItem(PALETTE_KEY);
      return validIds.has(p) ? p : 'studio';
    } catch (e) {
      return 'studio';
    }
  }

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyPalette(id) {
    const p = validIds.has(id) ? id : 'studio';
    document.documentElement.dataset.palette = p;
    if (document.body) document.body.removeAttribute('data-palette');
    try { localStorage.setItem(PALETTE_KEY, p); } catch (e) {}
    document.querySelectorAll('.ed-palette-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.palette === p);
    });
  }

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (document.body) document.body.classList.toggle('theme-dark', isDark);
    try { localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light'); } catch (e) {}
    const btn = document.getElementById('edThemeToggleBtn');
    if (btn) btn.textContent = isDark ? 'Daylight' : 'Evening';
  }

  function mountBar() {
    if (document.getElementById('edUtilityStrip')) return;

    const bar = document.createElement('div');
    bar.id = 'edUtilityStrip';
    bar.className = 'ed-utility-strip';
    bar.innerHTML = `
      <div class="ed-utility-inner">
        <div class="ed-utility-left">
          <span class="ed-utility-label">StillForm · Sunlit Movement Studio</span>
          <span class="ed-utility-zone" id="edUtilityQuote">Move with calm intention · Breathe · Build steady strength</span>
        </div>
        <div class="ed-utility-controls">
          <div class="ed-palette-swatches" aria-label="Color palette">
            ${PALETTES.map(
              (p) =>
                `<button type="button" class="ed-palette-swatch" data-palette="${p.id}" style="--sw:${p.swatch}" title="${p.name}" aria-label="${p.name}"></button>`
            ).join('')}
          </div>
          <span class="ed-utility-sep"></span>
          <button type="button" class="ed-utility-btn" id="edBreatheBtn">Breathe Timer</button>
          <span class="ed-utility-sep"></span>
          <button type="button" class="ed-utility-btn" id="edBackupBtn">Backup</button>
          <span class="ed-utility-sep"></span>
          <button type="button" class="ed-utility-btn" id="edThemeToggleBtn">Evening</button>
        </div>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    bar.querySelectorAll('.ed-palette-swatch').forEach((btn) => {
      btn.addEventListener('click', () => applyPalette(btn.dataset.palette));
    });

    document.getElementById('edThemeToggleBtn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });

    document.getElementById('edBreatheBtn').addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('stillform:open-timer'));
    });

    document.getElementById('edBackupBtn').addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('stillform:open-backup'));
    });

    applyPalette(getSavedPalette());
    applyTheme(getSavedTheme());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBar);
  } else {
    mountBar();
  }
})();
