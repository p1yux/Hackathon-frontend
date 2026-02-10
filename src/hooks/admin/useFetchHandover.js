'use client';

import { useState, useEffect } from 'react';

export function useFetchHandovers() {
  const [handovers, setHandovers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHandovers = async () => {
    try {
      setLoading(true);
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/handover/data`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch handovers');
      }
      
      const data = await response.json();
      setHandovers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      setHandovers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHandovers();
  }, []);

  return { handovers, loading, error, refetch: fetchHandovers };
}

export function useFetchHandoverById(handoverId) {
  const [handover, setHandover] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!handoverId) return;

    const fetchHandover = async () => {
      try {
        setLoading(true);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
        const response = await fetch(`${baseUrl}/api/handover/${handoverId}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch handover details');
        }
        
        const data = await response.json();
        setHandover(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setHandover(null);
      } finally {
        setLoading(false);
      }
    };

    fetchHandover();
  }, [handoverId]);

  return { handover, loading, error };
}
