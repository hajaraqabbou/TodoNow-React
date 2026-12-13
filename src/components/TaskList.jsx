import React from 'react';
import { FiTrash2 } from 'react-icons/fi';

const TaskList = ({ tasks, setTasks }) => {
  function deleteTask(id) {
    setTasks((previous) => previous.filter((task) => task._id !== id));
  }

  return (
    <div className="planora-task-list">
      {tasks.length === 0 ? (
        <p className="planora-empty">Aucune tâche pour le moment.</p>
      ) : (
        <ul className="planora-task-items">
          {tasks.map((task) => (
            <li key={task._id} className="planora-task-row">
              <div className="planora-task-content">
                <h2>{task.title}</h2>
                <small>
                  Ajoutée le {new Date(task.createdAt).toLocaleDateString()}
                </small>
              </div>
              <button
                type="button"
                onClick={() => deleteTask(task._id)}
                className="btn btn-ghost btn-square"
                title="Supprimer"
                aria-label="Supprimer"
              >
                <FiTrash2 aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;