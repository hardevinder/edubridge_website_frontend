import { createSearch } from './engine';

// Loads the index and searches away from the page, so typing stays smooth on slow phones.
const ready = fetch('/search-index.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(createSearch);
ready.then(() => postMessage({ ready: true }), () => postMessage({ failed: true }));

onmessage = async ({ data }) => {
  try {
    const search = await ready;
    postMessage({ q: data, results: search(data).map(({ u, t, d, c, parts }) => ({ u, t, d, c, parts: parts.map(({ h, id }) => ({ h, id })) })) });
  } catch { /* already reported as failed */ }
};
