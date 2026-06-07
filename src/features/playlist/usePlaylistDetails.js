import { useQuery } from "@tanstack/react-query";
import { getPlayListDetails } from "../../services/spotifyApi";

export function usePlaylistDetails(id) {
  return useQuery({
    queryKey: ["playlist-details", id],
    queryFn: () => getPlayListDetails(id),
    enabled: !!id,
  });
}
