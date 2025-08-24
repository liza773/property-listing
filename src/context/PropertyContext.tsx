import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Property, PropertyType } from '../types/property';
import { SEED } from '../data/seed';

type Ctx = {
  properties: Property[];
  addProperty: (p: Omit<Property, 'id'>) => void;
  query: string; setQuery: (q: string) => void;
  typeFilter: PropertyType | 'All'; setTypeFilter: (t: PropertyType | 'All') => void;
};

const PropertyContext = createContext<Ctx | null>(null);
export const useProperties = () => useContext(PropertyContext)!;

export function PropertyProvider({ children }: { children: React.ReactNode }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<PropertyType | 'All'>('All');

  useEffect(() => {
    // simulate API load
    const timer = setTimeout(() => setProperties(SEED), 300);
    return () => clearTimeout(timer);
  }, []);

  const addProperty = (p: Omit<Property, 'id'>) =>
    setProperties(prev => [{ ...p, id: crypto.randomUUID() }, ...prev]);

  const value = useMemo(
    () => ({ properties, addProperty, query, setQuery, typeFilter, setTypeFilter }),
    [properties, query, typeFilter]
  );

  return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>;
}
