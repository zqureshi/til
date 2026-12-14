// The archive and topic links work without JavaScript.
const search = document.querySelector('#search');
const openSearch = document.querySelector('.find');
const input = search.querySelector('input');
const statusLine = search.querySelector('[role=status]');
const results = search.querySelector('ul');
let entries;

function showMatches() {
  if (!entries) return;
  const terms = input.value.toLowerCase().trim().split(/\s+/);
  const matches = entries.filter(entry => terms.every(term => entry.body.includes(term)));
  statusLine.textContent = matches.length === 1 ? '1 TIL' : matches.length + ' TILs';
  if (!matches.length) statusLine.textContent = 'No matches. Try another phrase or topic.';
  results.replaceChildren();
  for (const entry of matches) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = entry.url;
    link.textContent = entry.title;
    const date = document.createElement('time');
    date.textContent = entry.date;
    link.append(date);
    item.append(link);
    results.append(item);
  }
}

async function findTIL() {
  search.showModal();
  input.select();
  if (!entries) {
    statusLine.textContent = 'Loading TILs…';
    try {
      const response = await fetch('/index.json');
      if (!response.ok) throw new Error();
      const archive = await response.json();
      entries = archive.map(entry => ({
        ...entry, body: [entry.title, entry.tags, entry.text, entry.date].join(' ').toLowerCase()
      }));
    } catch {
      statusLine.textContent = 'Search is unavailable. Close this window to browse by topic.';
      return;
    }
  }
  showMatches();
}

if (search.showModal) {
  openSearch.hidden = false;
  openSearch.addEventListener('click', findTIL);
  input.addEventListener('input', showMatches);
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      search.close();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      results.querySelector('a')?.click();
    }
  });
  search.addEventListener('click', event => {
    if (event.target !== search) return;
    const bounds = search.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) search.close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !search.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      findTIL();
    }
  });
}

if (navigator.clipboard?.writeText) {
  for (const pre of document.querySelectorAll('.prose pre')) {
    const tools = document.createElement('div');
    tools.className = 'code-tools';
    const language = pre.querySelector('code')?.dataset.lang || 'text';
    tools.textContent = language;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'Copy';
    button.setAttribute('aria-live', 'polite');
    let reset;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        button.textContent = 'Copied';
      } catch {
        const selection = window.getSelection();
        selection.selectAllChildren(pre);
        button.textContent = 'Selected';
      }
      clearTimeout(reset);
      reset = setTimeout(() => { button.textContent = 'Copy' }, 1600);
    });
    if (!pre.parentElement.classList.contains('highlight')) {
      const block = document.createElement('div');
      block.className = 'highlight';
      pre.before(block);
      block.append(pre);
    }
    tools.append(button);
    pre.before(tools);
  }
}
