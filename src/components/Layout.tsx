import { Outlet, Link, useLocation } from "react-router";

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="relative h-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1631945788919-24e76faead25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYWNyYW1lJTIwY29sb3JmdWwlMjB0aHJlYWRzfGVufDF8fHx8MTc3NTg3OTkwMXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Linhas de macramê coloridas"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30" />

        <div className="relative h-full flex flex-col justify-between p-6">
          <h1 className="text-3xl text-white">Compra Coletiva de Linhas</h1>

          <nav className="flex gap-6">
            <Link
              to="/"
              className={`text-white transition-colors ${
                location.pathname === "/" ? "opacity-100" : "opacity-70 hover:opacity-100"
              }`}
            >
              Início
            </Link>
            <Link
              to="/cadastrar-comprador"
              className={`text-white transition-colors ${
                location.pathname === "/cadastrar-comprador" ? "opacity-100" : "opacity-70 hover:opacity-100"
              }`}
            >
              Cadastrar Comprador
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
