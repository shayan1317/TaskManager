export interface Task {
  id: number;
  title: string;
  description: string;
  tags: string[];
  comments: number;
  attachments: number;
  columnId: number;
}

export interface Column {
  id: number;
  title: string;
  tasks: Task[];
}

export const INITIAL_COLUMNS: Column[] = [
  {
    id: 0,
    title: "To Do",
    tasks: [
      {
        id: 0,
        title: "Initial Research",
        description: "Market analysis for the new Q4 roadmap features.",
        tags: ["Research"],
        comments: 4,
        attachments: 2,
        columnId: 0,
      },
      {
        id: 1,
        title: "Design System Audit",
        description: "Reviewing the current components for consistency.",
        tags: ["Design"],
        comments: 2,
        attachments: 0,
        columnId: 0,
      },
    ],
  },
  {
    id: 1,
    title: "In Progress",
    tasks: [
      {
        id: 2,
        title: "Auth Implementation",
        description: "Setting up JWT and cookie management for the app.",
        tags: ["Dev"],
        comments: 8,
        attachments: 1,
        columnId: 1,
      },
    ],
  },
  {
    id: 2,
    title: "Completed",
    tasks: [
      {
        id: 4,
        title: "Landing Page Mockups",
        description: "Finalize the visual design for the entry point.",
        tags: ["Design"],
        comments: 0,
        attachments: 5,
        columnId: 2,
      },
    ],
  },
];
