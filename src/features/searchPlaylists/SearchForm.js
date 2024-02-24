import React from "react";
import { Input } from "semantic-ui-react";
import { useSearchPlaylists } from "./useSearchPlaylists";
function SearchForm() {
  const { isLoading, playlists, setTerm } = useSearchPlaylists();
  function handleSearch(value) {
    setTerm(value);
  }

  return (
    <Input
      name="term"
      placeholder="Search an Artist"
      onChange={(e) => {
        handleSearch(e.target.value);
      }}
    />
  );
}

export default SearchForm;
