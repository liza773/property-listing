import { useProperties } from '../context/PropertyContext';
import type { PropertyType } from '../types/property';

const TYPES: (PropertyType | 'All')[] = [
  'All',
  'Apartment',
  'House',
  'Studio',
  'Villa',
  'Office',
];

export default function FilterBar() {
  const { typeFilter, setTypeFilter } = useProperties();

  return (
    <div style={{ padding: 12, display: 'flex', gap: 8 }}>
      <label>Type:</label>
      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value as PropertyType | 'All')}
      >
        {TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </div>
  );
}
