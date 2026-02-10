'use client';

import { useState, useEffect } from 'react';

export function useLostItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLostItems = async () => {
      try {
        setLoading(true);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
        const response = await fetch(`${baseUrl}/api/item/status/LOST/`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch lost items');
        }
        
        const data = await response.json();
        setItems(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLostItems();
  }, []);

  return { items, loading, error };
}
