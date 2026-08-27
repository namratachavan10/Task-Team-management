import { useEffect, useState } from "react";

const blank = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
  status: "Pending",
  assignedUser: ""
};

export default function TaskForm({ users, initial, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(initial ? {
      ...initial,
      dueDate: initial.dueDate ? new Date(initial.dueDate).toISOString().slice(0, 10) : ""
    } : { ...blank, assignedUser: users[0]?._id || "" });
  }, [initial, users]);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.dueDate || !form.assignedUser) {
      setError("Please complete all required fields.");
      return;
    }
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {error && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
      <div>
        <label className="mb-1.5 block text-sm font-medium">Title *</label>
        <input className="input" name="title" value={form.title} onChange={change} placeholder="e.g. Build dashboard" />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Description</label>
        <textarea className="input min-h-24" name="description" value={form.description} onChange={change} placeholder="Task details..." />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Priority</label>
          <select className="input" name="priority" value={form.priority} onChange={change}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Status</label>
          <select className="input" name="status" value={form.status} onChange={change}>
            <option>Pending</option><option>In Progress</option><option>Completed</option>
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Due Date *</label>
          <input type="date" className="input" name="dueDate" value={form.dueDate} onChange={change} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Assigned User *</label>
          <select className="input" name="assignedUser" value={form.assignedUser} onChange={change}>
            <option value="">Select user</option>
            {users.map((u) => <option key={u._id} value={u._id}>{u.name} — {u.email}</option>)}
          </select>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" disabled={submitting}>{submitting ? "Saving..." : "Save Task"}</button>
      </div>
    </form>
  );
}
