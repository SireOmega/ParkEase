import React from 'react';
import type { DailyEarningBar } from '../../types/parkease';
import { formatInr } from '../../utils/geo';

interface DailyEarningsBarChartProps {
  readonly data: readonly DailyEarningBar[];
  readonly height?: number;
}

export const DailyEarningsBarChart: React.FC<DailyEarningsBarChartProps> = ({
  data,
  height = 200,
}) => {
  if (data.length === 0) return null;

  const width = 450;
  const paddingLeft = 40;
  const paddingRight = 40;
  const paddingTop = 30;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxVal = Math.max(...data.map((d) => d.amount), 2000);
  const barWidth = 44;
  const slotWidth = chartWidth / data.length;

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Daily earnings distribution bar chart"
        className="chart-svg"
      >
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E6B43" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
        </defs>

        <line
          x1={paddingLeft - 10}
          y1={paddingTop + chartHeight}
          x2={width - paddingRight + 10}
          y2={paddingTop + chartHeight}
          className="chart-axis"
        />

        {data.map((item, index) => {
          const centerX = paddingLeft + index * slotWidth + slotWidth / 2;
          const barHeight = (item.amount / maxVal) * chartHeight;
          const barY = paddingTop + chartHeight - barHeight;
          const barX = centerX - barWidth / 2;

          return (
            <g key={item.label} className="chart-group cursor-pointer">
              <text x={centerX} y={barY - 8} className="chart-bar-value">
                {formatInr(item.amount)}
              </text>

              <rect
                x={barX}
                y={barY}
                width={barWidth}
                height={barHeight}
                rx="6"
                fill="url(#barGrad)"
                className="chart-bar"
              />

              <text x={centerX} y={height - 10} className="chart-label">
                {item.label}
              </text>

              <title>{`${item.label}: ${formatInr(item.amount)}`}</title>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
