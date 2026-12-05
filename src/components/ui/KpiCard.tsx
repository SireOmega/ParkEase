import React from 'react';

export type KpiTint = 'blue' | 'green' | 'amber';

interface KpiCardProps {
  readonly title: string;
  readonly value: string | number;
  readonly subtitle?: string;
  readonly badge?: string;
  readonly tint: KpiTint;
  readonly icon?: React.ReactNode;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  subtitle,
  badge,
  tint,
  icon,
}) => {
  return (
    <article className="kpi-card" data-tint={tint}>
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium opacity-80">{title}</p>
        {icon && (
          <div className="kpi-card-icon rounded-xl p-2.5" aria-hidden="true">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-3">
        <span className="text-3xl font-extrabold tracking-tight tabular-nums">{value}</span>
        {badge && (
          <span className="kpi-card-badge inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">
            {badge}
          </span>
        )}
      </div>

      {subtitle && <p className="mt-1.5 text-xs opacity-75">{subtitle}</p>}
    </article>
  );
};
