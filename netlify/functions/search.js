// Proxies Spotify playlist search. Replaces the client-side playListSearch and
// playListTablePagination calls — same /v1/search endpoint, varying offset/limit.

const { spotifyGet } = require("./utils/spotify");

exports.handler = async (event) => {
  const { q, offset = "0", limit = "10" } = event.queryStringParameters || {};

  if (!q) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing q" }) };
  }

  const params = new URLSearchParams({
    q,
    type: "playlist",
    offset,
    limit,
  });

  try {
    const { status, body } = await spotifyGet(`/search?${params.toString()}`);
    return {
      statusCode: status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    };
  } catch (err) {
    return { statusCode: 502, body: JSON.stringify({ error: err.message }) };
  }
};
