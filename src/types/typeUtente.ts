export type Utente = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  ruolo: string;
  is_staff?: boolean;
};

export type CreateUtentePayload = {
  email: string;
  first_name: string;
  last_name: string;
  ruolo?: string;
  password: string;
};

export type UpdateUtentePayload = {
  email?: string;
  first_name?: string;
  last_name?: string;
  ruolo?: string;
  password?: string;
};