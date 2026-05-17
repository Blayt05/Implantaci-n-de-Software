'use client';

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { chartData, summaryStats } from '@/lib/mock-data';

function renderLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.6;
  const radians = (-midAngle * Math.PI) / 180;
  const x = cx + radius * Math.cos(radians);
  const y = cy + radius * Math.sin(radians);

  return (
    <text x={x} y={y} fill="#ffffff" textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={700}>
      {`${Math.round(percent * 100)}%`}
    </text>
  );
}

export function DashboardPieChart() {
  return (
    <section className="panel p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="section-label">Task overview</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900">Tasks</h2>
        </div>
        <button className="rounded-2xl bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-700 shadow-sm transition hover:bg-sky-100">
          This Week
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={115}
                paddingAngle={2}
                labelLine={false}
                label={renderLabel}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: '16px',
                  border: '1px solid rgba(148, 163, 184, 0.18)',
                  boxShadow: '0 12px 30px rgba(15, 23, 42, 0.10)'
                }}
              />
              <Legend verticalAlign="middle" align="right" layout="vertical" iconType="square" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {summaryStats.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-2xl border border-border bg-slate-50 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                <p className="text-xs text-slate-500">Distribución de trabajo</p>
              </div>
              <span className="text-lg font-display font-semibold text-slate-900">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
