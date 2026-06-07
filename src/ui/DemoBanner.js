import React, { useState } from "react";
import { Message } from "semantic-ui-react";

// Explains there's no live Spotify key. Dismissible for the session.
function DemoBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <Message
      className="demo-banner-shake"
      info
      icon="info circle"
      onDismiss={() => setVisible(false)}
      header="Demo mode — sample data"
      content="👋 Heads up: Spotify retired its free API tier and I don't pay for a key, so this app runs on built-in sample data. Search for an artist (e.g. The Beatles, Daft Punk, Taylor Swift, Kendrick Lamar, Radiohead) or click a suggestion to explore the charts."
    />
  );
}

export default DemoBanner;
