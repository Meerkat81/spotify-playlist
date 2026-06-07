import React, { useEffect, useState } from "react";
import { Grid } from "semantic-ui-react";
import PlayListTable from "../features/playlist/PlayListTable";
import PlaylistDetails from "../features/chart/PlaylistDetails";
import { useSearchPlaylists } from "../features/searchPlaylists/useSearchPlaylists";
import { useSearch } from "../contexts/SearchContext";
import { useDebounce } from "../hooks/useDebounce";

function Dashboard() {
  const { term } = useSearch();
  const debouncedTerm = useDebounce(term, 350);

  const [page, setPage] = useState(0);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  // A new search resets paging and any prior selection.
  useEffect(() => {
    setPage(0);
    setSelectedPlaylist(null);
  }, [debouncedTerm]);

  const { data, isFetching, isError, error, enabled } = useSearchPlaylists(
    debouncedTerm,
    page
  );

  return (
    <Grid stackable>
      <Grid.Column width={9}>
        <PlayListTable
          playlists={data?.playlists}
          isFetching={isFetching}
          isError={isError}
          error={error}
          hasSearched={enabled}
          term={debouncedTerm}
          page={page}
          onPageChange={setPage}
          selectedId={selectedPlaylist?.id}
          onPlayListClick={setSelectedPlaylist}
        />
      </Grid.Column>
      <Grid.Column width={7}>
        <PlaylistDetails playlist={selectedPlaylist} />
      </Grid.Column>
    </Grid>
  );
}

export default Dashboard;
