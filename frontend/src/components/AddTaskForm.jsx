// src/components/AddTaskForm.jsx
// =============================================
// Form to create a new task. Accepts a title and
// optional deadline, then calls the parent callback.

import { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  const [title,   setTitle]   = useState('');
  const [deadline, setDeadline] = useState('');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Task title cannot be empty');
    setError('');
    setLoading(true);

    try {
      // onAdd is passed from Dashboard — it handles the API call
      await onAdd({ title: title.trim(), deadline });
      setTitle('');      // Clear fields on success
      setDeadline('');
    } catch {
      setError('Could not add task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Today's date in YYYY-MM-DD format (for the min attribute on date input)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white border-2 border-ink p-6 shadow-[4px_4px_0px_0px_#1a1612] mb-8">

      <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-4">
        — New Task
      </h2>

      {error && (
        <p className="text-red-600 text-sm font-medium mb-3">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">

        {/* Task title input */}
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="field flex-1"
        />

        {/* Deadline date picker */}
        <input
          type="date"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
          min={today}
          className="field sm:w-44 text-stone-600"
          title="Optional deadline"
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="btn whitespace-nowrap"
        >
          {loading ? 'Adding…' : '+ Add Task'}
        </button>
      </form>
    </div>
  );
}
