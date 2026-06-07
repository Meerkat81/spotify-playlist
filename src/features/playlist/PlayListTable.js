import React from "react";
import { Header, Message, Table, Segment } from "semantic-ui-react";
import PlaylistRow from "./PlaylistRow";
import PlayListTablePagination from "./PlaylistTablePagination";
import ErrorMessage from "../../ui/ErrorMessage";
import SuggestedSearches from "../searchPlaylists/SuggestedSearches";
import { MIN_SEARCH_LENGTH } from "../searchPlaylists/useSearchPlaylists";

// Spotify's search API only pages results up to offset ~1000.
const MAX_PAGES = 100;

// Uniform row height so padded (filler) rows match real ones exactly.
const ROW_HEIGHT = "3.4em";

function PlayListTable({
  playlists,
  isFetching,
  isError,
  error,
  hasSearched,
  term,
  page,
  onPageChange,
  selectedId,
  onPlayListClick,
}) {
  const items = (playlists?.items || []).filter(Boolean);
  const limit = playlists?.limit || 10;
  const totalPages = playlists?.total
    ? Math.min(Math.ceil(playlists.total / playlists.limit), MAX_PAGES)
    : 0;
  // When paginating, pad short pages (e.g. the last one) up to a full page so the
  // table — and the overall page height — stays constant as you click through.
  const fillerCount = totalPages > 1 ? Math.max(0, limit - items.length) : 0;

  return (
    <>
      <Header size="large">
        {hasSearched ? "Select a playlist" : "Search for an artist"}
      </Header>
      <Segment basic loading={isFetching}>
        {isError && <ErrorMessage message={error?.message} />}

        {!hasSearched && !isError && (
          <Message info>
            <p>
              Type at least {MIN_SEARCH_LENGTH} characters above to search, or
              pick one of these:
            </p>
            <SuggestedSearches />
          </Message>
        )}

        {hasSearched && !isError && !isFetching && items.length === 0 && (
          <Message color="yellow">
            <Message.Header>No playlists found</Message.Header>
            <p>Nothing matched “{term}”. Try another artist.</p>
          </Message>
        )}

        {items.length > 0 && (
          <Table fixed columns={4} celled compact selectable textAlign="left">
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell width={2}>Cover</Table.HeaderCell>
                <Table.HeaderCell>Playlist</Table.HeaderCell>
                <Table.HeaderCell width={2}>Tracks</Table.HeaderCell>
                <Table.HeaderCell width={3}>Avg. Popularity</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {items.map((playlist) => (
                <PlaylistRow
                  key={playlist.id}
                  playlist={playlist}
                  rowHeight={ROW_HEIGHT}
                  selected={playlist.id === selectedId}
                  onPlayListClick={onPlayListClick}
                />
              ))}
              {Array.from({ length: fillerCount }).map((_, i) => (
                <Table.Row
                  key={`filler-${i}`}
                  style={{ height: ROW_HEIGHT }}
                  aria-hidden="true"
                >
                  <Table.Cell />
                  <Table.Cell />
                  <Table.Cell />
                  <Table.Cell />
                </Table.Row>
              ))}
            </Table.Body>
            <Table.Footer>
              <PlayListTablePagination
                activePage={page + 1}
                totalPages={totalPages}
                onPageChange={(activePage) => onPageChange(activePage - 1)}
              />
            </Table.Footer>
          </Table>
        )}
      </Segment>
    </>
  );
}

export default PlayListTable;
