import type { FC, ReactNode } from "react";
import { getAccessToken } from "../utils/token";

interface Props {
  children: ReactNode;
}

export const ProtectedRoute: FC<Props> = ({ children }) => {
  const token = getAccessToken();

  if (!token) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        Devi effettuare il login per accedere a questa sezione.
      </div>
    );
  }

  return children;
};