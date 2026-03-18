import { useEffect, useMemo, useState } from "react";
import { Badge } from "../components/ui/Badge";
import { DataCard } from "../components/ui/DataCard";
import { EmptyState } from "../components/ui/EmptyState";
import { LoadingState } from "../components/ui/LoadingState";
import { PageSection } from "../components/ui/PageSection";
import { SimpleTable } from "../components/ui/SimpleTable";
import type { Column } from "../components/ui/SimpleTable";
import { getEventi } from "../sevices/apiEvento";
import { getIscrizioni } from "../sevices/apiIscrizione";
import { getMe, getUtenti } from "../sevices/apiUser";
import type { Evento } from "../types/typeEvento";
import type { Iscrizione } from "../types/typeIscrizione";
import type { Utente } from "../types/typeUtente";

export const DashboardPage = () => {
  const [utenteLoggato, setUtenteLoggato] = useState<Utente | null>(null);
  const [utenti, setUtenti] = useState<Utente[]>([]);
  const [eventi, setEventi] = useState<Evento[]>([]);
  const [iscrizioni, setIscrizioni] = useState<Iscrizione[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);

    const meData = await getMe();
    const [eventiData, iscrizioniData] = await Promise.all([
      getEventi(),
      getIscrizioni(),
    ]);

    setUtenteLoggato(meData);
    setEventi(eventiData);
    setIscrizioni(iscrizioniData);

    if (meData?.ruolo === "organizzatore") {
      const utentiData = await getUtenti();
      setUtenti(utentiData);
    } else {
      setUtenti([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const isOrganizzatore = utenteLoggato?.ruolo === "organizzatore";

  const oggi = new Date();

  const eventiOrdinati = useMemo(() => {
    return [...eventi].sort(
      (a, b) => new Date(a.data).getTime() - new Date(b.data).getTime()
    );
  }, [eventi]);

  const eventiFuturi = useMemo(() => {
    return eventiOrdinati.filter((evento) => new Date(evento.data) >= oggi);
  }, [eventiOrdinati]);

  const mieIscrizioni = useMemo(() => {
    if (!utenteLoggato) return [];
    return iscrizioni.filter(
      (iscrizione) => iscrizione.utente === utenteLoggato.id
    );
  }, [iscrizioni, utenteLoggato]);

  const mieiEventi = useMemo(() => {
    const eventiIds = new Set(mieIscrizioni.map((iscrizione) => iscrizione.evento));
    return eventiOrdinati.filter((evento) => eventiIds.has(evento.id));
  }, [eventiOrdinati, mieIscrizioni]);

  const mieiCheckin = useMemo(() => {
    return mieIscrizioni.filter((iscrizione) => iscrizione.checkin).length;
  }, [mieIscrizioni]);

  const utentiAttivi = utenti.filter((utente) => utente.is_active).length;
  const organizzatori = utenti.filter(
    (utente) => utente.ruolo === "organizzatore"
  ).length;

  const eventiMap = useMemo(() => {
    return new Map(eventi.map((evento) => [evento.id, evento]));
  }, [eventi]);

  const columnsOrganizzatore: Column<Evento>[] = [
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
  ];

  const columnsDipendente: Column<Iscrizione>[] = [
    {
      key: "evento",
      header: "Evento",
      render: (row) => eventiMap.get(row.evento)?.titolo ?? `Evento #${row.evento}`,
    },
    {
      key: "data",
      header: "Data",
      render: (row) => {
        const evento = eventiMap.get(row.evento);
        return evento
          ? new Date(evento.data).toLocaleDateString("it-IT")
          : "-";
      },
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
  ];

  if (loading) {
    return <LoadingState text="Caricamento dashboard..." />;
  }

  if (!utenteLoggato) {
    return (
      <EmptyState
        title="Utente non disponibile"
        description="Non è stato possibile caricare i dati dell'utente loggato."
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageSection
        title="Dashboard"
        subtitle={`Benvenuto ${utenteLoggato.first_name} ${utenteLoggato.last_name}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {isOrganizzatore ? (
            <>
              <DataCard
                title="Utenti"
                items={[
                  { label: "Totale", value: utenti.length },
                  { label: "Attivi", value: utentiAttivi },
                  { label: "Organizzatori", value: organizzatori },
                ]}
              />

              <DataCard
                title="Eventi"
                items={[
                  { label: "Totale", value: eventi.length },
                  { label: "Futuri", value: eventiFuturi.length },
                  {
                    label: "Già svolti",
                    value: eventi.length - eventiFuturi.length,
                  },
                ]}
              />

              <DataCard
                title="Iscrizioni"
                items={[
                  { label: "Totali", value: iscrizioni.length },
                  {
                    label: "Con check-in",
                    value: iscrizioni.filter((item) => item.checkin).length,
                  },
                  {
                    label: "Ruolo",
                    value: <Badge variant="info">Organizzatore</Badge>,
                  },
                ]}
              />
            </>
          ) : (
            <>
              <DataCard
                title="I miei eventi"
                items={[
                  { label: "Iscrizioni", value: mieIscrizioni.length },
                  { label: "Check-in", value: mieiCheckin },
                  {
                    label: "Ruolo",
                    value: <Badge variant="default">Dipendente</Badge>,
                  },
                ]}
              />

              <DataCard
                title="Eventi disponibili"
                items={[
                  { label: "Futuri", value: eventiFuturi.length },
                  {
                    label: "Miei futuri",
                    value: mieiEventi.filter(
                      (evento) => new Date(evento.data) >= oggi
                    ).length,
                  },
                  {
                    label: "Già svolti",
                    value: mieiEventi.filter(
                      (evento) => new Date(evento.data) < oggi
                    ).length,
                  },
                ]}
              />

              <DataCard
                title="Sistema"
                items={[
                  {
                    label: "Backend",
                    value: <Badge variant="success">Online</Badge>,
                  },
                  {
                    label: "Sessione",
                    value: <Badge variant="success">Attiva</Badge>,
                  },
                  {
                    label: "Stato",
                    value: utenteLoggato.is_active ? "Attivo" : "Non attivo",
                  },
                ]}
              />
            </>
          )}
        </div>
      </PageSection>

      {isOrganizzatore ? (
        <PageSection
          title="Prossimi eventi"
          subtitle="Panoramica rapida degli eventi del centro sportivo"
        >
          {eventiOrdinati.length === 0 ? (
            <EmptyState
              title="Nessun evento trovato"
              description="Non ci sono eventi registrati nel sistema."
            />
          ) : (
            <SimpleTable
              data={eventiOrdinati.slice(0, 5)}
              columns={columnsOrganizzatore}
            />
          )}
        </PageSection>
      ) : (
        <PageSection
          title="Le mie iscrizioni"
          subtitle="Elenco rapido delle tue iscrizioni agli eventi"
        >
          {mieIscrizioni.length === 0 ? (
            <EmptyState
              title="Nessuna iscrizione trovata"
              description="Non risulti iscritto a nessun evento."
            />
          ) : (
            <SimpleTable data={mieIscrizioni} columns={columnsDipendente} />
          )}
        </PageSection>
      )}
    </div>
  );
};