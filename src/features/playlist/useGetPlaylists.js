import { useQueryClient, useQuery } from "@tanstack/react-query";
import { playListSearch as getPlaylistApi } from "../../services/spotifyApi";
export function useGetPlaylists() {
  const queryClient = useQueryClient();
  let queryName = queryClient.getQueryCache();
  let qkey = queryName.queries.at(-1).queryKey;
  //   const data = queryClient.getQueryData({ type: "active" });
  //   return data?.playlists.items;
  const {
    isLoading,
    data: playlists,
    error,
    status,
  } = useQuery({
    queryKey: qkey,
    queryFn: () => getPlaylistApi(qkey[1]),
    enabled: qkey[1].length > 0 ? true : false,
  });
  return { isLoading, playlists, error, status };
}
