import type { FC } from "react";

interface Props {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
};

export const PageSection:FC<Props> = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <section className="space-y-4 rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>

      <div>{children}</div>
    </section>
  );
}