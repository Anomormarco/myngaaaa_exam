import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client.js';

export function useFetch(path, options = {}) {
  const [data, setData] = useState(options.initialData ?? []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refetch = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await api(path);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api(path)
      .then((result) => active && setData(result))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [path]);

  return { data, setData, loading, error, refetch };
}
