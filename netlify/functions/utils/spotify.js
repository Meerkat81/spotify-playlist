// Shared server-side Spotify helper. Lives in a non-function subfolder so Netlify
// does not treat it as an endpoint. Holds the client credentials and the access
// token entirely server-side — neither ever reaches the browser.

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

// Cached in module scope so it survives across warm function invocations.
let authorization = {
  accessToken: null,
  expiresTime: 0,
};

const expired = () => authorization.expiresTime < Date.now();

async function getAccessToken() {
  if (authorization.accessToken && !expired()) return authorization.accessToken;

  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error("Missing SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET");
  }

  const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${basic}`,
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
  });

  if (!res.ok) throw new Error(`Token request failed (${res.status})`);
  const data = await res.json();

  authorization.accessToken = data.access_token;
  // Refresh a minute early to avoid using a token that expires mid-request.
  authorization.expiresTime = Date.now() + (data.expires_in - 60) * 1000;
  return authorization.accessToken;
}

// GET an api.spotify.com path (e.g. "/search?q=..."). Spotify sometimes returns a
// plain-text error body (e.g. a 403), so parse defensively and propagate the real
// status and message rather than throwing an opaque JSON parse error.
async function spotifyGet(path) {
  const token = await getAccessToken();
  const res = await fetch(`https://api.spotify.com/v1${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { error: text || `Spotify request failed (${res.status})` };
  }
  // Normalize Spotify's nested error object to a flat string for the client.
  if (!res.ok && body && body.error && typeof body.error === "object") {
    body = { error: body.error.message || `Spotify request failed (${res.status})` };
  }
  return { status: res.status, body };
}

module.exports = { spotifyGet };
