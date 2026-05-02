"use client";
import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { INITIAL_COLUMNS, Column, Task } from "@/constants/mockData";
import { KanbanColumn } from "./KanbanColumn";
import { TaskCard } from "./TaskCard";
import { CreateTaskModal } from "./CreateTaskModal";
import { createPortal } from "react-dom";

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

    //if the currentDraggingElement has the type of Task then set the activeTask to the currentDraggingElement
    if (currentDraggingElement && currentDraggingElement?.type === "Task") {
      setActiveTask(currentDraggingElement.task);
    } else {
      setActiveTask(null);
    }
  }

  const handleDragOver = (event: any) => {
    //destructuring the active and over from the event
    // active tells us about the element which is being dragged
    // over tells us about the element on which the active element is being dragged
    const { active, over } = event;

    //if the over element is null then return
    //  means that card is over the void and there is no specific column or card over which it is dragged

    if (!over) return;

    console.log("active for drag over ", active);
    console.log("over for drag over ", over);
    //variables to store the id's of the active and over element
    const activeid = active.id;
    const overid = over.id;

    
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
          // onDragEnd={handleDragEnd}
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
