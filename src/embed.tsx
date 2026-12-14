/**
 * Natal Chart Calculator — in-page loader.
 * Usage: <div class="natal-chart" data-lang="en"></div>
 *        <script src="dist/natal-chart.js"></script>
 * data-lang="en" | "tr". data-credit="off" hides the credit line.
 * The app runs inside a shadow DOM so it does not clash with the host page styles.
 */
import { createRoot } from 'react-dom/client';
import App from './App';
import css from './index.css?inline';

const CREDIT = {
  tr: { text: 'Doğum Haritası Hesaplama: Tabirly', href: 'https://tabirly.com/astroloji/dogum-haritasi-hesaplama/' },
  en: { text: 'Natal Chart Calculator by Tabirly', href: 'https://tabirly.com/en/astrology/natal-chart-calculator/' },
};

const HOST_CSS = `
:host{all:initial;display:block;font-family:var(--font-sans);font-size:16px;line-height:1.6;color:var(--text-primary);text-align:left;-webkit-font-smoothing:antialiased}
:host *,:host *::before,:host *::after{box-sizing:border-box}
.tb-astro-root{background:transparent}
.nc-credit{margin:8px 0 0;font-size:13px;text-align:center}
.nc-credit a{color:var(--text-muted)}
`;

function ensureDocumentAssets(cssText: string) {
  // @property kuralları shadow DOM içinde çalışmadığı için belgenin başına taşınır
  if (!document.getElementById('tabirly-astro-props')) {
    const props = cssText.match(/@property[^{]+\{[^}]*\}/g);
    if (props?.length) {
      const s = document.createElement('style');
      s.id = 'tabirly-astro-props';
      s.textContent = props.join('\n');
      document.head.appendChild(s);
    }
  }
}

function mount(host: HTMLElement) {
  if (host.dataset.tbMounted) return;
  host.dataset.tbMounted = '1';
  const lang = host.dataset.lang === 'en' ? 'en' : 'tr';
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = css + HOST_CSS;
  shadow.appendChild(style);
  const container = document.createElement('div');
  container.className = 'tb-astro-root';
  shadow.appendChild(container);
  createRoot(container).render(<App initialLang={lang} inline />);
  if (host.dataset.credit !== 'off') {
    const p = document.createElement('p');
    p.className = 'nc-credit';
    const a = document.createElement('a');
    a.href = CREDIT[lang].href;
    a.textContent = CREDIT[lang].text;
    a.target = '_blank';
    a.rel = 'nofollow noopener';
    p.appendChild(a);
    shadow.appendChild(p);
  }
}

function init() {
  ensureDocumentAssets(css);
  document.querySelectorAll<HTMLElement>('.natal-chart').forEach(mount);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
