"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { MoreHorizontal, Plus } from "lucide-react";
import { Column } from "@/constants/mockData";
import { TaskCard } from "./TaskCard";

interface KanbanColumnProps {
  column: Column;
  tasks: any[];
  onAddTask: (columnId: string) => void;
}

export const KanbanColumn = ({
  column,
  tasks,
  onAddTask,
}: KanbanColumnProps) => {
  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
  });

  return (
    <div className="w-80 flex flex-col gap-4">
      <div ref={setNodeRef} className="w-80 flex flex-col gap-4">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-white/90 text-sm">{column.title}</h3>
            <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/40 font-bold">
              {tasks.length}
            </span>
          </div>
          <button className="p-1.5 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div className="flex-1 flex flex-col gap-4 min-h-[100px]">
          <SortableContext
            items={tasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            {tasks.map((task) => (
              <div key={task.id} className="pointer-events-auto">
                <TaskCard key={task.id} task={task} />
              </div>
            ))}
          </SortableContext>

          <button
            onClick={() => onAddTask(column.id)}
            className="w-full py-3 rounded-2xl border border-dashed border-white/5 hover:border-primary/30 hover:bg-primary/5 text-white/20 hover:text-primary transition-all flex items-center justify-center gap-2 text-sm font-medium group"
          >
            <Plus
              size={16}
              className="group-hover:scale-110 transition-transform"
            />
            Add Task
          </button>
        </div>
      </div>
    </div>
  );
};
