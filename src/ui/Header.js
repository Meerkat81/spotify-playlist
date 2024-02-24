import React from "react";
import { Menu } from "semantic-ui-react";
import SearchForm from "../features/searchPlaylists/SearchForm";
function Header({ onTitleClick }) {
  return (
    <Menu fixed="top" inverted>
      <Menu.Item as="a" header>
        Spotify Playlist Data
      </Menu.Item>
      <Menu.Item>
        <SearchForm />
      </Menu.Item>
    </Menu>
  );
}

export default Header;
