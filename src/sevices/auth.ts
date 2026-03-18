import { api } from "./apiUser";
import { saveTokens, clearTokens } from "../utils/token";

type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  access: string;
  refresh: string;
};

export async function loginUser(data: LoginPayload) {
  const response = await api.post<LoginResponse>("login/", data);
  saveTokens(response.data.access, response.data.refresh);
  return response.data;
}



export function logoutUser() {
  clearTokens();
}