import type { FC } from "react";

interface Props {
  text?: string;
};

export const LoadingState:FC<Props> = ({
  text = "Caricamento dati...",
}) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500 animate-pulse">{text}</p>
    </div>
  );
}