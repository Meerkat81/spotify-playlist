import React from "react";
import { Menu, Container, Icon } from "semantic-ui-react";
import SearchForm from "../features/searchPlaylists/SearchForm";
import { useSearch } from "../contexts/SearchContext";

function Header() {
  const { setTerm } = useSearch();

  return (
    <Menu inverted size="large" stackable style={{ borderRadius: 0, margin: 0 }}>
      <Container>
        <Menu.Item
          as="a"
          header
          onClick={() => setTerm("")}
          aria-label="Reset search"
        >
          <Icon name="spotify" color="green" />
          Spotify Playlist Data
        </Menu.Item>
        <Menu.Item>
          <SearchForm />
        </Menu.Item>
      </Container>
    </Menu>
  );
}

export default Header;
