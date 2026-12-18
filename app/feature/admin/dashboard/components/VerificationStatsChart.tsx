'use client';

import { ChevronDown } from 'lucide-react';

const values = [
  2, 4, 5, 7, 5, 4, 6, 7, 9, 7, 4, 4, 4, 3, 2, 3, 3, 6, 8, 7, 10, 11, 12, 14,
  13.5, 14, 15, 11, 8,
];

/**
 * Area line chart showing advocate verification trends over the last 7 days.
 */
export default function VerificationStatsChart() {
  const pts = values.map((v, i) => `${35 + i * 13.8},${120 - v * 5.2}`);

  return (
    <section className="rounded-lg border border-neutral-200/80 bg-white p-4 shadow-[0_0_4px_#00000008]">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-semibold">Advocate Verification Stats</h2>
        <span className="flex items-center gap-2 rounded border border-neutral-200 px-2 py-1 text-xs">
          Last 7 Days <ChevronDown size={13} />
        </span>
      </div>
      <svg
        viewBox="0 0 450 151"
        className="w-full"
        role="img"
        aria-label="Advocate verification statistics May 16 to May 22"
      >
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#1670e8" stopOpacity=".17" />
            <stop offset="1" stopColor="#1670e8" stopOpacity=".03" />
          </linearGradient>
        </defs>
        {[0, 5, 10, 15, 20].map((v) => (
          <g key={v}>
            <text x="4" y={124 - v * 5.2} fontSize="10" fill="#555">
              {v}
            </text>
            <line
              x1="28"
              x2="435"
              y1={120 - v * 5.2}
              y2={120 - v * 5.2}
              stroke="#eee"
            />
          </g>
        ))}
        <polygon points={`35,120 ${pts.join(' ')} 421.4,120`} fill="url(#area)" />
        <polyline
          points={pts.join(' ')}
          fill="none"
          stroke="#1264dc"
          strokeWidth="2"
        />
        {values.map((v, i) => (
          <circle
            key={i}
            cx={35 + i * 13.8}
            cy={120 - v * 5.2}
            r={i % 2 === 0 ? 3 : 1.5}
            fill="#1264dc"
          />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <text
            key={i}
            x={35 + i * 64.4}
            y="139"
            textAnchor="middle"
            fontSize="10"
            fill="#555"
          >
            May {16 + i}
          </text>
        ))}
      </svg>
    </section>
  );
}
