'use client';

import { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { TaskCard } from './task-card';
import { TaskColumn } from './task-column';
import { kanbanColumns as initialKanban } from '@/lib/mock-data';
import { CalendarDays, CirclePlus } from 'lucide-react';

export function TaskBoard() {
  const [columns, setColumns] = useState(initialKanban);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    setColumns((prevColumns) => {
      const newColumns = prevColumns.map((col) => ({ ...col, tasks: [...col.tasks] }));

      // Encontrar en qué columna y posición está la tarea activa
      let activeColIdx = -1;
      let activeTaskIdx = -1;

      for (let colIdx = 0; colIdx < newColumns.length; colIdx++) {
        const taskIdx = newColumns[colIdx].tasks.findIndex(
          (_, idx) => `${colIdx}-${idx}` === activeId
        );
        if (taskIdx !== -1) {
          activeColIdx = colIdx;
          activeTaskIdx = taskIdx;
          break;
        }
      }

      if (activeColIdx === -1) return prevColumns;

      // Encontrar en qué columna y posición está la tarea over
      let overColIdx = -1;
      let overTaskIdx = -1;

      for (let colIdx = 0; colIdx < newColumns.length; colIdx++) {
        const taskIdx = newColumns[colIdx].tasks.findIndex(
          (_, idx) => `${colIdx}-${idx}` === overId
        );
        if (taskIdx !== -1) {
          overColIdx = colIdx;
          overTaskIdx = taskIdx;
          break;
        }
      }

      if (overColIdx === -1) return prevColumns;

      // Extraer la tarea que se está moviendo
      const [movedTask] = newColumns[activeColIdx].tasks.splice(activeTaskIdx, 1);

      // Si es la misma columna, reinsertar en la nueva posición
      if (activeColIdx === overColIdx) {
        const insertIdx = activeTaskIdx < overTaskIdx ? overTaskIdx - 1 : overTaskIdx;
        newColumns[activeColIdx].tasks.splice(insertIdx, 0, movedTask);
      } else {
        // Si es diferente columna, insertar en la nueva columna
        newColumns[overColIdx].tasks.splice(overTaskIdx, 0, movedTask);
      }

      return newColumns;
    });
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="section-label">Project workflow</p>
          <h1 className="page-title mt-2">Tasks</h1>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <button className="button-secondary gap-2">
            <CalendarDays className="h-4 w-4" />
            List View
          </button>
          <button className="button-primary gap-2">
            <CirclePlus className="h-4 w-4" />
            New task
          </button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div className="grid gap-6 xl:grid-cols-3">
          {columns.map((column, colIndex) => (
            <SortableContext
              key={column.title}
              items={column.tasks.map((_, idx) => `${colIndex}-${idx}`)}
              strategy={verticalListSortingStrategy}
            >
              <TaskColumn column={column} colIndex={colIndex} />
            </SortableContext>
          ))}
        </div>
      </DndContext>
    </section>
  );
}
