'use client';

import { CirclePlus } from 'lucide-react';
import { TaskCard } from './task-card';

interface ColumnProps {
  column: {
    title: string;
    accent: string;
    tasks: Array<{
      title: string;
      description: string;
      stats: string;
      date: string;
      people: string[];
    }>;
  };
  colIndex: number;
}

export function TaskColumn({ column, colIndex }: ColumnProps) {
  return (
    <div className="panel overflow-hidden">
      <div className={`bg-gradient-to-r ${column.accent} border-b border-border px-5 py-4`}>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-slate-900">{column.title}</h2>
          <span className="text-slate-500">•••</span>
        </div>
      </div>

      <div className="space-y-4 p-4 min-h-[400px]">
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-blue-300 bg-blue-50/70 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50">
          <CirclePlus className="h-4 w-4" />
          Add card
        </button>

        {column.tasks.map((task, taskIndex) => (
          <TaskCard key={`${colIndex}-${taskIndex}`} task={task} id={`${colIndex}-${taskIndex}`} />
        ))}
      </div>
    </div>
  );
}
