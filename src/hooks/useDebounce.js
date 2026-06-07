import { useEffect, useState } from "react";

// Returns `value` only after it has stopped changing for `delay` ms, so we don't
// fire an API request on every keystroke.
export function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
