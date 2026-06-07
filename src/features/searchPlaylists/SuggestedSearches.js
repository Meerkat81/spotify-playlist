import React from "react";
import { Label } from "semantic-ui-react";
import { useSearch } from "../../contexts/SearchContext";
import { SEARCH_SUGGESTIONS } from "../../services/mockData";

// Clickable chips so users know exactly which terms the demo data supports.
function SuggestedSearches() {
  const { setTerm } = useSearch();

  return (
    <Label.Group>
      <span style={{ marginRight: "0.5em", color: "rgba(0,0,0,0.6)" }}>
        Try:
      </span>
      {SEARCH_SUGGESTIONS.map(({ label, term }) => (
        <Label
          key={term}
          as="a"
          color="green"
          basic
          onClick={() => setTerm(term)}
        >
          {label}
        </Label>
      ))}
    </Label.Group>
  );
}

export default SuggestedSearches;
