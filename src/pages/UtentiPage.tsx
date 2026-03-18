import { useEffect, useState } from "react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { Input } from "../components/Input";
import { LoadingState } from "../components/ui/LoadingState";
import { PageSection } from "../components/ui/PageSection";
import { SimpleTable } from "../components/ui/SimpleTable";
import type { Column } from "../components/ui/SimpleTable";
import {
  deleteUtente,
  getUtenti,
  postUtenti,
  updateUtente,
} from "../sevices/apiUser";
import type {
  CreateUtentePayload,
  UpdateUtentePayload,
  Utente,
} from "../types/typeUtente";

export const UtentiPage = () => {
  const [utenti, setUtenti] = useState<Utente[]>([]);
  const [loading, setLoading] = useState(true);
  const [messaggio, setMessaggio] = useState("");
  const [errore, setErrore] = useState("");

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [ruolo, setRuolo] = useState("");
  const [password, setPassword] = useState("");

  const [utenteInModifica, setUtenteInModifica] = useState<Utente | null>(null);

  const loadUtenti = async () => {
    setLoading(true);
    setErrore("");

    const data = await getUtenti();
    setUtenti(data);

    setLoading(false);
  };

  useEffect(() => {
    loadUtenti();
  }, []);

  const resetForm = () => {
    setEmail("");
    setFirstName("");
    setLastName("");
    setRuolo("");
    setPassword("");
    setUtenteInModifica(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessaggio("");
    setErrore("");

    if (!email || !firstName || !lastName || !ruolo) {
      setErrore("Compila tutti i campi obbligatori.");
      return;
    }

    if (!utenteInModifica && !password) {
      setErrore("La password è obbligatoria.");
      return;
    }

    if (utenteInModifica) {
      const payload: UpdateUtentePayload = {
        email,
        first_name: firstName,
        last_name: lastName,
        ruolo,
      };

      const utenteAggiornato = await updateUtente(utenteInModifica.id, payload);

      if (!utenteAggiornato) {
        setErrore("Errore durante la modifica dell'utente.");
        return;
      }

      setUtenti((prev) =>
        prev.map((utente) =>
          utente.id === utenteAggiornato.id ? utenteAggiornato : utente
        )
      );

      setMessaggio("Utente aggiornato con successo.");
      resetForm();
      return;
    }

    const payload: CreateUtentePayload = {
      email,
      first_name: firstName,
      last_name: lastName,
      ruolo,
      password,
    };

    const nuovoUtente = await postUtenti(payload);

    if (!nuovoUtente) {
      setErrore("Errore durante la creazione dell'utente.");
      return;
    }

    setUtenti((prev) => [...prev, nuovoUtente]);
    setMessaggio("Utente creato con successo.");
    resetForm();
  };

  const handleEdit = (utente: Utente) => {
    setUtenteInModifica(utente);
    setEmail(utente.email);
    setFirstName(utente.first_name);
    setLastName(utente.last_name);
    setRuolo(utente.ruolo);
    setMessaggio("");
    setErrore("");
  };

  const handleDelete = async (id: number) => {
    setMessaggio("");
    setErrore("");

    const conferma = window.confirm("Vuoi davvero eliminare questo utente?");
    if (!conferma) return;

    const eliminato = await deleteUtente(id);

    if (!eliminato) {
      setErrore("Errore durante l'eliminazione dell'utente.");
      return;
    }

    setUtenti((prev) => prev.filter((utente) => utente.id !== id));

    if (utenteInModifica?.id === id) {
      resetForm();
    }

    setMessaggio("Utente eliminato con successo.");
  };

  const columns: Column<Utente>[] = [
    {
      key: "nomeCompleto",
      header: "Nome",
      render: (row) => `${row.first_name} ${row.last_name}`,
    },
    {
      key: "email",
      header: "Email",
    },
    {
      key: "ruolo",
      header: "Ruolo",
      render: (row) => (
        <Badge variant="default">
          {row.ruolo}
        </Badge>
      ),
    },
    {
      key: "stato",
      header: "Stato",
      render: (row) => (
        <Badge variant={row.is_active ? "success" : "danger"}>
          {row.is_active ? "Attivo" : "Disattivo"}
        </Badge>
      ),
    },
    {
      key: "azioni",
      header: "Azioni",
      render: (row) => (
        <div className="flex gap-2">
          <Button type="button" onClick={() => handleEdit(row)}>
            Modifica
          </Button>
          <Button type="button" onClick={() => handleDelete(row.id)}>
            Elimina
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageSection
        title="Gestione utenti"
        subtitle="Crea, modifica ed elimina gli utenti del sistema"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <Input
              id="first_name"
              label="Nome"
              type="text"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />

            <Input
              id="last_name"
              label="Cognome"
              type="text"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />

            <Input
              id="ruolo"
              label="Ruolo"
              type="text"
              value={ruolo}
              onChange={(event) => setRuolo(event.target.value)}
            />

            {!utenteInModifica && (
              <Input
                id="password"
                label="Password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            )}
          </div>

          {errore && <p className="text-sm text-red-500">{errore}</p>}
          {messaggio && <p className="text-sm text-green-600">{messaggio}</p>}

          <div className="flex gap-2">
            <Button type="submit">
              {utenteInModifica ? "Salva modifiche" : "Crea utente"}
            </Button>

            {utenteInModifica && (
              <Button type="button" onClick={resetForm}>
                Annulla modifica
              </Button>
            )}
          </div>
        </form>
      </PageSection>

      <PageSection
        title="Elenco utenti"
        subtitle="Tabella completa degli utenti registrati"
      >
        {loading ? (
          <LoadingState text="Caricamento utenti..." />
        ) : utenti.length === 0 ? (
          <EmptyState
            title="Nessun utente trovato"
            description="Non ci sono utenti registrati nel sistema."
          />
        ) : (
          <SimpleTable data={utenti} columns={columns} />
        )}
      </PageSection>
    </div>
  );
};