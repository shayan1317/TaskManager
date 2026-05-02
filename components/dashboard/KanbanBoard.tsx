"use client";
import { Column, INITIAL_COLUMNS, Task } from "@/constants/mockData";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  defaultDropAnimationSideEffects,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import React, { useState } from "react";
import { createPortal } from "react-dom";
import { CreateTaskModal } from "./CreateTaskModal";
import { KanbanColumn } from "./KanbanColumn";
import { TaskCard } from "./TaskCard";
import { arrayMove } from "@dnd-kit/sortable";

export const KanbanBoard = () => {
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
  );

  function handleDragStart(event: any) {
    console.log("event for drag start", event);

    //variable currentDraggingElement is storing the data of the element that is being dragged
    let currentDraggingElement = event.active.data.current;
    console.log("currentDraggingElement", event);
    //if the currentDraggingElement has the type of Task then set the activeTask to the currentDraggingElement
    if (currentDraggingElement && currentDraggingElement?.type === "Task") {
      setActiveTask(currentDraggingElement.task);
    } else {
      setActiveTask(null);
    }
  }

  const handleDragOver = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeTaskData = active?.data?.current?.task;
    if (!activeTaskData) return;

    const isOverTask = over?.data?.current?.type === "Task";
    const destinationColumnId = isOverTask
      ? over?.data?.current?.columnId
      : over.id;

    if (destinationColumnId === undefined) return;

    setColumns((prev) => {
      // ✅ find sourceColumnId from current state, not stale event data
      const sourceColumnId = prev.find((col) =>
        col.tasks.some((t) => t.id === activeTaskData.id),
      )?.id;

      if (!sourceColumnId || sourceColumnId === destinationColumnId)
        return prev;

      return prev.map((col) => {
        if (col.id === sourceColumnId) {
          return {
            ...col,
            tasks: col.tasks.filter((t) => t.id !== activeTaskData.id),
          };
        }
        if (col.id === destinationColumnId) {
          if (isOverTask) {
            const overTaskIndex = col.tasks.findIndex((t) => t.id === over.id);
            const updatedTasks = [...col.tasks];
            updatedTasks.splice(overTaskIndex, 0, {
              ...activeTaskData,
              columnId: destinationColumnId,
            });
            return { ...col, tasks: updatedTasks };
          }
          return {
            ...col,
            tasks: [
              ...col.tasks,
              { ...activeTaskData, columnId: destinationColumnId },
            ],
          };
        }
        return col;
      });
    });
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (!over) {
      setActiveTask(null);
      return;
    }
    setActiveTask(null);
    // console.log("columns state", updatedColumns);
  };

  // function handleDragOver(event: DragOverEvent) {
  //   const { active, over } = event;
  //   console.log("active", active);
  //   console.log("over", over);
  //   if (!over) return;

  //   const activeId = active.id;
  //   const overId = over.id;

  //   if (activeId === overId) return;

  //   const isActiveATask = active.data.current?.type === "Task";
  //   const isOverATask = over.data.current?.type === "Task";

  //   if (!isActiveATask) return;

  //   // Dropping a Task over another Task
  //   if (isActiveATask && isOverATask) {
  //     setColumns((columns) => {
  //       const activeColumnIndex = columns.findIndex((col) =>
  //         col.tasks.some((t) => t.id === activeId),
  //       );
  //       const overColumnIndex = columns.findIndex((col) =>
  //         col.tasks.some((t) => t.id === overId),
  //       );

  //       if (activeColumnIndex === -1 || overColumnIndex === -1) return columns;

  //       if (activeColumnIndex !== overColumnIndex) {
  //         const newColumns = [...columns];
  //         const activeTasks = [...newColumns[activeColumnIndex].tasks];
  //         const overTasks = [...newColumns[overColumnIndex].tasks];

  //         const activeIndex = activeTasks.findIndex((t) => t.id === activeId);
  //         const overIndex = overTasks.findIndex((t) => t.id === overId);

  //         const [task] = activeTasks.splice(activeIndex, 1);
  //         overTasks.splice(overIndex, 0, task);

  //         newColumns[activeColumnIndex].tasks = activeTasks;
  //         newColumns[overColumnIndex].tasks = overTasks;

  //         return newColumns;
  //       }

  //       return columns;
  //     });
  //   }

  //   // Dropping a Task over a Column
  //   const isOverAColumn = over.data.current?.type === "Column";
  //   if (isActiveATask && isOverAColumn) {
  //     setColumns((columns) => {
  //       const activeColumnIndex = columns.findIndex((col) =>
  //         col.tasks.some((t) => t.id === activeId),
  //       );
  //       const overColumnIndex = columns.findIndex((col) => col.id === overId);

  //       if (activeColumnIndex === -1 || overColumnIndex === -1) return columns;

  //       if (activeColumnIndex !== overColumnIndex) {
  //         const newColumns = [...columns];
  //         const activeTasks = [...newColumns[activeColumnIndex].tasks];
  //         const overTasks = [...newColumns[overColumnIndex].tasks];

  //         const activeIndex = activeTasks.findIndex((t) => t.id === activeId);

  //         const [task] = activeTasks.splice(activeIndex, 1);
  //         overTasks.push(task);

  //         newColumns[activeColumnIndex].tasks = activeTasks;
  //         newColumns[overColumnIndex].tasks = overTasks;

  //         return newColumns;
  //       }

  //       return columns;
  //     });
  //   }
  // }

  // function handleDragEnd(event: DragEndEvent) {
  //   setActiveTask(null);

  //   const { active, over } = event;
  //   if (!over) return;

  //   const activeId = active.id;
  //   const overId = over.id;
  //   console.log("active for drag end ", activeId);
  //   console.log("over for drag end ", overId);
  //   if (activeId === overId) return;

  //   setColumns((columns) => {
  //     const activeColumnIndex = columns.findIndex((col) =>
  //       col.tasks.some((t) => t.id === activeId),
  //     );
  //     const overColumnIndex = columns.findIndex((col) =>
  //       col.tasks.some((t) => t.id === overId),
  //     );

  //     if (activeColumnIndex === -1 || overColumnIndex === -1) return columns;

  //     if (activeColumnIndex === overColumnIndex) {
  //       const newColumns = [...columns];
  //       const tasks = [...newColumns[activeColumnIndex].tasks];
  //       const activeIndex = tasks.findIndex((t) => t.id === activeId);
  //       const overIndex = tasks.findIndex((t) => t.id === overId);

  //       newColumns[activeColumnIndex].tasks = arrayMove(
  //         tasks,
  //         activeIndex,
  //         overIndex,
  //       );
  //       return newColumns;
  //     }

  //     return columns;
  //   });
  // }

  const handleAddTask = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsModalOpen(true);
  };

  const onSubmitTask = (taskData: {
    title: string;
    description: string;
    tags: string[];
  }) => {
    if (!activeColumnId) return;

    const newTask: Task = {
      id: Date.now(),
      ...taskData,
      comments: 0,
      attachments: 0,
    };

    setColumns((prev) =>
      prev.map((col) => {
        if (col.id === activeColumnId) {
          return {
            ...col,
            tasks: [...col.tasks, newTask],
          };
        }
        return col;
      }),
    );
  };

  return (
    <div className="flex-1 overflow-x-auto bg-[#050505]/20 p-8 custom-scrollbar">
      <div className="flex h-full min-w-max">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {columns.map((column, index) => (
            <React.Fragment key={column.id}>
              <KanbanColumn
                column={column}
                tasks={column.tasks}
                onAddTask={handleAddTask}
              />
              {index < columns.length - 1 && (
                <div className="w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent mx-8 h-full" />
              )}
            </React.Fragment>
          ))}

          {typeof document !== "undefined" &&
            createPortal(
              <DragOverlay
                dropAnimation={{
                  sideEffects: defaultDropAnimationSideEffects({
                    styles: {
                      active: {
                        opacity: "0.5",
                      },
                    },
                  }),
                }}
              >
                {activeTask ? (
                  <div className="opacity-80 scale-105 pointer-events-none">
                    <TaskCard task={activeTask} />
                  </div>
                ) : null}
              </DragOverlay>,
              document.body,
            )}
        </DndContext>
      </div>

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={onSubmitTask}
        columnTitle={columns.find((c) => c.id === activeColumnId)?.title || ""}
      />
    </div>
  );
};
