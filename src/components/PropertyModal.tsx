import type { Property } from '../types/property';

export default function PropertyModal({
  p,
  onClose,
}: {
  p: Property;
  onClose: () => void;
}) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'grid',
        placeItems: 'center',
        padding: 16,
      }}
    >
      <div
        style={{
          background: 'var(--bg)',
          color: 'var(--fg)',
          maxWidth: 700,
          width: '100%',
          borderRadius: 10,
          padding: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2>{p.name}</h2>
          <button onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {p.imageUrl && (
          <img
            src={p.imageUrl}
            alt={p.name}
            style={{
              width: '100%',
              height: 240,
              objectFit: 'cover',
              borderRadius: 8,
            }}
          />
        )}

        <p style={{ marginTop: 8 }}>{p.description}</p>
        <p>
          <strong>Type:</strong> {p.type} · <strong>Location:</strong>{' '}
          {p.location} · <strong>Price:</strong> ₹ {p.price.toLocaleString()}
        </p>

        {p.coordinates && (
          <div style={{ marginTop: 12 }}>
            <iframe
              title="map"
              style={{ width: '100%', height: 240, border: 0, borderRadius: 8 }}
              src={`https://maps.google.com/?q=${p.coordinates.lat},${p.coordinates.lng}&output=embed`}
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  );
}

