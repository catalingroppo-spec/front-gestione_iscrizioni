export type Iscrizione = {
  id: number;
  utente: number;
  evento: number;
  checkin: boolean;
  ora_checkin: string | null;
};

export type CreateIscrizionePayload = {
  utente: number;
  evento: number;
  checkin?: boolean;
  ora_checkin?: string | null;
};

export type UpdateIscrizionePayload = {
  utente?: number;
  evento?: number;
  checkin?: boolean;
  ora_checkin?: string | null;
};