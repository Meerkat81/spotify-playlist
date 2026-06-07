import React, { useEffect, useState } from "react";
import { Header, Message, Table, Segment, Loader } from "semantic-ui-react";
import PlaylistRow from "./PlaylistRow";
import { useGetPlaylists } from "./useGetPlaylists";
import { useIsFetching } from "@tanstack/react-query";

function PlayListTable({ onPageDirectionClick, pages, onPlayListClick }) {
  const { isLoading, playlists, status } = useGetPlaylists();
  console.log("mu", isLoading, playlists, status);
  const isFetching = useIsFetching({ queryKey: ["playlists"] });
  console.log(isFetching);
  return (
    <>
      <Header size="large">
        {playlists ? "Select a playlist" : "Search above"}
      </Header>
      <Segment basic>
        <Loader active={isFetching > 0} />

        {status === "success" && (
          <Table
            fixed
            columns={3}
            celled
            compact
            singleLine={false}
            textAlign="left"
          >
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell width={2}></Table.HeaderCell>
                <Table.HeaderCell>Playlist</Table.HeaderCell>
                <Table.HeaderCell>Track Count</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {playlists &&
                playlists.playlists.items.map((playlist) => (
                  <PlaylistRow
                    playlist={playlist}
                    onPlayListClick={onPlayListClick}
                  />
                ))}
            </Table.Body>
            <Table.Footer>
              {/* <PlayListTablePagination
            onPageDirectionClick={onPageDirectionClick}
            pages={pages}
          /> */}
            </Table.Footer>
          </Table>
        )}
        {!playlists?.playlists && (
          <Message color="yellow">Search above for a playlist for data</Message>
        )}
      </Segment>
    </>
  );
}

export default PlayListTable;
