/* Cleenico landing page: navbar pill on scroll, phone menu, reveal on load/scroll. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  /* ---- Footer year: always the current year ---- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---- Top stripe marquee (phones): the text starts at the centre of the screen and moves left,
     at the same speed as the loop. The loop moves one item in 28s (CSS), so the half-screen entry takes (width / 2) / (item / 28) seconds. ---- */
  const stripTrack = document.querySelector('.topstrip-track');
  if (stripTrack) {
    const item = stripTrack.firstElementChild.offsetWidth;
    if (item) stripTrack.style.setProperty('--strip-enter', `${(window.innerWidth / 2 / (item / 28)).toFixed(2)}s`);
  }

  /* ---- Navbar: turns into a floating pill once the page scrolls ---- */
  const nav = document.querySelector('[data-nav]');
  // Two thresholds, so the bar doesn't flicker when the page rests right at the edge
  const solid = document.body.classList.contains('nav-solid'); // pages without a dark top band keep the white pill
  const onScroll = () => {
    if (solid) { nav.classList.add('is-scrolled'); return; }
    const y = window.scrollY, on = nav.classList.contains('is-scrolled');
    if (!on && y > 32) nav.classList.add('is-scrolled');
    else if (on && y < 8) nav.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Phone menu ---- */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
  window.matchMedia('(min-width: 941px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---- Dropdown menus (Platforms): open on hover or click, close on Escape / click outside ---- */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.querySelectorAll('[data-dropdown]').forEach((dd) => {
    const trigger = dd.querySelector('.menu-trigger');
    let timer;
    const set = (open) => {
      clearTimeout(timer);
      dd.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    };
    trigger.addEventListener('click', () => set(!dd.classList.contains('is-open')));
    if (canHover) {
      dd.addEventListener('mouseenter', () => set(true));
      dd.addEventListener('mouseleave', () => { timer = setTimeout(() => set(false), 140); });
    }
    dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) set(false); });
    dd.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dd.classList.contains('is-open')) { set(false); trigger.focus(); } });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) set(false); });
  });

  /* ---- Contact form: checks name + phone, then posts to data-endpoint (not set yet) ---- */
  const form = document.querySelector('[data-contact]');
  if (form) {
    const note = form.querySelector('[data-contact-note]');
    form.addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.elements.name, phone = form.elements.phone;
      const digits = phone.value.replace(/\D/g, '');
      name.toggleAttribute('aria-invalid', !name.value.trim());
      phone.toggleAttribute('aria-invalid', digits.length < 10);
      if (!name.value.trim() || digits.length < 10) { note.textContent = 'Please add your name and a 10-digit phone number.'; return; }
      const endpoint = form.dataset.endpoint;
      if (!endpoint) { note.textContent = 'The form is not connected yet.'; return; }
      note.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        note.textContent = 'Thank you. We’ll be in touch soon.';
      } catch {
        note.textContent = 'Could not send. Please try again.';
      }
    });
  }

  /* ---- FAQ: smooth open / close (height animation; instant with reduced motion) ---- */
  document.querySelectorAll('.faq details').forEach((d) => {
    const summary = d.querySelector('summary');
    let anim = null;
    summary.addEventListener('click', (e) => {
      if (reduce || !d.animate) return;
      e.preventDefault();
      const closing = d.open && !d.classList.contains('is-closing');
      const from = d.offsetHeight;
      if (anim) anim.cancel();
      let to;
      if (closing) {
        d.classList.add('is-closing');
        to = summary.offsetHeight;
      } else {
        d.classList.remove('is-closing');
        d.open = true;
        to = d.offsetHeight;
      }
      anim = d.animate({ height: [`${from}px`, `${to}px`] }, { duration: closing ? 360 : 440, easing: 'cubic-bezier(.2, .8, .2, 1)' });
      anim.onfinish = () => {
        if (closing) { d.open = false; d.classList.remove('is-closing'); }
        anim = null;
      };
    });
  });

  /* ---- Download page: version, date, sizes and file names come from /releases/latest.json ---- */
  if (document.querySelector('[data-rel]')) {
    fetch('/releases/latest.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((rel) => {
        if (!rel || !rel.files) return;
        const set = (key, fn) => document.querySelectorAll(`[data-rel="${key}"]`).forEach(fn);
        set('version', (el) => { el.textContent = rel.version; });
        set('date', (el) => { el.textContent = rel.date; });
        Object.entries(rel.files).forEach(([k, f]) => {
          set(`${k}-size`, (el) => { el.textContent = f.size; });
          set(`${k}-href`, (el) => { el.href = `/releases/${encodeURIComponent(f.name)}`; });
        });
      })
      .catch(() => {}); // keep the values written in the page
  }

  /* ---- Copy buttons (download page checksums) ---- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); } catch { return; }
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('is-copied'); }, 1600);
    });
  });

  /* ---- Cookie consent (Google Consent Mode v2) ----
     The Google tag (GTM-P4BJJ2DL) is in every page's <head> with analytics and ads "denied" by default,
     so Google sets no cookies. Accept switches analytics_storage to "granted"; ads always stay denied.
     The choice is kept in localStorage ('granted' | 'denied'); the <head> script reads it on the next page. */
  const CONSENT_KEY = 'cleenico-consent';
  const getConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch { return null; } };
  const setConsent = (v) => { try { localStorage.setItem(CONSENT_KEY, v); } catch { /* private mode: ask again next time */ } };
  const gtag = (...args) => { if (typeof window.gtag === 'function') window.gtag(...args); };
  const dropAnalyticsCookies = () => {
    const host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga|^_gid|^_gat/.test(n)).forEach((n) => {
      [host, `.${host}`, ''].forEach((d) => { document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`; });
    });
  };

  let banner = null;
  const hideBanner = () => {
    if (!banner) return;
    const b = banner;
    banner = null;
    b.classList.remove('is-in');
    setTimeout(() => b.remove(), reduce ? 0 : 320);
  };
  const choose = (v) => {
    setConsent(v);
    gtag('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied' });
    if (v !== 'granted') dropAnalyticsCookies();
    hideBanner();
  };
  const showBanner = () => {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML = '<p class="consent-title">Cookies on this website</p>'
      + '<p class="consent-text">We use Google Analytics cookies to see how visitors use this website, only if you allow it. '
      + 'No ads, and the Cleenico app has no trackers. <a href="/privacy#cookies">Privacy Policy</a></p>'
      + '<div class="consent-actions">'
      + '<button type="button" class="btn btn-sm btn-line" data-consent="denied">Decline</button>'
      + '<button type="button" class="btn btn-sm btn-dark" data-consent="granted">Accept</button>'
      + '</div>';
    banner.addEventListener('click', (e) => { const b = e.target.closest('[data-consent]'); if (b) choose(b.dataset.consent); });
    document.body.append(banner);
    requestAnimationFrame(() => requestAnimationFrame(() => banner && banner.classList.add('is-in')));
  };

  const consent = getConsent();
  if (consent !== 'granted' && consent !== 'denied') setTimeout(showBanner, 800);
  // "Cookie Settings" links (footer, privacy policy) bring the notice back
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-cookie-settings]')) return;
    e.preventDefault();
    showBanner();
    banner.querySelector(`[data-consent="${getConsent() === 'granted' ? 'granted' : 'denied'}"]`).focus({ preventScroll: true });
  });

  /* ---- Screenshots page: click a picture to see it larger (native <dialog>; Esc, ×, or a click outside closes) ---- */
  const zoom = document.querySelector('[data-zoom-dialog]');
  if (zoom && zoom.showModal) {
    const zImg = zoom.querySelector('img'), zCap = zoom.querySelector('.zoom-cap');
    document.querySelectorAll('[data-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const img = btn.querySelector('img'), fig = btn.closest('figure');
        zImg.src = img.currentSrc || img.src;
        zImg.alt = img.alt;
        zImg.classList.toggle('is-bare', fig.classList.contains('is-bare'));
        zCap.textContent = fig.querySelector('h3')?.textContent || '';
        zoom.showModal();
      });
    });
    zoom.addEventListener('click', (e) => { if (e.target === zoom || e.target === zImg) zoom.close(); });
  }

  /* ---- Reveal on load / scroll ---- */
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  }
})();
