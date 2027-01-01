import { useIsFocused } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface Query<T> {
  /** Undefined until the first load succeeds. */
  data: T | undefined;
  error: string | undefined;
  isRefreshing: boolean;
  refresh: () => Promise<void>;
}

/**
 * Loads data each time the screen gains focus and keeps the last result on screen meanwhile.
 * `load` must keep the same identity between renders: a module function or a useCallback.
 */
export function useQuery<T>(load: () => Promise<T>): Query<T> {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string>();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const latestRequest = useRef(0);
  const isFocused = useIsFocused();

  const run = useCallback(async () => {
    const request = ++latestRequest.current;
    try {
      const result = await load();
      if (request !== latestRequest.current) return;
      setData(result);
      setError(undefined);
    } catch (cause) {
      if (request !== latestRequest.current) return;
      setError(cause instanceof Error ? cause.message : 'Something went wrong. Try again.');
    }
  }, [load]);

  // Focus state, not useFocusEffect: a redirect can blur a new screen without a later focus event.
  useEffect(() => {
    if (!isFocused) return;
    void run();
    return () => {
      // Ignore a response that arrives after the screen loses focus.
      latestRequest.current++;
    };
  }, [isFocused, run]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await run();
    setIsRefreshing(false);
  }, [run]);

  return { data, error, isRefreshing, refresh };
}
