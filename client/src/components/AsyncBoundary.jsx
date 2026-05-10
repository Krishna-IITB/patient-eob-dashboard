// Small helper that handles the loading / error / empty states uniformly
// so every page doesn't repeat the same if/else ladder.
export default function AsyncBoundary({ loading, error, children }) {
  if (loading) return <div className="state">Loading…</div>;
  if (error) return <div className="state state--error">Error: {error}</div>;
  return children;
}
