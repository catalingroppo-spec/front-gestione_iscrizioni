import type { FC } from "react";

type DataCardItem = {
  label: string;
  value: React.ReactNode;
};

interface Props {
  title: string;
  items: DataCardItem[];
  footer?: React.ReactNode;
};

export const DataCard:FC<Props> = ({ title, items, footer }) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-start justify-between gap-4 border-b border-gray-100 pb-2"
          >
            <span className="text-sm font-medium text-gray-500">
              {item.label}
            </span>
            <span className="text-sm text-gray-800 text-right">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}