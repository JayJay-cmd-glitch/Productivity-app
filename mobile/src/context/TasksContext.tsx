import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Task = { id: string; title: string; completed: boolean };
type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  completedCount: number;
};

const TasksContext = createContext<TasksContextValue | null>(null);
const TASKS_KEY = '@productivity/tasks';
const starterTasks: Task[] = [
  { id: 'starter-1', title: 'Plan the most important work', completed: true },
  { id: 'starter-2', title: 'Review today’s priorities', completed: false },
  { id: 'starter-3', title: 'Take a proper break', completed: false },
];

export function TasksProvider({ children }: React.PropsWithChildren) {
  const [tasks, setTasks] = useState<Task[]>(starterTasks);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(TASKS_KEY)
      .then((saved) => {
        if (!active || !saved) return;
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setTasks(parsed as Task[]);
      })
      .catch(() => undefined)
      .finally(() => { if (active) setHydrated(true); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (hydrated) AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks)).catch(() => undefined);
  }, [tasks, hydrated]);

  const value = useMemo(() => ({
    tasks,
    addTask: (title: string) => {
      const cleanTitle = title.trim();
      if (cleanTitle) setTasks((current) => [
        { id: Date.now().toString(), title: cleanTitle, completed: false }, ...current,
      ]);
    },
    toggleTask: (id: string) => setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task)),
    deleteTask: (id: string) => setTasks((current) => current.filter((task) => task.id !== id)),
    completedCount: tasks.filter((task) => task.completed).length,
  }), [tasks]);

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasks must be used inside TasksProvider');
  return context;
}
