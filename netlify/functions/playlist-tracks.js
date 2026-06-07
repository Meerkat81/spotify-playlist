// Proxies Spotify playlist track details. Replaces the client-side
// getPlayListDetails call.

const { spotifyGet } = require("./utils/spotify");

const FIELDS =
  "items(track.popularity,track(name,album(release_date,name, artists)))";

exports.handler = async (event) => {
  const { id } = event.queryStringParameters || {};

  if (!id) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing id" }) };
  }

  const params = new URLSearchParams({ limit: "100", fields: FIELDS });

  try {
    const { status, body } = await spotifyGet(
      `/playlists/${encodeURIComponent(id)}/tracks?${params.toString()}`
    );
    return {
      statusCode: status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    };
  } catch (err) {
    return { statusCode: 502, body: JSON.stringify({ error: err.message }) };
  }
};
