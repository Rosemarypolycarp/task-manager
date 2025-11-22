import React, { useState } from "react";
import TaskHeader from "./TaskHeader";
import "../style/TaskForm.css";
import Task from "./Task";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

function TaskForm({ addTask, tasks }) {
  const [openModal, setOpenModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  const [errors, setErrors] = useState({
    title: "",
    description: "",
    priority: "",
  });

  const validate = () => {
    const newErrors = {
      title: "",
      description: "",
      priority: "",
    };

    if (!title.trim()) newErrors.title = "Title is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (!priority || !priority.trim())
      newErrors.priority = "Priority is required";

    setErrors(newErrors);

    return !newErrors.title && !newErrors.description && !newErrors.priority;
  };

  const handleAddTask = () => {
    if (!validate()) return;

    const newTask = {
      id: Date.now(),
      title,
      description,
      priority,
      completed: false,
    };

    addTask(newTask);

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setErrors({ title: "", description: "", priority: "" });
    setOpenModal(false);
  };

  return (
    <div className="taskContainer">
      <TaskHeader />
      <div className="taskListContainer">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div key={task.id} className="taskList">
              <Task
                priority={task.priority}
                title={task.title}
                description={task.description}
                completed={task.completed}
              />
            </div>
          ))
        ) : (
          <h4 className="noTasksMsg">No tasks available. Please add a task.</h4>
        )}

        {openModal && (
          <div
            className="customModalOverlay"
            onClick={() => setOpenModal(false)}
          >
            <div className="customModal" onClick={(e) => e.stopPropagation()}>
              <button className="closeBtn" onClick={() => setOpenModal(false)}>
                <CloseIcon fontSize="medium" />
              </button>

              <h2>Add New Task</h2>

              <div>
                <div className="titleWrapper">
                  <input
                    type="text"
                    placeholder="Task title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  {/* use errors.title (not error) */}
                  {errors.title && <p className="error">{errors.title}</p>}
                </div>

                <div className="titleWrapper">
                  <textarea
                    placeholder="Task description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  {errors.description && (
                    <p className="error">{errors.description}</p>
                  )}
                </div>

                <div className="PriorityWrapper">
                  <label
                    style={{
                      marginRight: "12px",
                    }}
                  >
                    Priority:
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  {errors.priority && (
                    <p className="error">{errors.priority}</p>
                  )}
                </div>
              </div>

              <button className="submitBtn" onClick={handleAddTask}>
                Add Task
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="addTaskBtn" onClick={() => setOpenModal(true)}>
        <AddIcon style={{ color: "white" }} fontSize="large" />
      </div>
    </div>
  );
}

export default TaskForm;
