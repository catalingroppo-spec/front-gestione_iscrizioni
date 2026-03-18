import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Utente } from "../types/typeUtente";
import { getMe } from "../sevices/apiUser";

export const Navbar = () => {

  const [utenteLoggato, setUtenteLoggato] = useState<Utente | null>(null);
  useEffect(() => {
    const loadMe = async () => {
      const data = await getMe();
      setUtenteLoggato(data);
    };

    loadMe();
  }, []);

  const isOrganizzatore = utenteLoggato?.ruolo === "organizzatore";

  return (
    <nav className="flex p-4">
      <Link
        className="px-4 py-2 bg-blue-500 text-white rounded-l-lg hover:bg-blue-600"
        to="/"
      >
        Dashboard
      </Link>

      {isOrganizzatore && (
        <Link
        className="px-4 py-2 bg-blue-500 text-white  hover:bg-blue-600"
        to="/utenti"
      >
        Utenti
      </Link>
      )}

      <Link
        className="px-4 py-2 bg-blue-500 text-white  hover:bg-blue-600"
        to="/eventi"
      >
        Eventi
      </Link>
      
      <Link
        className="px-4 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600"
        to={"/iscrizioni"}
      >
        Iscrizioni
      </Link>
    </nav>
  );
};