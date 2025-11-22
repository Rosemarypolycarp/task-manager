import React, { useContext } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm.jsx";
import { ThemeContext } from "./context/ThemeContext.jsx";
import useTasks from "./hooks/useTasks.jsx";

function App() {
  const { theme } = useContext(ThemeContext);
  const { tasks, addTask } = useTasks();
  return (
    <div className={`task ${theme}`}>
      <TaskForm tasks={tasks} addTask={addTask} />
    </div>
  );
}

export default App;
