// src/hooks/useProducts.js
import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from '../lib/shopify';

export function useProducts({ search = '', filter = 'All' } = {}) {
  const [allProducts, setAllProducts]     = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts({ first: 50, query: search || undefined });
      setAllProducts(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { load(); }, [load]);

  const products = filter && filter !== 'All'
    ? allProducts.filter(p => p.type === filter)
    : allProducts;

  const types = ['All', ...new Set(allProducts.map(p => p.type).filter(Boolean))];

  return { products, types, loading, error, reload: load };
}
