export type Evento = {
  id: number;
  titolo: string;
  data: string;
  descrizione: string;
};

export type CreateEventoPayload = {
  titolo: string;
  data: string;
  descrizione: string;
};

export type UpdateEventoPayload = {
  titolo?: string;
  data?: string;
  descrizione?: string;
};