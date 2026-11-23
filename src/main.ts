// This file handles the small interactive parts of the website.
// ALL page text, images, cards, and exhibit layouts live in index.html.
import './style.css';

// 1. Switch between the HTML pages when someone clicks a gallery link.
function showPage() {
  const path = window.location.hash.slice(1);
  const name = path.startsWith('/exhibit/') ? path.replace('/exhibit/', '')
    : path === '/collection' ? 'collection'
    : path === '/about' ? 'about' : 'home';
  const page = document.querySelector<HTMLElement>(`main[data-page="${name}"]`);
  const current = page ? name : 'home';

  document.querySelectorAll<HTMLElement>('main[data-page]').forEach((section) => {
    section.hidden = section.dataset.page !== current;
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((link) => {
    const active = link.dataset.nav === current;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  const heading = document.querySelector<HTMLElement>(`main[data-page="${current}"] h1`);
  document.title = `${heading?.textContent?.trim() || 'The Unseen Gallery'} | The Unseen Gallery`;
  document.querySelector('#navigation')?.classList.remove('open');
  document.querySelector('#mobile-menu')?.setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);
showPage();

// 2. Open and close the mobile menu.
const menu = document.querySelector<HTMLButtonElement>('#mobile-menu');
menu?.addEventListener('click', () => {
  const opened = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!opened));
  document.querySelector('#navigation')?.classList.toggle('open', !opened);
});
document.querySelector('.skip-link')?.addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector<HTMLElement>('#main-content')?.focus();
});

// 3. Filter the collection by the data-kind written on each HTML card.
document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visible = 0;
    document.querySelectorAll<HTMLElement>('.listing-grid .exhibit-card').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.kind !== filter;
      if (!card.hidden) visible++;
    });
    document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((other) => {
      const selected = other === button;
      other.classList.toggle('selected', selected);
      other.setAttribute('aria-pressed', String(selected));
    });
    const count = document.querySelector('#exhibit-count');
    if (count) count.textContent = `${visible} ${visible === 1 ? 'EXHIBIT' : 'EXHIBITS'}`;
  });
});

// 4–6. Each full exhibit uses the HTML controls inside its own <main>.
// To make another interactive exhibit, copy the Annabel Lee HTML and change
// data-page and data-exhibit. No extra TypeScript is needed.
document.querySelectorAll<HTMLElement>('main[data-exhibit]').forEach((exhibit) => {
  const exhibitId = exhibit.dataset.exhibit;
  const notes = exhibit.querySelector<HTMLTextAreaElement>('[data-reflection-input]');
  const saveStatus = exhibit.querySelector('[data-save-status]');
  const notesKey = `unseen-gallery:notes:${exhibitId}`;

  // Save the visitor's writing on THEIR device only.
  try { if (notes) notes.value = localStorage.getItem(notesKey) || ''; }
  catch { /* Browser storage may be disabled. */ }
  notes?.addEventListener('input', () => {
    try {
      localStorage.setItem(notesKey, notes.value);
      if (saveStatus) saveStatus.textContent = 'Saved only in this browser.';
    } catch {
      if (saveStatus) saveStatus.textContent = 'Storage unavailable. Copy your writing to save it.';
    }
  });
  exhibit.querySelector('[data-clear-notes]')?.addEventListener('click', () => {
    if (notes) { notes.value = ''; notes.focus(); }
    try { localStorage.removeItem(notesKey); } catch { /* Ignore browser limitations. */ }
    if (saveStatus) saveStatus.textContent = 'Writing cleared.';
  });

  // Only reveal the artist's interpretation after a button click.
  const revealButton = exhibit.querySelector<HTMLButtonElement>('[data-reveal-button]');
  const revealPanel = exhibit.querySelector<HTMLElement>('[data-reveal-panel]');
  revealButton?.addEventListener('click', () => {
    if (!revealPanel) return;
    revealPanel.hidden = !revealPanel.hidden;
    const opened = !revealPanel.hidden;
    revealButton.setAttribute('aria-expanded', String(opened));
    revealButton.textContent = opened ? 'Hide my interpretation ◉' : 'Reveal my interpretation ◉';
    if (opened) revealPanel.scrollIntoView({ behavior: 'auto', block: 'start' });
  });

  // Optional drawing canvas: mouse, touch, and stylus.
  const canvas = exhibit.querySelector<HTMLCanvasElement>('[data-sketch-canvas]');
  const pen = canvas?.getContext('2d');
  if (!canvas || !pen) return;
  let drawing = false;
  const clear = () => {
    pen.fillStyle = '#f3efe7';
    pen.fillRect(0, 0, canvas.width, canvas.height);
  };
  const point = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
    };
  };
  clear();
  canvas.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    const { x, y } = point(event);
    pen.lineWidth = 3.5;
    pen.strokeStyle = '#23383c';
    pen.lineCap = 'round';
    pen.lineJoin = 'round';
    pen.beginPath();
    pen.moveTo(x, y);
    pen.lineTo(x + .1, y + .1);
    pen.stroke();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!drawing) return;
    const { x, y } = point(event);
    pen.lineTo(x, y);
    pen.stroke();
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((name) => {
    canvas.addEventListener(name, () => { drawing = false; });
  });
  exhibit.querySelector('[data-clear-canvas]')?.addEventListener('click', clear);
  exhibit.querySelector('[data-save-canvas]')?.addEventListener('click', () => {
    const download = document.createElement('a');
    download.href = canvas.toDataURL('image/png');
    download.download = `my-${exhibitId}-interpretation.png`;
    download.click();
  });
});
