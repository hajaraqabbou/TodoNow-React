import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";

const TaskForm = ({ setTasks }) => {
  const [newTask, setNewTask] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    const task = { _id: crypto.randomUUID(), title, createdAt: new Date().toISOString() };
    setTasks((previous) => [...previous, task]);
    setNewTask("");
  }

  return (
    <form onSubmit={handleSubmit} className="planora-task-form">
      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Nouvelle tâche"
        aria-label="Nouvelle tâche"
        required
        className="input input-bordered w-full"
      />
      <button type="submit" className="btn btn-primary">
        <FiPlus aria-hidden="true" /> Ajouter
      </button>
    </form>
  );
};

export default TaskForm;
