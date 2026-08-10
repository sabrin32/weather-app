import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ paddingTop: '80px', textAlign: 'center' }}>
      <span className="eyebrow">Off the map</span>
      <h1>404 — No station here</h1>
      <p>That coordinate isn't on the log.</p>
      <Link to="/" className="btn btn-primary">
        Back to the Dashboard
      </Link>
    </div>
  );
}
