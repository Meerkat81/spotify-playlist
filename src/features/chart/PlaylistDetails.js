import React from "react";
import Chart from "./Chart";
import DetailsPlaceholder from "../../ui/DetailsPlaceholder";
import ErrorMessage from "../../ui/ErrorMessage";
import { usePlaylistDetails } from "../playlist/usePlaylistDetails";

// Right-hand panel: nothing selected -> prompt; loading -> spinner; error ->
// message; loaded -> chart for the selected playlist.
function PlaylistDetails({ playlist }) {
  const id = playlist?.id;
  const { data, isFetching, isError, error } = usePlaylistDetails(id);

  if (!id) {
    return (
      <DetailsPlaceholder
        icon="info circle"
        text="Select a playlist to see its track analysis"
      />
    );
  }

  if (isFetching) {
    return (
      <DetailsPlaceholder isLoading icon="info circle" text="Loading details…" />
    );
  }

  if (isError) return <ErrorMessage message={error?.message} />;
  if (!data) return null;

  return <Chart playlistDetail={data} name={playlist.name} />;
}

export default PlaylistDetails;
