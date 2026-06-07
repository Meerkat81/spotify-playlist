// Built-in sample data for demo mode. Spotify retired its free API tier, so rather
// than a dead app this serves a curated catalog of real playlists. Track names,
// album titles and release years are real discography data; popularity values are
// plausible stand-ins (Spotify's real popularity scores aren't public per-track).
// Shapes match the Spotify Web API exactly so nothing downstream changes.

const LIMIT = 10;

// Inline SVG cover so it always renders — no external image / CSP dependency.
function cover(initials, c1, c2) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
    <stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/>
    </linearGradient></defs>
    <rect width='160' height='160' fill='url(#g)'/>
    <text x='50%' y='52%' dy='.35em' text-anchor='middle'
      font-family='Arial, Helvetica, sans-serif' font-size='60' font-weight='bold'
      fill='white'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// rows: [trackName, albumName, year, popularity]
function tracks(artist, rows) {
  return rows.map(([name, album, year, popularity]) => ({
    name,
    popularity,
    album: {
      name: album,
      release_date: String(year),
      artists: [{ name: artist }],
    },
  }));
}

const CATALOG = [
  {
    id: "pl-beatles-early",
    name: "The Beatles — Early Years",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("TB", "#e1306c", "#fd1d1d") }],
    tags: ["the beatles", "beatles", "rock", "60s", "top"],
    tracks: tracks("The Beatles", [
      ["Twist and Shout", "Please Please Me", 1963, 78],
      ["I Want to Hold Your Hand", "Please Please Me", 1963, 80],
      ["A Hard Day's Night", "A Hard Day's Night", 1964, 79],
      ["Can't Buy Me Love", "A Hard Day's Night", 1964, 76],
      ["Eight Days a Week", "Beatles for Sale", 1964, 74],
      ["Help!", "Help!", 1965, 81],
      ["Yesterday", "Help!", 1965, 85],
      ["Ticket to Ride", "Help!", 1965, 75],
      ["In My Life", "Rubber Soul", 1965, 80],
      ["Drive My Car", "Rubber Soul", 1965, 72],
      ["Eleanor Rigby", "Revolver", 1966, 79],
      ["Taxman", "Revolver", 1966, 70],
      ["Yellow Submarine", "Revolver", 1966, 77],
    ]),
  },
  {
    id: "pl-beatles-later",
    name: "The Beatles — Later Years",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("TB", "#833ab4", "#405de6") }],
    tags: ["the beatles", "beatles", "rock", "60s", "top"],
    tracks: tracks("The Beatles", [
      ["Lucy in the Sky with Diamonds", "Sgt. Pepper's Lonely Hearts Club Band", 1967, 78],
      ["A Day in the Life", "Sgt. Pepper's Lonely Hearts Club Band", 1967, 82],
      ["With a Little Help from My Friends", "Sgt. Pepper's Lonely Hearts Club Band", 1967, 79],
      ["All You Need Is Love", "Magical Mystery Tour", 1967, 80],
      ["Hello, Goodbye", "Magical Mystery Tour", 1967, 74],
      ["Back in the U.S.S.R.", "The Beatles", 1968, 73],
      ["While My Guitar Gently Weeps", "The Beatles", 1968, 81],
      ["Blackbird", "The Beatles", 1968, 83],
      ["Here Comes the Sun", "Abbey Road", 1969, 90],
      ["Come Together", "Abbey Road", 1969, 87],
      ["Something", "Abbey Road", 1969, 82],
      ["Let It Be", "Let It Be", 1970, 86],
      ["The Long and Winding Road", "Let It Be", 1970, 75],
      ["Get Back", "Let It Be", 1970, 78],
    ]),
  },
  {
    id: "pl-daft-punk",
    name: "Daft Punk — Robot Anthems",
    owner: { display_name: "Sample Records" },
    images: [{ url: cover("DP", "#ffd200", "#f7971e") }],
    tags: ["daft punk", "electronic", "house", "dance", "top"],
    tracks: tracks("Daft Punk", [
      ["Da Funk", "Homework", 1997, 72],
      ["Around the World", "Homework", 1997, 78],
      ["One More Time", "Discovery", 2001, 86],
      ["Harder, Better, Faster, Stronger", "Discovery", 2001, 85],
      ["Digital Love", "Discovery", 2001, 79],
      ["Aerodynamic", "Discovery", 2001, 73],
      ["Robot Rock", "Human After All", 2005, 74],
      ["Technologic", "Human After All", 2005, 72],
      ["Get Lucky", "Random Access Memories", 2013, 89],
      ["Instant Crush", "Random Access Memories", 2013, 84],
      ["Lose Yourself to Dance", "Random Access Memories", 2013, 77],
      ["Giorgio by Moroder", "Random Access Memories", 2013, 70],
    ]),
  },
  {
    id: "pl-taylor-eras",
    name: "Taylor Swift — The Eras",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("TS", "#36d1dc", "#5b86e5") }],
    tags: ["taylor swift", "pop", "country", "top"],
    tracks: tracks("Taylor Swift", [
      ["Tim McGraw", "Taylor Swift", 2006, 70],
      ["Love Story", "Fearless", 2008, 88],
      ["You Belong with Me", "Fearless", 2008, 86],
      ["Mine", "Speak Now", 2010, 78],
      ["We Are Never Ever Getting Back Together", "Red", 2012, 84],
      ["All Too Well", "Red", 2012, 85],
      ["Shake It Off", "1989", 2014, 89],
      ["Blank Space", "1989", 2014, 90],
      ["Look What You Made Me Do", "reputation", 2017, 83],
      ["Delicate", "reputation", 2017, 80],
      ["Cruel Summer", "Lover", 2019, 92],
      ["Anti-Hero", "Midnights", 2022, 91],
      ["Fortnight", "The Tortured Poets Department", 2024, 87],
    ]),
  },
  {
    id: "pl-taylor-folklore",
    name: "Taylor Swift — folklore & evermore",
    owner: { display_name: "Sample Records" },
    images: [{ url: cover("TS", "#bdc3c7", "#7f8c8d") }],
    tags: ["taylor swift", "indie folk", "pop", "top"],
    tracks: tracks("Taylor Swift", [
      ["the 1", "folklore", 2020, 80],
      ["cardigan", "folklore", 2020, 86],
      ["exile", "folklore", 2020, 84],
      ["august", "folklore", 2020, 83],
      ["betty", "folklore", 2020, 76],
      ["willow", "evermore", 2020, 85],
      ["champagne problems", "evermore", 2020, 82],
      ["no body, no crime", "evermore", 2020, 78],
      ["tolerate it", "evermore", 2020, 77],
    ]),
  },
  {
    id: "pl-kendrick",
    name: "Kendrick Lamar — Modern Classics",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("KL", "#232526", "#414345") }],
    tags: ["kendrick lamar", "hip hop", "rap", "top"],
    tracks: tracks("Kendrick Lamar", [
      ["HiiiPoWeR", "Section.80", 2011, 71],
      ["Swimming Pools (Drank)", "good kid, m.A.A.d city", 2012, 84],
      ["Money Trees", "good kid, m.A.A.d city", 2012, 86],
      ["Bitch, Don't Kill My Vibe", "good kid, m.A.A.d city", 2012, 80],
      ["King Kunta", "To Pimp a Butterfly", 2015, 83],
      ["Alright", "To Pimp a Butterfly", 2015, 82],
      ["HUMBLE.", "DAMN.", 2017, 91],
      ["DNA.", "DAMN.", 2017, 87],
      ["LOYALTY.", "DAMN.", 2017, 81],
      ["N95", "Mr. Morale & the Big Steppers", 2022, 82],
      ["squabble up", "GNX", 2024, 88],
      ["tv off", "GNX", 2024, 86],
    ]),
  },
  {
    id: "pl-radiohead",
    name: "Radiohead — Anthology",
    owner: { display_name: "Sample Records" },
    images: [{ url: cover("RH", "#1f1c2c", "#928dab") }],
    tags: ["radiohead", "alternative", "rock", "top"],
    tracks: tracks("Radiohead", [
      ["Creep", "Pablo Honey", 1993, 85],
      ["Fake Plastic Trees", "The Bends", 1995, 78],
      ["Street Spirit (Fade Out)", "The Bends", 1995, 77],
      ["Paranoid Android", "OK Computer", 1997, 82],
      ["Karma Police", "OK Computer", 1997, 86],
      ["No Surprises", "OK Computer", 1997, 84],
      ["Everything in Its Right Place", "Kid A", 2000, 79],
      ["Idioteque", "Kid A", 2000, 76],
      ["There There", "Hail to the Thief", 2003, 73],
      ["15 Step", "In Rainbows", 2007, 75],
      ["Weird Fishes/Arpeggi", "In Rainbows", 2007, 80],
      ["Lotus Flower", "The King of Limbs", 2011, 72],
      ["Daydreaming", "A Moon Shaped Pool", 2016, 74],
    ]),
  },
  {
    id: "pl-fleetwood",
    name: "Fleetwood Mac — Classics",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("FM", "#cb2d3e", "#ef473a") }],
    tags: ["fleetwood mac", "rock", "70s", "top"],
    tracks: tracks("Fleetwood Mac", [
      ["Rhiannon", "Fleetwood Mac", 1975, 80],
      ["Landslide", "Fleetwood Mac", 1975, 84],
      ["Go Your Own Way", "Rumours", 1977, 87],
      ["Dreams", "Rumours", 1977, 90],
      ["The Chain", "Rumours", 1977, 85],
      ["Don't Stop", "Rumours", 1977, 81],
      ["Tusk", "Tusk", 1979, 72],
      ["Sara", "Tusk", 1979, 70],
      ["Gypsy", "Mirage", 1982, 74],
      ["Hold Me", "Mirage", 1982, 71],
      ["Little Lies", "Tango in the Night", 1987, 83],
      ["Everywhere", "Tango in the Night", 1987, 85],
    ]),
  },
  {
    id: "pl-michael-jackson",
    name: "Michael Jackson — King of Pop",
    owner: { display_name: "Sample Records" },
    images: [{ url: cover("MJ", "#000428", "#004e92") }],
    tags: ["michael jackson", "pop", "funk", "80s", "top"],
    tracks: tracks("Michael Jackson", [
      ["Don't Stop 'Til You Get Enough", "Off the Wall", 1979, 83],
      ["Rock with You", "Off the Wall", 1979, 82],
      ["Billie Jean", "Thriller", 1982, 92],
      ["Beat It", "Thriller", 1982, 90],
      ["Thriller", "Thriller", 1982, 88],
      ["Wanna Be Startin' Somethin'", "Thriller", 1982, 79],
      ["Bad", "Bad", 1987, 84],
      ["Smooth Criminal", "Bad", 1987, 87],
      ["The Way You Make Me Feel", "Bad", 1987, 83],
      ["Black or White", "Dangerous", 1991, 82],
      ["Remember the Time", "Dangerous", 1991, 78],
      ["You Are Not Alone", "HIStory", 1995, 76],
    ]),
  },
  {
    id: "pl-nirvana",
    name: "Nirvana — Grunge Essentials",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("NV", "#f7b733", "#fc4a1a") }],
    tags: ["nirvana", "grunge", "rock", "90s", "top"],
    tracks: tracks("Nirvana", [
      ["About a Girl", "Bleach", 1989, 75],
      ["Smells Like Teen Spirit", "Nevermind", 1991, 92],
      ["Come as You Are", "Nevermind", 1991, 88],
      ["Lithium", "Nevermind", 1991, 84],
      ["In Bloom", "Nevermind", 1991, 80],
      ["Heart-Shaped Box", "In Utero", 1993, 83],
      ["All Apologies", "In Utero", 1993, 79],
      ["Rape Me", "In Utero", 1993, 72],
      ["The Man Who Sold the World", "MTV Unplugged in New York", 1994, 81],
      ["Where Did You Sleep Last Night", "MTV Unplugged in New York", 1994, 78],
    ]),
  },
  {
    id: "pl-adele",
    name: "Adele — The Decades",
    owner: { display_name: "Sample Records" },
    images: [{ url: cover("AD", "#aa4b6b", "#6b6b83") }],
    tags: ["adele", "pop", "soul", "top"],
    tracks: tracks("Adele", [
      ["Hometown Glory", "19", 2008, 74],
      ["Chasing Pavements", "19", 2008, 76],
      ["Rolling in the Deep", "21", 2011, 90],
      ["Someone like You", "21", 2011, 89],
      ["Set Fire to the Rain", "21", 2011, 85],
      ["Hello", "25", 2015, 91],
      ["When We Were Young", "25", 2015, 82],
      ["Send My Love (To Your New Lover)", "25", 2015, 80],
      ["Easy on Me", "30", 2021, 86],
      ["Oh My God", "30", 2021, 79],
    ]),
  },
  {
    id: "pl-pink-floyd",
    name: "Pink Floyd — Prog Legends",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("PF", "#3a1c71", "#d76d77") }],
    tags: ["pink floyd", "progressive rock", "rock", "70s", "top"],
    tracks: tracks("Pink Floyd", [
      ["Breathe (In the Air)", "The Dark Side of the Moon", 1973, 80],
      ["Time", "The Dark Side of the Moon", 1973, 85],
      ["Money", "The Dark Side of the Moon", 1973, 86],
      ["Us and Them", "The Dark Side of the Moon", 1973, 79],
      ["Shine On You Crazy Diamond", "Wish You Were Here", 1975, 83],
      ["Wish You Were Here", "Wish You Were Here", 1975, 89],
      ["Another Brick in the Wall, Pt. 2", "The Wall", 1979, 88],
      ["Comfortably Numb", "The Wall", 1979, 87],
      ["Hey You", "The Wall", 1979, 78],
      ["Learning to Fly", "A Momentary Lapse of Reason", 1987, 72],
    ]),
  },
  {
    id: "pl-beyonce",
    name: "Beyoncé — Renaissance & Hits",
    owner: { display_name: "Sample Records" },
    images: [{ url: cover("BY", "#c79081", "#dfa579") }],
    tags: ["beyonce", "beyoncé", "pop", "r&b", "top"],
    tracks: tracks("Beyoncé", [
      ["Crazy in Love", "Dangerously in Love", 2003, 87],
      ["Single Ladies (Put a Ring on It)", "I Am... Sasha Fierce", 2008, 88],
      ["Halo", "I Am... Sasha Fierce", 2008, 86],
      ["Love on Top", "4", 2011, 84],
      ["Drunk in Love", "Beyoncé", 2013, 83],
      ["Formation", "Lemonade", 2016, 82],
      ["Hold Up", "Lemonade", 2016, 79],
      ["Break My Soul", "Renaissance", 2022, 85],
      ["Cuff It", "Renaissance", 2022, 84],
      ["Texas Hold 'Em", "Cowboy Carter", 2024, 86],
    ]),
  },
  {
    id: "pl-queen",
    name: "Queen — Greatest Hits",
    owner: { display_name: "Demo Charts" },
    images: [{ url: cover("QN", "#42275a", "#734b6d") }],
    tags: ["queen", "rock", "70s", "80s", "top"],
    tracks: tracks("Queen", [
      ["Bohemian Rhapsody", "A Night at the Opera", 1975, 93],
      ["You're My Best Friend", "A Night at the Opera", 1975, 80],
      ["Somebody to Love", "A Day at the Races", 1976, 84],
      ["We Will Rock You", "News of the World", 1977, 89],
      ["We Are the Champions", "News of the World", 1977, 88],
      ["Don't Stop Me Now", "Jazz", 1978, 90],
      ["Crazy Little Thing Called Love", "The Game", 1980, 83],
      ["Another One Bites the Dust", "The Game", 1980, 87],
      ["Under Pressure", "Hot Space", 1982, 85],
      ["Radio Ga Ga", "The Works", 1984, 81],
      ["I Want to Break Free", "The Works", 1984, 82],
    ]),
  },
];

