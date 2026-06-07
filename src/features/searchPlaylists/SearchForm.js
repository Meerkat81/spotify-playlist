import React from "react";
import { Input } from "semantic-ui-react";
import { useSearch } from "../../contexts/SearchContext";

function SearchForm() {
  const { term, setTerm } = useSearch();

  return (
    <Input
      icon="search"
      iconPosition="left"
      value={term}
      aria-label="Search for an artist"
      placeholder="Search an artist…"
      onChange={(e) => setTerm(e.target.value)}
      action={
        term
          ? {
              icon: "close",
              "aria-label": "Clear search",
              onClick: () => setTerm(""),
            }
          : undefined
      }
    />
  );
}

export default SearchForm;
