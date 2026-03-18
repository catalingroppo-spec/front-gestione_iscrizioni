import { api } from "./apiUser";
import type {
  CreateEventoPayload,
  Evento,
  UpdateEventoPayload,
} from "../types/typeEvento";

export const getEventi = async (): Promise<Evento[]> => {
  try {
    const response = await api.get<Evento[]>("eventi/");
    return response.data;
  } catch (error: any) {
    console.log("Errore getEventi status:", error.response?.status);
    console.log("Errore getEventi data:", error.response?.data);
    return [];
  }
};

export const postEvento = async (
  evento: CreateEventoPayload
): Promise<Evento | null> => {
  try {
    const response = await api.post<Evento>("eventi/", evento);
    return response.data;
  } catch (error: any) {
    console.log("Errore postEvento status:", error.response?.status);
    console.log("Errore postEvento data:", error.response?.data);
    console.log("Payload inviato:", evento);
    return null;
  }
};

export const updateEvento = async (
  id: number,
  evento: UpdateEventoPayload
): Promise<Evento | null> => {
  try {
    const response = await api.patch<Evento>(`eventi/${id}/`, evento);
    return response.data;
  } catch (error: any) {
    console.log("Errore updateEvento status:", error.response?.status);
    console.log("Errore updateEvento data:", error.response?.data);
    console.log("Payload inviato:", evento);
    return null;
  }
};

export const deleteEvento = async (id: number): Promise<boolean> => {
  try {
    await api.delete(`eventi/${id}/`);
    return true;
  } catch (error: any) {
    console.log("Errore deleteEvento status:", error.response?.status);
    console.log("Errore deleteEvento data:", error.response?.data);
    return false;
  }
};