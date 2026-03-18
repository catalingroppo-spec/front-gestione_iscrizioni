import { Link, Outlet } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";
import { Navbar } from "../components/Navbar";
import { getAccessToken } from "../utils/token";
import { logoutUser } from "../sevices/auth";
import { Button } from "../components/Button";

export const MainLayout = () => {
  const token = getAccessToken();

  const handleLogout = () => {
    logoutUser();
    window.location.reload();
  };

  return (
    <div className="grid grid-rows-[auto_1fr] min-h-screen">
      <header className="bg-gray-800 flex items-center justify-between gap-4 p-4 border-b border-gray-300">
        <div className="flex gap-4">
          <Link to="/" className="text-white text-xl font-semibold">
            Gestione Centro Sportivo
          </Link>
        </div>

        <div>
          {token ? (
            <Button type="button" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <LoginForm />
          )}
        </div>
      </header>

      <main className="ml-1 mr-1">
        <Navbar />
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};