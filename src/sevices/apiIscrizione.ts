import { api } from "./apiUser";
import type {
  CreateIscrizionePayload,
  Iscrizione,
  UpdateIscrizionePayload,
} from "../types/typeIscrizione";

export const getIscrizioni = async (): Promise<Iscrizione[]> => {
  try {
    const response = await api.get<Iscrizione[]>("iscrizioni/");
    return response.data;
  } catch (error: any) {
    console.log("Errore getIscrizioni status:", error.response?.status);
    console.log("Errore getIscrizioni data:", error.response?.data);
    return [];
  }
};

export const postIscrizione = async (
  iscrizione: CreateIscrizionePayload
): Promise<Iscrizione | null> => {
  try {
    const response = await api.post<Iscrizione>("iscrizioni/", iscrizione);
    return response.data;
  } catch (error: any) {
    console.log("Errore postIscrizione status:", error.response?.status);
    console.log("Errore postIscrizione data:", error.response?.data);
    console.log("Payload inviato:", iscrizione);
    return null;
  }
};

export const updateIscrizione = async (
  id: number,
  iscrizione: UpdateIscrizionePayload
): Promise<Iscrizione | null> => {
  try {
    const response = await api.patch<Iscrizione>(`iscrizioni/${id}/`, iscrizione);
    return response.data;
  } catch (error: any) {
    console.log("Errore updateIscrizione status:", error.response?.status);
    console.log("Errore updateIscrizione data:", error.response?.data);
    console.log("Payload inviato:", iscrizione);
    return null;
  }
};

export const deleteIscrizione = async (id: number): Promise<boolean> => {
  try {
    await api.delete(`iscrizioni/${id}/`);
    return true;
  } catch (error: any) {
    console.log("Errore deleteIscrizione status:", error.response?.status);
    console.log("Errore deleteIscrizione data:", error.response?.data);
    return false;
  }
};