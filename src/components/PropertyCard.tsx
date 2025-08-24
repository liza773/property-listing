import type { Property } from '../types/property';

export default function PropertyCard({
  p,
  onView,
}: {
  p: Property;
  onView: (p: Property) => void;
}) {
  return (
    <div
      style={{
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: 12,
        display: 'flex',
        gap: 12,
        background: 'var(--card)',
      }}
    >
      {p.imageUrl && (
        <img
          src={p.imageUrl}
          alt={p.name}
          style={{
            width: 120,
            height: 90,
            objectFit: 'cover',
            borderRadius: 6,
          }}
        />
      )}

      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '4px 0' }}>{p.name}</h3>
        <div style={{ fontSize: 12, opacity: 0.8 }}>
          {p.type} · {p.location}
        </div>
        <div style={{ marginTop: 6 }}>
          <strong>₹ {p.price.toLocaleString()}</strong>
        </div>
        <p style={{ marginTop: 6 }}>{p.description}</p>
        <button
          onClick={() => onView(p)}
          style={{ marginTop: 8, padding: '6px 10px' }}
        >
          View
        </button>
      </div>
    </div>
  );
}
