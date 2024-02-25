import { useQuery } from "@tanstack/react-query";
import { playListSearch as getPlaylistApi } from "../../services/spotifyApi";
import { useState } from "react";

export function useSearchPlaylists() {
  const [term, setTerm] = useState("");

  const {
    isLoading,
    data: playlists,
    error,
  } = useQuery({
    queryKey: ["playlists", term],
    queryFn: () => getPlaylistApi(term),
    enabled: term ? true : false,
  });
  return { isLoading, error, playlists, setTerm, term };
}
