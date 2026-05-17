import { AppShell } from '@/components/app-shell';
import { DashboardPieChart } from '@/components/dashboard-pie-chart';
import { dashboardHighlights } from '@/lib/mock-data';
import { ArrowUpRight } from 'lucide-react';

export default function DashboardPage() {
  return (
    <AppShell>
      <section className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-label">Overview</p>
            <h1 className="page-title mt-2">Dashboard</h1>
            <p className="subtle-text mt-3 max-w-2xl">
              Vista general del avance del proyecto con una gráfica central, métricas de contexto y un estilo propio.
            </p>
          </div>

          <button className="button-secondary gap-2 self-start lg:self-auto">
            <ArrowUpRight className="h-4 w-4" />
            View report
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {dashboardHighlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="panel p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">0{index + 1}</p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-slate-900">{item.title}</h2>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-sky-600">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-4 font-display text-4xl font-semibold text-slate-900">{item.value}</p>
                <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
              </article>
            );
          })}
        </div>

        <DashboardPieChart />
      </section>
    </AppShell>
  );
}
