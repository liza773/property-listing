import { useMemo, useState } from 'react';
import { useProperties } from '../context/PropertyContext';
import Navbar from '../components/Navbar';
import FilterBar from '../components/FilterBar';
import PropertyCard from '../components/PropertyCard';
import PropertyModal from '../components/PropertyModal'; // ⬅ add this
import type { Property } from '../types/property';

export default function ListingsPage() {
  const { properties, query, typeFilter } = useProperties();
  const [selected, setSelected] = useState<Property | null>(null); // now useful ✅

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      const matchesType = typeFilter === 'All' || p.type === typeFilter;
      const matchesQuery =
        !q ||
        [p.name, p.location, p.description].some((s) =>
          s.toLowerCase().includes(q)
        );
      return matchesType && matchesQuery;
    });
  }, [properties, query, typeFilter]);

  return (
    <>
      <Navbar />
      <FilterBar />
      <main style={{ padding: 16, display: 'grid', gap: 12 }}>
        {filtered.map((p) => (
          <PropertyCard key={p.id} p={p} onView={setSelected} />
        ))}
        {filtered.length === 0 && <div>No properties found.</div>}
      </main>

      {selected && (
        <PropertyModal p={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
