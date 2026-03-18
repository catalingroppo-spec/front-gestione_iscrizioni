import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { Input } from "../components/Input";
import { LoadingState } from "../components/ui/LoadingState";
import { PageSection } from "../components/ui/PageSection";
import { SimpleTable } from "../components/ui/SimpleTable";
import type { Column } from "../components/ui/SimpleTable";
import {
  deleteEvento,
  getEventi,
  postEvento,
  updateEvento,
} from "../sevices/apiEvento";
import type {
  CreateEventoPayload,
  Evento,
  UpdateEventoPayload,
} from "../types/typeEvento";

export const EventiPage = () => {
  const [eventi, setEventi] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);
  const [messaggio, setMessaggio] = useState("");
  const [errore, setErrore] = useState("");

  const [titolo, setTitolo] = useState("");
  const [data, setData] = useState("");
  const [descrizione, setDescrizione] = useState("");

  const [eventoInModifica, setEventoInModifica] = useState<Evento | null>(null);

  const loadEventi = async () => {
    setLoading(true);
    setErrore("");

    const dataEventi = await getEventi();
    setEventi(dataEventi);

    setLoading(false);
  };

  useEffect(() => {
    loadEventi();
  }, []);

  const resetForm = () => {
    setTitolo("");
    setData("");
    setDescrizione("");
    setEventoInModifica(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessaggio("");
    setErrore("");

    if (!titolo || !data || !descrizione) {
      setErrore("Compila tutti i campi obbligatori.");
      return;
    }

    if (eventoInModifica) {
      const payload: UpdateEventoPayload = {
        titolo,
        data,
        descrizione,
      };

      const eventoAggiornato = await updateEvento(eventoInModifica.id, payload);

      if (!eventoAggiornato) {
        setErrore("Errore durante la modifica dell'evento.");
        return;
      }

      setEventi((prev) =>
        prev.map((evento) =>
          evento.id === eventoAggiornato.id ? eventoAggiornato : evento
        )
      );

      setMessaggio("Evento aggiornato con successo.");
      resetForm();
      return;
    }

    const payload: CreateEventoPayload = {
      titolo,
      data,
      descrizione,
    };

    const nuovoEvento = await postEvento(payload);

    if (!nuovoEvento) {
      setErrore("Errore durante la creazione dell'evento.");
      return;
    }

    setEventi((prev) => [...prev, nuovoEvento]);
    setMessaggio("Evento creato con successo.");
    resetForm();
  };

  const handleEdit = (evento: Evento) => {
    setEventoInModifica(evento);
    setTitolo(evento.titolo);
    setData(evento.data);
    setDescrizione(evento.descrizione);
    setMessaggio("");
    setErrore("");
  };

  const handleDelete = async (id: number) => {
    setMessaggio("");
    setErrore("");

    const conferma = window.confirm("Vuoi davvero eliminare questo evento?");
    if (!conferma) return;

    const eliminato = await deleteEvento(id);

    if (!eliminato) {
      setErrore("Errore durante l'eliminazione dell'evento.");
      return;
    }

    setEventi((prev) => prev.filter((evento) => evento.id !== id));

    if (eventoInModifica?.id === id) {
      resetForm();
    }

    setMessaggio("Evento eliminato con successo.");
  };

  const columns: Column<Evento>[] = [
    {
      key: "titolo",
      header: "Titolo",
    },
    {
      key: "data",
      header: "Data",
      render: (row) => new Date(row.data).toLocaleDateString("it-IT"),
    },
    {
      key: "descrizione",
      header: "Descrizione",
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
        title="Gestione eventi"
        subtitle="Crea, modifica ed elimina gli eventi del centro sportivo"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              id="titolo"
              label="Titolo"
              type="text"
              value={titolo}
              onChange={(event) => setTitolo(event.target.value)}
            />

            <Input
              id="data"
              label="Data"
              type="date"
              value={data}
              onChange={(event) => setData(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="descrizione" className="text-sm font-medium text-gray-700">
              Descrizione
            </label>
            <textarea
              id="descrizione"
              value={descrizione}
              onChange={(event) => setDescrizione(event.target.value)}
              className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-gray-400"
              rows={4}
            />
          </div>

          {errore && <p className="text-sm text-red-500">{errore}</p>}
          {messaggio && <p className="text-sm text-green-600">{messaggio}</p>}

          <div className="flex gap-2">
            <Button type="submit">
              {eventoInModifica ? "Salva modifiche" : "Crea evento"}
            </Button>

            {eventoInModifica && (
              <Button type="button" onClick={resetForm}>
                Annulla modifica
              </Button>
            )}
          </div>
        </form>
      </PageSection>

      <PageSection
        title="Elenco eventi"
        subtitle="Tabella completa degli eventi registrati"
      >
        {loading ? (
          <LoadingState text="Caricamento eventi..." />
        ) : eventi.length === 0 ? (
          <EmptyState
            title="Nessun evento trovato"
            description="Non ci sono eventi registrati nel sistema."
          />
        ) : (
          <SimpleTable data={eventi} columns={columns} />
        )}
      </PageSection>
    </div>
  );
};