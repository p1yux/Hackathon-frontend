'use client';

import { useState, useEffect } from 'react';

export function useClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchClaims = async () => {
    try {
      setLoading(true);
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/claims/all`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch claims');
      }
      
      const data = await response.json();
      setClaims(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      setClaims([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  return { claims, loading, error, refetch: fetchClaims };
}

export function useClaimById(claimId) {
  const [claim, setClaim] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!claimId) return;

    const fetchClaim = async () => {
      try {
        setLoading(true);
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
        const response = await fetch(`${baseUrl}/api/claim/${claimId}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch claim details');
        }
        
        const data = await response.json();
        setClaim(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setClaim(null);
      } finally {
        setLoading(false);
      }
    };

    fetchClaim();
  }, [claimId]);

  return { claim, loading, error };
}
