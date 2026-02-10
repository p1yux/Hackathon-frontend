'use client';

import { useState, useEffect } from 'react';

export function useFoundItemById(id) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchFoundItem = async () => {
      try {
        setLoading(true);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
        const response = await fetch(`${baseUrl}/api/item/${id}/`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch item details');
        }
        
        const data = await response.json();
        setItem(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setItem(null);
      } finally {
        setLoading(false);
      }
    };

    fetchFoundItem();
  }, [id]);

  return { item, loading, error };
}
