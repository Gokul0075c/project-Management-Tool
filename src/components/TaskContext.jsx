import { createContext, useState } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState({
    todo: ["Task 1", "Task 2"],
    inprogress: ["Task 3"],
    review: [],
    done: ["Task 4"],
  });

  return (
    <TaskContext.Provider value={{ tasks, setTasks }}>
      {children}
    </TaskContext.Provider>
  );
}
