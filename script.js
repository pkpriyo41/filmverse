
const form = document.querySelector('#search-form');
const input = document.querySelector('#search-input');
const button = document.querySelector('#search-button');
const grid = document.querySelector('#show-grid');
const statusMessage = document.querySelector('#status-message');
const resultCount = document.querySelector('#result-count');
const dialog = document.querySelector('#show-dialog');
const dialogContent = document.querySelector('#dialog-content');
const closeDialog = document.querySelector('#dialog-close');

document.querySelector('#year').textContent = new Date().getFullYear();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) return;
  await searchShows(query);
});

async function searchShows(query) {
  setLoading(true);
  grid.replaceChildren();
  statusMessage.hidden = false;
  statusMessage.textContent = `Searching for “${query}”…`;
  resultCount.textContent = 'Loading results';

  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error(`Service returned status ${response.status}`);
    }

    const results = await response.json();

    if (!Array.isArray(results) || results.length === 0) {
      statusMessage.textContent = `No shows found for “${query}”. Try another title.`;
      resultCount.textContent = '0 results';
      return;
    }

    statusMessage.hidden = true;
    resultCount.textContent =
      `${results.length} results for “${query}”`;

    results.forEach((item) => {
      grid.append(createShowCard(item.show));
    });

  } catch (error) {
    statusMessage.textContent =
      'Sorry, show data could not be loaded. Check your internet connection.';
    resultCount.textContent = 'Search unavailable';
    console.error('Filmverse API error:', error);

  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  button.disabled = isLoading;
  button.textContent = isLoading ? 'Searching…' : 'Search →';
}

function createShowCard(show) {
  const article = document.createElement('article');
  article.className = 'show-card';

  const poster = document.createElement('div');
  poster.className = 'poster-wrap';

  if (show.image?.medium) {
    const image = document.createElement('img');
    image.src = show.image.medium;
    image.alt = `${show.name} poster`;
    image.loading = 'lazy';
    image.onerror = () => {
      poster.replaceChildren(makePlaceholder());
    };
    poster.append(image);
  } else {
    poster.append(makePlaceholder());
  }

  const info = document.createElement('div');
  info.className = 'card-info';

  const title = document.createElement('h3');
  title.textContent = show.name || 'Untitled show';

  const meta = document.createElement('p');
  meta.className = 'meta';

  const year = show.premiered
    ? show.premiered.slice(0, 4)
    : 'Year unknown';

  const genre = show.genres?.length
    ? show.genres.slice(0, 2).join(' · ')
    : 'Genre not listed';

  meta.textContent = `${year} · ${genre}`;

  const bottom = document.createElement('div');
  bottom.className = 'card-bottom';

  const rating = document.createElement('span');
  rating.className = 'rating';
  rating.textContent = show.rating?.average
    ? `★ ${show.rating.average}/10`
    : '★ Not rated';

  const details = document.createElement('button');
  details.className = 'details-button';
  details.type = 'button';
  details.textContent = 'More info';

  details.setAttribute(
    'aria-label',
    `More information about ${show.name}`
  );

  details.addEventListener('click', () => {
    openShowDetails(show);
  });

  bottom.append(rating, details);
  info.append(title, meta, bottom);
  article.append(poster, info);

  return article;
}

function makePlaceholder() {
  const placeholder = document.createElement('div');
  placeholder.className = 'poster-placeholder';
  placeholder.textContent = 'FV';
  placeholder.setAttribute('aria-label', 'No poster available');
  return placeholder;
}

function openShowDetails(show) {
  dialogContent.replaceChildren();

  const layout = document.createElement('div');
  layout.className = 'dialog-layout';

  if (show.image?.original) {
    const image = document.createElement('img');
    image.src = show.image.original;
    image.alt = `${show.name} poster`;
    layout.append(image);
  }

  const details = document.createElement('div');

  const title = document.createElement('h2');
  title.id = 'dialog-title';
  title.textContent = show.name || 'Show details';

  const summary = document.createElement('div');
  summary.textContent = show.summary
    ? show.summary.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
    : 'No summary is available for this show.';

  const facts = document.createElement('p');

  const genres = show.genres?.length
    ? show.genres.join(', ')
    : 'Not listed';

  const rating = show.rating?.average ?? 'Not rated';

  facts.textContent =
    `Genres: ${genres} · Rating: ${rating} · Status: ${show.status || 'Unknown'}`;

  details.append(title, facts, summary);

  if (show.url) {
    const link = document.createElement('a');
    link.className = 'dialog-link';
    link.href = show.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View on TVmaze';
    details.append(link);
  }

  layout.append(details);
  dialogContent.append(layout);

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  }
}

closeDialog.addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
