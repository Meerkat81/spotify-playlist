// Talks to our own Netlify Functions (/api/*), not to Spotify directly, so the
// Spotify client id/secret and access token stay server-side. Throws on failure
// so React Query can surface a real error state.

// Spotify retired its free API tier, so the app ships in demo mode backed by the
// built-in sample catalog. To go live: set the keys, deploy, and flip this to false.
import { mockSearch, mockDetails } from "./mockData";

const DEMO_MODE = true;

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    let message = "Something went wrong talking to Spotify";
    try {
      const body = await res.json();
      if (body && body.error) message = body.error;
    } catch {
      // response had no JSON body; keep the default message
    }
    throw new Error(message);
  }
  return res.json();
}

// page is zero-based; Spotify is paged by offset.
export function searchPlaylists(term, page = 0) {
  if (DEMO_MODE) return mockSearch(term, page);
  const params = new URLSearchParams({
    q: term,
    offset: page * 10,
    limit: 10,
  });
  return getJson(`/api/search?${params.toString()}`);
}

export function getPlayListDetails(id) {
  if (DEMO_MODE) return mockDetails(id);
  const params = new URLSearchParams({ id });
  return getJson(`/api/playlist-tracks?${params.toString()}`);
}
