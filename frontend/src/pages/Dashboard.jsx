// src/pages/Dashboard.jsx
// =============================================
// Main authenticated page. Shows:
//  - User header + logout
//  - Stats row (total / completed / pending / overdue)
//  - AddTaskForm
//  - Filter tabs + TaskList

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api          from '../utils/api';
import AddTaskForm  from '../components/AddTaskForm';
import TaskList     from '../components/TaskList';

export default function Dashboard() {
  const [tasks,   setTasks]   = useState([]);
  const [filter,  setFilter]  = useState('all');  // all | pending | completed | overdue
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  const navigate = useNavigate();

  // Read stored user info from localStorage
  const userId    = localStorage.getItem('userId');
  const userName  = localStorage.getItem('userName')  || 'there';
  const userEmail = localStorage.getItem('userEmail') || '';

  // ── Fetch tasks on mount ───────────────────
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      // GET /api/tasks/:userId
      const { data } = await api.get(`/tasks/${userId}`);
      setTasks(data);
    } catch {
      setError('Could not load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // ── Create task ────────────────────────────
  const handleAddTask = async ({ title, deadline }) => {
    // POST /api/tasks — include userId in body
    const { data } = await api.post('/tasks', { userId, title, deadline });
    // Prepend new task to list (no full reload needed)
    setTasks(prev => [data, ...prev]);
  };

  // ── Toggle complete ────────────────────────
  const handleComplete = async (taskId) => {
    try {
      // PUT /api/tasks/:taskId/complete
      const { data } = await api.put(`/tasks/${taskId}/complete`);
      // Update only the changed task in state
      setTasks(prev => prev.map(t => t._id === taskId ? data : t));
    } catch {
      alert('Failed to update task.');
    }
  };

  // ── Delete task ────────────────────────────
  const handleDelete = async (taskId) => {
    if (!confirm('Delete this task? This cannot be undone.')) return;
    try {
      // DELETE /api/tasks/:taskId
      await api.delete(`/tasks/${taskId}`);
      setTasks(prev => prev.filter(t => t._id !== taskId));
    } catch {
      alert('Failed to delete task.');
    }
  };

  // ── Logout ─────────────────────────────────
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // ── Compute stats ──────────────────────────
  const total     = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const pending   = tasks.filter(t => t.status === 'pending').length;
  const overdue   = tasks.filter(t => {
    if (t.status === 'completed' || !t.deadline) return false;
    const today = new Date(); today.setHours(0,0,0,0);
    return new Date(t.deadline) < today;
  }).length;

  // ── Filter tabs config ─────────────────────
  const tabs = [
    { key: 'all',       label: 'All',       count: total },
    { key: 'pending',   label: 'Pending',   count: pending },
    { key: 'completed', label: 'Completed', count: completed },
    { key: 'overdue',   label: 'Overdue',   count: overdue },
  ];

  return (
    <div className="min-h-screen bg-paper">

      {/* ── Top navigation bar ── */}
      <nav className="bg-ink text-paper border-b-4 border-amber-500 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">

          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-mono font-bold text-lg">✓</span>
            <span className="font-bold tracking-tight text-lg">SmartTasks</span>
          </div>

          {/* User + logout */}
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-paper">{userName}</p>
              <p className="text-xs text-stone-400 font-mono">{userEmail}</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-xs font-bold uppercase tracking-wider text-stone-400
                         hover:text-amber-400 transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </nav>

      {/* ── Main content ── */}
      <main className="max-w-3xl mx-auto px-4 py-10">

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-ink">
            Hey, {userName.split(' ')[0]}. 👋
          </h1>
          <p className="text-stone-400 text-sm mt-1">
            {pending > 0
              ? `You have ${pending} pending task${pending !== 1 ? 's' : ''}.`
              : 'All caught up — nothing pending!'}
          </p>
        </div>

        {/* ── Stats row ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Total',     value: total,     accent: 'border-ink' },
            { label: 'Completed', value: completed, accent: 'border-emerald-500' },
            { label: 'Pending',   value: pending,   accent: 'border-amber-500' },
            { label: 'Overdue',   value: overdue,   accent: 'border-red-500',
              highlight: overdue > 0 },
          ].map(s => (
            <div
              key={s.label}
              className={`bg-white border-2 ${s.accent} p-4
                          shadow-[3px_3px_0px_0px_#1a1612]
                          ${s.highlight ? 'bg-red-50' : ''}`}
            >
              <p className={`text-3xl font-extrabold ${
                s.highlight ? 'text-red-600' : 'text-ink'
              }`}>
                {s.value}
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-stone-400 mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* ── Overdue warning banner ── */}
        {overdue > 0 && (
          <div className="mb-6 px-5 py-4 bg-red-600 text-white border-2 border-ink
                          shadow-[4px_4px_0px_0px_#1a1612] flex items-center gap-3 animate-in">
            <span className="text-2xl">🚨</span>
            <div>
              <p className="font-bold text-sm">
                {overdue} task{overdue !== 1 ? 's are' : ' is'} overdue!
              </p>
              <p className="text-xs text-red-200 mt-0.5">
                Check the "Overdue" tab below to prioritise them.
              </p>
            </div>
          </div>
        )}

        {/* ── Add task form ── */}
        <AddTaskForm onAdd={handleAddTask} />

        {/* ── Error message ── */}
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border-2 border-red-500 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* ── Filter tabs ── */}
        <div className="flex gap-0 mb-4 border-2 border-ink overflow-hidden">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider
                          transition-colors duration-150 flex items-center justify-center gap-1.5
                          ${filter === tab.key
                            ? 'bg-ink text-paper'
                            : 'bg-white text-ink hover:bg-stone-100'
                          }
                          ${tab.key !== 'all' ? 'border-l-2 border-ink' : ''}`}
            >
              {tab.label}
              <span className={`text-xs font-mono px-1.5 py-0.5 rounded-none
                                ${filter === tab.key
                                  ? 'bg-amber-500 text-ink'
                                  : 'bg-stone-100 text-stone-500'
                                }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* ── Task list ── */}
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block w-8 h-8 border-4 border-amber-500 border-t-transparent
                            rounded-full animate-spin mb-3" />
            <p className="text-stone-400 text-sm font-medium">Loading tasks…</p>
          </div>
        ) : (
          <TaskList
            tasks={tasks}
            filter={filter}
            onComplete={handleComplete}
            onDelete={handleDelete}
          />
        )}

      </main>
    </div>
  );
}
