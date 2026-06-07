# Spotify Playlist

A simple react page that queries spotify for a playlist and shows data about the playlist

Hosted [Here](https://spotify-playlist-fun.netlify.app/).

## Demo mode

Spotify retired its free API tier, so the app ships in **demo mode**: it runs on a
built-in sample catalog of real playlists ([`src/services/mockData.js`](src/services/mockData.js))
and needs no Spotify key. A banner explains this in the UI, and suggested search
terms (The Beatles, Daft Punk, Taylor Swift, Kendrick Lamar, Radiohead, …) let you
explore the charts. To go live with real Spotify data, follow **Host Locally** below
and set `DEMO_MODE = false` in [`src/services/spotifyApi.js`](src/services/spotifyApi.js).

## Architecture

The Spotify credentials are **never** sent to the browser. The React app calls our
own `/api/*` endpoints (Netlify Functions in [`netlify/functions`](netlify/functions)),
and those functions hold the client id/secret, exchange them for an access token,
and proxy the requests to Spotify. This keeps the secret server-side only.

## Host Locally

To create your own you will need:

1. API Keys from Spotify [Here](https://developer.spotify.com).
1. Fork
1. Copy `.env.example` to `.env` and fill in the keys.
   **Do not** prefix them with `REACT_APP_` — that would bundle the secret into the
   browser. They must stay exactly as:
   `SPOTIFY_CLIENT_ID=`
   `SPOTIFY_CLIENT_SECRET=`
1. `npm i`
1. `npm run dev` — runs the app and the API functions together via the Netlify CLI.
   (`npm start` runs only the React app, so the `/api/*` calls won't work.)
1. Open Browser to `http://localhost:8888/`

## Deploy (Netlify)

Set `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` in
**Site settings → Environment variables** — not in any committed file. Netlify
builds the app and deploys the functions automatically (see [`netlify.toml`](netlify.toml)).

## Available Data Analysis

- [x] Popularity of Track by year
- [ ] Count by Artist
- [ ] Count By Year
