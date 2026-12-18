import { useCallback, useEffect, useState } from 'react';
import { fetchCareersFromSheet } from '../services/careerApi';

export function useOpportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refetch = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchCareersFromSheet();
      setOpportunities(data);
    } catch (caughtError) {
      setOpportunities([]);
      setError(caughtError.message || 'Unable to load opportunities right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return {
    opportunities,
    loading,
    error,
    refetch,
  };
}
