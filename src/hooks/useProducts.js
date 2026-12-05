// src/hooks/useProducts.js
// Loads up to 250 products once, then search + category filtering happen client-side (instant).
import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchProducts } from '../lib/shopify';

export function useProducts({ search = '', filter = 'All' } = {}) {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setAllProducts(await fetchProducts({ first: 250 }));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const products = useMemo(() => {
    const terms = search.toLowerCase().split(/\s+/).filter(Boolean);
    return allProducts.filter(p => {
      if (filter && filter !== 'All' && p.type !== filter) return false;
      if (!terms.length) return true;
      const hay = `${p.title} ${p.type} ${(p.tags || []).join(' ')}`.toLowerCase();
      return terms.every(t => hay.includes(t));
    });
  }, [allProducts, search, filter]);

  const types = useMemo(
    () => ['All', ...[...new Set(allProducts.map(p => p.type).filter(Boolean))].sort()],
    [allProducts]
  );

  return { products, types, loading, error, reload: load };
}
