'use client';

import { useState, useEffect } from 'react';

export function useFoundItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFoundItems = async () => {
      try {
        setLoading(true);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
        const response = await fetch(`${baseUrl}/api/item/status/FOUND/`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch found items');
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

    fetchFoundItems();
  }, []);

  return { items, loading, error };
}
