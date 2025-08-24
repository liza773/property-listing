import { useTheme } from '../context/ThemeContext';
import { useProperties } from '../context/PropertyContext';

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const { query, setQuery } = useProperties();

  return (
    <header
      style={{
        padding: '12px 16px',
        display: 'flex',
        gap: 12,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <strong>Property Listing</strong>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, location, description"
        style={{ flex: 1, margin: '0 12px', padding: 8 }}
      />

      <button onClick={toggle} style={{ padding: '8px 12px' }}>
        {theme === 'dark' ? 'Light' : 'Dark'} Mode
      </button>
    </header>
  );
}
