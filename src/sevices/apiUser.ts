import axios from "axios"

import type {
  CreateUtentePayload,
  Utente,
  UpdateUtentePayload,
} from "../types/typeUtente"
import { getAccessToken } from "../utils/token"

export const api = axios.create({
  baseURL: "http://localhost:8000/api/",
  headers: { "Content-Type": "application/json" },
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()

  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export const getUtenti = async (): Promise<Utente[]> => {
  try {
    const response = await api.get<Utente[]>("utenti/")
    return response.data
  } catch (error) {
    console.log(error)
    return []
  }
}

export const postUtenti = async (
  utente: CreateUtentePayload
): Promise<Utente | null> => {
  try {
    const response = await api.post<Utente>("utenti/", utente)
    return response.data
  } catch (error: any) {
    console.log("Errore post status:", error.response?.status)
    console.log("Errore post data:", error.response?.data)
    console.log("Payload inviato:", utente)
    return null
  }
};

export const updateUtente = async (
  id: number,
  utente: UpdateUtentePayload
): Promise<Utente | null> => {
  try {
    const response = await api.patch<Utente>(`utenti/${id}/`, utente)
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
};

export const deleteUtente = async (id: number): Promise<boolean> => {
  try {
    await api.delete(`utenti/${id}/`)
    return true
  } catch (error) {
    console.log(error)
    return false
  }
}

export const getMe = async (): Promise<Utente | null> => {
  try {
    const response = await api.get<Utente>("me/")
    return response.data
  } catch (error: any) {
    console.log("Errore getMe status:", error.response?.status)
    console.log("Errore getMe data:", error.response?.data)
    return null
  }
}