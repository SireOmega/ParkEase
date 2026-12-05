import React from 'react';
import type { MonthlyEarningPoint } from '../../types/parkease';
import { formatInr } from '../../utils/geo';

interface MonthlyLineChartProps {
  readonly data: readonly MonthlyEarningPoint[];
  readonly height?: number;
}

export const MonthlyLineChart: React.FC<MonthlyLineChartProps> = ({ data, height = 200 }) => {
  if (data.length === 0) return null;

  const width = 500;
  const paddingLeft = 55;
  const paddingRight = 30;
  const paddingTop = 20;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const amounts = data.map((d) => d.amount);
  const minAmount = 0;
  const maxAmount = Math.max(...amounts, 5000);

  const getX = (index: number) => paddingLeft + (index / (data.length - 1)) * chartWidth;
  const getY = (val: number) =>
    paddingTop + chartHeight - ((val - minAmount) / (maxAmount - minAmount)) * chartHeight;

  const points = data.map((d, i) => `${getX(i)},${getY(d.amount)}`).join(' ');
  const firstX = getX(0);
  const lastX = getX(data.length - 1);
  const bottomY = paddingTop + chartHeight;
  const areaPath = `M ${firstX},${bottomY} L ${points} L ${lastX},${bottomY} Z`;

  const gridTicks = [0, 1500, 3000, 4500];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Monthly earnings performance line chart"
        className="chart-svg"
      >
        <defs>
          <linearGradient id="greenAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E6B43" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#1E6B43" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {gridTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={paddingLeft}
                y1={y}
                x2={width - paddingRight}
                y2={y}
                className="chart-grid-line"
              />
              <text x={paddingLeft - 8} y={y + 4} className="chart-grid-label">
                ₹{tick}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#greenAreaGrad)" />
        <polyline points={points} className="chart-line" />

        {data.map((d, i) => {
          const x = getX(i);
          const y = getY(d.amount);
          return (
            <g key={d.month} className="chart-group cursor-pointer">
              <circle cx={x} cy={y} r="5" className="chart-point" />
              <text x={x} y={height - 10} className="chart-label">
                {d.month}
              </text>
              <title>{`${d.month}: ${formatInr(d.amount)}`}</title>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
