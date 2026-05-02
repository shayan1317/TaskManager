"use client";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { MessageSquare, Paperclip } from "lucide-react";
import { Task } from "@/constants/mockData";

export const TaskCard = ({ task }: { task: Task }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
      columnId: task.columnId,
    },
  });

  const style = {
    transition,
    transform: CSS.Translate.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="glass-card p-5 border-primary/50 opacity-30 h-[120px] min-h-[120px]"
      />
    );
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      whileHover={{ y: -4 }}
      className="glass-card p-5 cursor-grab active:cursor-grabbing border-white/5 hover:border-primary/20 transition-colors group select-none relative z-10"
    >
      <div className="flex gap-2 mb-3">
        {task.tags.map((tag: string) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-lg bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-wider"
          >
            {tag}
          </span>
        ))}
      </div>

      <h4 className="text-sm font-bold text-white mb-2 group-hover:text-primary transition-colors">
        {task.title}
      </h4>
      <p className="text-xs text-white/40 leading-relaxed mb-4">
        {task.description}
      </p>

      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-3 text-white/20">
          <div className="flex items-center gap-1">
            <MessageSquare size={14} />
            <span className="text-[10px] font-bold">{task.comments}</span>
          </div>
          <div className="flex items-center gap-1">
            <Paperclip size={14} />
            <span className="text-[10px] font-bold">{task.attachments}</span>
          </div>
        </div>

        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full border border-[#050505] bg-white/5 overflow-hidden">
            <img src={`https://i.pravatar.cc/100?u=${task.id}`} alt="User" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
