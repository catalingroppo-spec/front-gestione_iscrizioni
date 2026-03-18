import type { FC } from "react";

interface Props {
  title?: string;
  description?: string;
};

export const EmptyState:FC<Props> = ({
  title = "Nessun dato trovato",
  description = "Non ci sono elementi da mostrare.",
}) => {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
}