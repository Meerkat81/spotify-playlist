import { useQuery } from "@tanstack/react-query";
import { searchPlaylists } from "../../services/spotifyApi";

export const MIN_SEARCH_LENGTH = 3;

// Single source of truth for playlist search, keyed on the (debounced) term and
// page. keepPreviousData avoids a flash of empty table while paging.
export function useSearchPlaylists(term, page = 0) {
  const trimmed = term.trim();
  const enabled = trimmed.length >= MIN_SEARCH_LENGTH;

  const query = useQuery({
    queryKey: ["playlists", trimmed, page],
    queryFn: () => searchPlaylists(trimmed, page),
    enabled,
    keepPreviousData: true,
  });

  return { ...query, enabled };
}
