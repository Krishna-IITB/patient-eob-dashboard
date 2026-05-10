import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <Link to="/" className="brand">
            <span className="brand-mark">+</span>
            <span>Patient Benefits & EOB</span>
          </Link>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
