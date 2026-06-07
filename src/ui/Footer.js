import React from "react";
import { Segment, Container } from "semantic-ui-react";

function Footer() {
  return (
    <Segment inverted vertical style={{ marginTop: "4em", padding: "3em 0" }}>
      <Container textAlign="center">
        <p>
          Playlist data from the Spotify Web API. Not affiliated with Spotify.
        </p>
        <p style={{ opacity: 0.7 }}>
          Analysis: track popularity by release year · more coming soon.
        </p>
      </Container>
    </Segment>
  );
}

export default Footer;
