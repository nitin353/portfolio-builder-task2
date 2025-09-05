import { Link, Outlet, useLocation } from "react-router-dom";

export default function App(){
  const loc = useLocation();
  return (
    <div>
      <nav className="bg-white border-b">
        <div className="container flex items-center gap-4 py-3">
          <Link to="/" className="text-lg font-bold">Portfolio Builder</Link>
          <div className="ml-auto flex gap-3">
            <Link className={`btn ${loc.pathname === "/" ? "btn-primary":""}`} to="/">Templates</Link>
            <Link className={`btn ${loc.pathname.startsWith("/create") ? "btn-primary":""}`} to="/create">Create</Link>
            <Link className={`btn ${loc.pathname.startsWith("/professionals") ? "btn-primary":""}`} to="/professionals">Professionals</Link>
          </div>
        </div>
      </nav>
      <main className="container py-6">
        <Outlet />
      </main>
      <footer className="text-center text-sm text-gray-500 py-6">© {new Date().getFullYear()} Portfolio Builder</footer>
    </div>
  );
}
