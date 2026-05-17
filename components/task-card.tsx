'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CalendarDays, Paperclip, MessageSquare } from 'lucide-react';

interface Task {
  title: string;
  description: string;
  stats: string;
  date: string;
  people: string[];
}

function AvatarStack({ initials }: { initials: string[] }) {
  return (
    <div className="flex -space-x-2">
      {initials.map((initial, index) => (
        <div
          key={`${initial}-${index}`}
          className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-blue-600 to-purple-600 text-[10px] font-semibold text-white shadow-sm"
        >
          {initial}
        </div>
      ))}
    </div>
  );
}

export function TaskCard({ task, id }: { task: Task; id: string }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-grab rounded-2xl border border-border bg-white p-4 shadow-sm transition ${
        isDragging
          ? 'shadow-panel ring-2 ring-blue-400'
          : 'hover:-translate-y-0.5 hover:shadow-panel active:cursor-grabbing'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-semibold text-slate-900">{task.title}</h3>
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" />
          {task.date}
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-500">{task.description}</p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Paperclip className="h-3.5 w-3.5" />
            {task.stats}
          </span>
          <span className="flex items-center gap-1.5">
            <MessageSquare className="h-3.5 w-3.5" />
            4 comments
          </span>
        </div>
        <AvatarStack initials={task.people} />
      </div>
    </article>
  );
}
