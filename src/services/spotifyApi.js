// Talks to our own Netlify Functions (/api/*), not to Spotify directly. The
// Spotify client id/secret and access token live entirely server-side, so nothing
// sensitive is bundled into the browser. Function signatures are unchanged so the
// React Query hooks that consume them need no edits.

async function getJson(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw Error("Something went wrong");
    return res.json();
  } catch (err) {
    return { err };
  }
}

async function playListTablePagination(number, query) {
  const offset = number * 10;
  const params = new URLSearchParams({ q: query, offset, limit: 10 });
  const data = await getJson(`/api/search?${params.toString()}`);
  if (data.err) return data.err;
  return data;
}

async function playListSearch(term) {
  const params = new URLSearchParams({ q: term, offset: 10, limit: 10 });
  const data = await getJson(`/api/search?${params.toString()}`);
  if (data.err) return data.err;
  return data;
}

async function getPlayListDetails(id) {
  const params = new URLSearchParams({ id });
  const data = await getJson(`/api/playlist-tracks?${params.toString()}`);
  if (data.err) return data.err;
  return data;
}

export { playListSearch, playListTablePagination, getPlayListDetails };
