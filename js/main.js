// ==========================================================================
// Works: load projects from data/projects.json, render cards, filter them,
// and open a detail dialog. Mascot blink on touch is at the bottom.
// ==========================================================================

// --- 1. Settings and page elements ----------------------------------------

// The order of this object is the order of the filter buttons.
const CATEGORY_LABELS = {
  design: 'Design',
  game: 'Game',
  '3d': '3D',
  video: 'Video',
  sound: 'Sound',
  code: 'Code',
};

const LINK_LABELS = {
  youtube: 'Watch on YouTube',
  github: 'View on GitHub',
};

const grid = document.querySelector('#works-grid');
const filters = document.querySelector('.filters');
const message = document.querySelector('#works-message');
const dialog = document.querySelector('#project-dialog');
const dialogBody = document.querySelector('#dialog-body');
const dialogFile = document.querySelector('#dialog-file');

let projects = [];   // filled once the JSON has loaded
let lastOpener = null; // the card button that opened the dialog

// --- 2. Small helper --------------------------------------------------------

// Creates an element with an optional class and text.
// textContent shows text as text, never as HTML.
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// --- 3. Load the data -------------------------------------------------------

async function loadProjects() {
  try {
    const response = await fetch('data/projects.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const allProjects = await response.json();
    projects = allProjects.filter(isReady);
    renderFilters();
    renderCards();
  } catch (error) {
    console.error('Could not load projects:', error);
    showMessage('Projects could not be loaded right now. Please refresh the page or try again later.');
  }
}

// A card goes on the page only when it is published and has a cover image.
// Unfinished cards can stay in the JSON without showing up.
function isReady(project) {
  return project.published === true && Boolean(project.cover);
}

function showMessage(text) {
  message.textContent = text;
  message.hidden = false;
}

function hideMessage() {
  message.hidden = true;
}

// --- 4. Cards ---------------------------------------------------------------

function renderCards() {
  const cards = projects.map((project, index) => createCard(project, index));
  grid.replaceChildren(...cards);
  if (projects.length === 0) {
    showMessage('New projects are on the way.');
  }
}

function createCard(project, index) {
  const item = createElement('li', 'card');
  item.dataset.category = project.category;

  item.append(createCover(project));

  const body = createElement('div', 'card-body');
  body.append(createMeta(project));

  // The title is a real <button>: it is focusable, works with Enter and Space,
  // and screen readers announce it as something you can press.
  const heading = createElement('h3', 'card-title');
  const button = createElement('button', 'card-button', project.title);
  button.type = 'button';
  button.dataset.index = index;
  heading.append(button);
  body.append(heading);

  body.append(createElement('p', 'card-summary', project.summary));
  item.append(body);
  return item;
}

// Category tag, year (if known) and an honest status label ("concept") if there is one.
function createMeta(project) {
  const meta = createElement('p', 'meta');
  meta.append(createElement('span', 'tag', CATEGORY_LABELS[project.category] || project.category));
  if (project.year) {
    meta.append(createElement('span', 'meta-year', String(project.year)));
  }
  if (project.status) {
    meta.append(createElement('span', 'tag tag-status', project.status));
  }
  return meta;
}

// Shown next to an AI-assisted item in the detail view.
function createAiNote() {
  return createElement('p', 'ai-note', 'AI-assisted · art direction by me');
}

// Real cover image if the project has one, otherwise a styled placeholder.
// If the image file fails to load, the placeholder takes its place.
function createCover(project) {
  const cover = createElement('div', `cover cover-${project.category}`);
  if (project.pixelArt) cover.classList.add('is-pixel-art');

  if (project.cover) {
    const image = createElement('img');
    image.src = project.cover;
    image.alt = `${project.title} cover`;
    image.loading = 'lazy';
    image.addEventListener('error', () => image.replaceWith(createPlaceholder(project)));
    cover.append(image);
  } else {
    cover.append(createPlaceholder(project));
  }
  return cover;
}

function createPlaceholder(project) {
  const placeholder = createElement('span', 'cover-placeholder',
    CATEGORY_LABELS[project.category] || project.category);
  placeholder.setAttribute('aria-hidden', 'true'); // decorative: the title is right below
  return placeholder;
}

// --- 5. Filters -------------------------------------------------------------

// Builds one button per category that has at least one visible card,
// in the order of CATEGORY_LABELS, with "All" first.
function renderFilters() {
  const usedCategories = new Set(projects.map((project) => project.category));
  const categories = Object.keys(CATEGORY_LABELS).filter((key) => usedCategories.has(key));

  const buttons = [createFilterButton('all', 'All', true)];
  for (const key of categories) {
    buttons.push(createFilterButton(key, CATEGORY_LABELS[key], false));
  }
  filters.replaceChildren(...buttons);

  // No cards, no filters. One category only: "All" and that one still show,
  // so the row is there from the first published card.
  filters.hidden = projects.length === 0;
}

function createFilterButton(filter, label, pressed) {
  const button = createElement('button', 'pill', label);
  button.type = 'button';
  button.dataset.filter = filter;
  button.setAttribute('aria-pressed', String(pressed));
  return button;
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('.pill');
  if (!button) return;

  for (const pill of filters.querySelectorAll('.pill')) {
    pill.setAttribute('aria-pressed', String(pill === button));
  }
  applyFilter(button.dataset.filter);
});

