import { useEffect, useMemo, useState } from "react"
import { Badge } from "../components/ui/Badge"
import { Button } from "../components/Button"
import { EmptyState } from "../components/ui/EmptyState"
import { LoadingState } from "../components/ui/LoadingState"
import { PageSection } from "../components/ui/PageSection"
import { SimpleTable } from "../components/ui/SimpleTable"
import type { Column } from "../components/ui/SimpleTable"
import { getEventi } from "../sevices/apiEvento"
import { getMe, getUtenti } from "../sevices/apiUser"

import {
  deleteIscrizione,
  getIscrizioni,
  postIscrizione,
  updateIscrizione,
} from "../sevices/apiIscrizione"
import type { Utente } from "../types/typeUtente"
import type { Evento } from "../types/typeEvento"
import type {
  CreateIscrizionePayload,
  Iscrizione,
  UpdateIscrizionePayload,
} from "../types/typeIscrizione"

export const IscrizioniPage = () => {
  const [iscrizioni, setIscrizioni] = useState<Iscrizione[]>([])
  const [utenti, setUtenti] = useState<Utente[]>([])
  const [utenteLoggato, setUtenteLoggato] = useState<Utente | null>(null)
  const [eventi, setEventi] = useState<Evento[]>([])

  const [loading, setLoading] = useState(true)
  const [messaggio, setMessaggio] = useState("")
  const [errore, setErrore] = useState("")

  const [utenteId, setUtenteId] = useState("")
  const [eventoId, setEventoId] = useState("")
  const [checkin, setCheckin] = useState(false)
  const [oraCheckin, setOraCheckin] = useState("")

  const [iscrizioneInModifica, setIscrizioneInModifica] =
    useState<Iscrizione | null>(null);

  const isOrganizzatore = utenteLoggato?.ruolo === "organizzatore"

  const loadData = async () => {
    setLoading(true)
    setErrore("")

    const [iscrizioniData, utentiData, eventiData, meData] = await Promise.all([
      getIscrizioni(),
      getUtenti(),
      getEventi(),
      getMe(),
    ]);

    setIscrizioni(iscrizioniData)
    setUtenti(utentiData)
    setEventi(eventiData)
    setUtenteLoggato(meData)

    if (meData && meData.ruolo === "dipendente") {
        setUtenteId(String(meData.id))
    }
    setLoading(false)
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => { 
    setUtenteId(utenteLoggato?.ruolo === "dipendente" ? String(utenteLoggato.id) : "");
    setEventoId("");
    setCheckin(false);
    setOraCheckin("");
    setIscrizioneInModifica(null);
  };

  const utentiMap = useMemo(() => {
    return new Map(
      utenti.map((utente) => [
        utente.id,
        `${utente.first_name} ${utente.last_name}`,
      ])
    );
  }, [utenti])

  const eventiMap = useMemo(() => {
    return new Map(eventi.map((evento) => [evento.id, evento.titolo]))
  }, [eventi])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessaggio("")
    setErrore("")

    if (!eventoId) {
        setErrore("Seleziona un evento.");
        return;
    }

    if (isOrganizzatore && !utenteId) {
        setErrore("Seleziona un utente.");
        return;
    }

    if (iscrizioneInModifica) {
      const payload: UpdateIscrizionePayload = {
        utente: Number(utenteId),
        evento: Number(eventoId),
        checkin,
        ora_checkin: checkin ? oraCheckin || null : null,
      };

      const iscrizioneAggiornata = await updateIscrizione(
        iscrizioneInModifica.id,
        payload
      );

      if (!iscrizioneAggiornata) {
        setErrore("Errore durante la modifica dell'iscrizione.");
        return;
      }

      setIscrizioni((prev) =>
        prev.map((iscrizione) =>
          iscrizione.id === iscrizioneAggiornata.id
            ? iscrizioneAggiornata
            : iscrizione
        )
      );

      setMessaggio("Iscrizione aggiornata con successo.");
      resetForm();
      return;
    }

    const payload: CreateIscrizionePayload = {
      utente: Number(utenteId),
      evento: Number(eventoId),
      checkin,
      ora_checkin: checkin ? oraCheckin || null : null,
    };

    const nuovaIscrizione = await postIscrizione(payload)

    if (!nuovaIscrizione) {
      setErrore("Errore durante la creazione dell'iscrizione.")
      return
    }

    setIscrizioni((prev) => [...prev, nuovaIscrizione])
    setMessaggio("Iscrizione creata con successo.")
    resetForm()
  };

  const handleEdit = (iscrizione: Iscrizione) => {
    setIscrizioneInModifica(iscrizione)
    setUtenteId(String(iscrizione.utente))
    setEventoId(String(iscrizione.evento))
    setCheckin(iscrizione.checkin)
    setOraCheckin(iscrizione.ora_checkin ?? "")
    setMessaggio("")
    setErrore("")
  };

  const handleDelete = async (id: number) => {
    setMessaggio("");
    setErrore("");

    const conferma = window.confirm(
      "Vuoi davvero eliminare questa iscrizione?"
    );
    if (!conferma) return

    const eliminata = await deleteIscrizione(id)

    if (!eliminata) {
      setErrore("Errore durante l'eliminazione dell'iscrizione.")
      return
    }

    setIscrizioni((prev) => prev.filter((iscrizione) => iscrizione.id !== id))

    if (iscrizioneInModifica?.id === id) {
      resetForm()
    }

    setMessaggio("Iscrizione eliminata con successo.")
  };

  const columns: Column<Iscrizione>[] = [
    {
      key: "utente",
      header: "Utente",
      render: (row) => utentiMap.get(row.utente) ?? `Utente #${row.utente}`,
    },
    {
      key: "evento",
      header: "Evento",
      render: (row) => eventiMap.get(row.evento) ?? `Evento #${row.evento}`,
    },
    {
      key: "checkin",
      header: "Check-in",
      render: (row) => (
        <Badge variant={row.checkin ? "success" : "default"}>
          {row.checkin ? "Effettuato" : "Non effettuato"}
        </Badge>
      ),
    },
    {
      key: "ora_checkin",
      header: "Ora check-in",
      render: (row) => row.ora_checkin || "-",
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
        title="Gestione iscrizioni"
        subtitle="Crea, modifica ed elimina le iscrizioni agli eventi"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isOrganizzatore &&(
                <div className="space-y-2">
              <label
                htmlFor="utente"
                className="text-sm font-medium text-gray-700"
              >
                Utente
              </label>
              <select
                id="utente"
                value={utenteId}
                onChange={(event) => setUtenteId(event.target.value)}
                className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="">Seleziona utente</option>
                {utenti.map((utente) => (
                  <option key={utente.id} value={utente.id}>
                    {utente.first_name} {utente.last_name}
                  </option>
                ))}
              </select>
            </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="evento"
                className="text-sm font-medium text-gray-700"
              >
                Evento
              </label>
              <select
                id="evento"
                value={eventoId}
                onChange={(event) => setEventoId(event.target.value)}
                className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="">Seleziona evento</option>
                {eventi.map((evento) => (
                  <option key={evento.id} value={evento.id}>
                    {evento.titolo}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={checkin}
              onChange={(event) => setCheckin(event.target.checked)}
            />
            Check-in effettuato
          </label>

          {checkin && (
            <div className="max-w-xs space-y-2">
              <label
                htmlFor="ora_checkin"
                className="text-sm font-medium text-gray-700"
              >
                Ora check-in
              </label>
              <input
                id="ora_checkin"
                type="time"
                value={oraCheckin}
                onChange={(event) => setOraCheckin(event.target.value)}
                className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
          )}

          {errore && <p className="text-sm text-red-500">{errore}</p>}
          {messaggio && <p className="text-sm text-green-600">{messaggio}</p>}

          <div className="flex gap-2">
            <Button type="submit">
              {iscrizioneInModifica ? "Salva modifiche" : "Crea iscrizione"}
            </Button>

            {iscrizioneInModifica && (
              <Button type="button" onClick={resetForm}>
                Annulla modifica
              </Button>
            )}
          </div>
        </form>
      </PageSection>

      <PageSection
        title="Elenco iscrizioni"
        subtitle="Tabella completa delle iscrizioni registrate"
      >
        {loading ? (
          <LoadingState text="Caricamento iscrizioni..." />
        ) : iscrizioni.length === 0 ? (
          <EmptyState
            title="Nessuna iscrizione trovata"
            description="Non ci sono iscrizioni registrate nel sistema."
          />
        ) : (
          <SimpleTable data={iscrizioni} columns={columns} />
        )}
      </PageSection>
    </div>
  );
};