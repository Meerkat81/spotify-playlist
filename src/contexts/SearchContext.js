import React, { createContext, useContext, useState } from "react";

// Shared search term so the header's search box and the dashboard stay in sync
// without reading the React Query cache by position. Playlist selection stays
// local to the page since it's page-scoped.
const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [term, setTerm] = useState("");
  return (
    <SearchContext.Provider value={{ term, setTerm }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearch must be used within a SearchProvider");
  return ctx;
}
