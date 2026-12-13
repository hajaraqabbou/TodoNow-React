import { useEffect, useState } from 'react';
import AuthForm from './components/AuthForm';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Header from './components/Header';
import Footer from './components/Footer';
import { FiCheckSquare, FiList } from 'react-icons/fi';
import './App.css';

const taskStorageKey = 'todonow-tasks';

function readTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(taskStorageKey) || '[]');
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState(readTasks);

  useEffect(() => {
    localStorage.setItem(taskStorageKey, JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="planora-shell">
      <Header onLogout={() => setUser(null)} tasks={user ? tasks : []} user={user} />
      <main className="planora-main">
        {user ? (
          <section aria-labelledby="tasks-heading">
            <div className="planora-heading">
              <span className="planora-heading-icon" aria-hidden="true"><FiList /></span>
              <h1 id="tasks-heading">Mes tâches</h1>
            </div>
            <div className="planora-board">
              <TaskForm setTasks={setTasks} />
              <TaskList tasks={tasks} setTasks={setTasks} />
            </div>
          </section>
        ) : (
          <div className="planora-welcome">
            <div className="planora-intro">
              <span className="planora-intro-icon" aria-hidden="true"><FiCheckSquare /></span>
              <h1>Ta journée,<br /> à ton rythme.</h1>
              <p>Note tes tâches et garde l’essentiel sous les yeux.</p>
            </div>
            <AuthForm onLogin={setUser} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