function applyFilter(filter) {
  let visibleCount = 0;
  for (const card of grid.children) {
    const matches = filter === 'all' || card.dataset.category === filter;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  if (projects.length === 0) return; // the load error or empty message stays
  if (visibleCount === 0) {
    showMessage('No projects in this category yet.');
  } else {
    hideMessage();
  }
}

// --- 6. Detail dialog -------------------------------------------------------

// One listener on the grid handles every card, even ones added later.
grid.addEventListener('click', (event) => {
  const button = event.target.closest('.card-button');
  if (!button) return;
  lastOpener = button;
  openProject(projects[Number(button.dataset.index)]);
});

function openProject(project) {
  dialogFile.textContent = `${project.id}.exe`;

  const title = createElement('h2', 'dialog-title', project.title);
  title.id = 'dialog-title';

  const content = [createCover(project), createMeta(project), title];
  content.push(createElement('p', 'dialog-story', project.story));

  const video = createVideo(project.links && project.links.youtube, project.title);
  if (video) content.push(video);

  if (project.items && project.items.length) {
    content.push(...project.items.map((item) => createItem(item, project.pixelArt)));
  }

  if (project.process && project.process.length) {
    content.push(createElement('h3', 'dialog-heading', 'Process'));
    content.push(createProcess(project.process, project.title));
  }

  if (project.tools && project.tools.length) {
    content.push(createElement('h3', 'dialog-heading', 'Tools'));
    const tools = createElement('ul', 'tool-list');
    for (const tool of project.tools) {
      tools.append(createElement('li', 'tag', tool));
    }
    content.push(tools);
  }

  const links = createLinks(project.links);
  if (links) content.push(links);

  if (project.credit) {
    content.push(createElement('p', 'dialog-credit', `Credit: ${project.credit}`));
  }

  dialogBody.replaceChildren(...content);
  dialogBody.scrollTop = 0;
  dialog.showModal();
}

// One sub-project inside a card (e.g. "AI Club" inside "Logo Design"):
// a short title, its own labels, a note and a small image gallery.
function createItem(item, isPixelArt) {
  const section = createElement('section', 'item');

  const head = createElement('div', 'item-head');
  head.append(createElement('h3', 'item-title', item.title));
  if (item.status) head.append(createElement('span', 'tag tag-status', item.status));
  section.append(head);

  if (item.aiAssisted) section.append(createAiNote());
  if (item.note) section.append(createElement('p', 'item-note', item.note));

  if (item.images && item.images.length) {
    const gallery = createElement('div', 'item-gallery');
    if (isPixelArt) gallery.classList.add('is-pixel-art');
    // An image is either a path ("assets/images/x.webp") or { src, alt }
    // when it needs its own description.
    item.images.forEach((entry, i) => {
      const image = createElement('img');
      image.src = typeof entry === 'string' ? entry : entry.src;
      image.alt = (typeof entry === 'object' && entry.alt) || `${item.title}, image ${i + 1}`;
      image.loading = 'lazy';
      gallery.append(image);
    });
    section.append(gallery);
  }
  return section;
}

// Process items can be text steps or image paths ("assets/images/x-step1.webp").
function createProcess(steps, projectTitle) {
  const list = createElement('ol', 'process-list');
  steps.forEach((step, i) => {
    const item = createElement('li');
    if (/\.(webp|png|jpe?g|gif|avif)$/i.test(step)) {
      const image = createElement('img');
      image.src = step;
      image.alt = `${projectTitle}, process step ${i + 1}`;
      image.loading = 'lazy';
      item.append(image);
    } else {
      item.textContent = step;
    }
    list.append(item);
  });
  return list;
}

// Turns any YouTube video link into an embedded player.
// Channel links (youtube.com/@name) have no video id, so they only get a link.
function createVideo(url, projectTitle) {
  const videoId = getYouTubeId(url);
  if (!videoId) return null;

  const isShort = url.includes('/shorts/');
  const frame = createElement('div', isShort ? 'video video-short' : 'video');
  const iframe = createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
  iframe.title = `${projectTitle} video`;
  iframe.loading = 'lazy';
  iframe.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  frame.append(iframe);
  return frame;
}

function getYouTubeId(url) {
  if (!url) return null;
  try {
    const link = new URL(url);
    if (link.hostname === 'youtu.be') return link.pathname.slice(1) || null;
    if (link.searchParams.has('v')) return link.searchParams.get('v');
    const match = link.pathname.match(/^\/(shorts|embed)\/([\w-]+)/);
    return match ? match[2] : null;
  } catch {
    return null; // not a valid URL
  }
}

function createLinks(links) {
  if (!links) return null;
  const entries = Object.entries(links).filter(([, url]) => url);
  if (entries.length === 0) return null;

  const list = createElement('div', 'dialog-links');
  for (const [name, url] of entries) {
    const link = createElement('a', 'button button-secondary', LINK_LABELS[name] || name);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    list.append(link);
  }
  return list;
}

// Click on the dark backdrop closes the dialog. The backdrop belongs to the
// <dialog> element itself, while every visible part is a child of it.
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

// After closing (button, Esc or backdrop), stop any video and return
// keyboard focus to the card that opened the dialog.
// The close event arrives a moment after closing; if another card has opened
// the dialog again in between, its new content must not be wiped.
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  dialogBody.replaceChildren();
  if (lastOpener) lastOpener.focus();
});

loadProjects();

// --- 7. Footer year ---------------------------------------------------------
// The HTML already says 2026; this keeps it current in later years.
document.querySelector('#year').textContent = new Date().getFullYear();

// --- 8. Mascot blink on touch screens --------------------------------------
// Mouse hover and keyboard focus are handled in CSS; a tap has no CSS state
// that ends by itself, so it needs a few lines here.
const mascot = document.querySelector('.mascot');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (mascot) {
  mascot.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' || reduceMotion.matches) return;
    mascot.classList.add('is-blinking');
    setTimeout(() => mascot.classList.remove('is-blinking'), 180);
  });
}