// Terms users can search, shown as clickable chips. "Show all" uses the shared
// "top" tag (on every playlist) to return the full catalog and demo pagination.
export const SEARCH_SUGGESTIONS = [
  { label: "The Beatles", term: "The Beatles" },
  { label: "Daft Punk", term: "Daft Punk" },
  { label: "Taylor Swift", term: "Taylor Swift" },
  { label: "Kendrick Lamar", term: "Kendrick Lamar" },
  { label: "Radiohead", term: "Radiohead" },
  { label: "Queen", term: "Queen" },
  { label: "Show all", term: "top" },
];

const delay = (value, ms = 300) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

function matches(playlist, q) {
  const hay = [
    playlist.name,
    playlist.owner.display_name,
    ...playlist.tags,
    ...playlist.tracks.map((t) => t.album.artists[0].name),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

// Search results don't carry full track lists — just the count, like Spotify.
// avgPopularity is a demo-only extra so the results list can show it per playlist.
function toSearchItem(playlist) {
  const avgPopularity = Math.round(
    playlist.tracks.reduce((sum, t) => sum + t.popularity, 0) /
      playlist.tracks.length
  );
  return {
    id: playlist.id,
    name: playlist.name,
    owner: playlist.owner,
    images: playlist.images,
    tracks: { total: playlist.tracks.length },
    avgPopularity,
  };
}

export function mockSearch(term, page = 0) {
  const q = (term || "").trim().toLowerCase();
  let results = q ? CATALOG.filter((pl) => matches(pl, q)) : CATALOG;
  if (results.length === 0) results = CATALOG; // always give something to click

  const offset = page * LIMIT;
  const items = results.slice(offset, offset + LIMIT).map(toSearchItem);
  return delay({
    playlists: { items, total: results.length, limit: LIMIT, offset },
  });
}

export function mockDetails(id) {
  const playlist = CATALOG.find((pl) => pl.id === id);
  const items = playlist ? playlist.tracks.map((track) => ({ track })) : [];
  return delay({ items });
}
