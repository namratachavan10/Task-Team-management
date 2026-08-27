import { X } from "lucide-react";
import TaskForm from "./TaskForm";

export default function TaskModal({ open, users, initial, onSubmit, onCancel, submitting }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">{initial ? "Edit Task" : "Create Task"}</h2>
            <p className="mt-1 text-sm text-slate-500">Keep the task details clear and actionable.</p>
          </div>
          <button onClick={onCancel} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800"><X size={20}/></button>
        </div>
        <TaskForm users={users} initial={initial} onSubmit={onSubmit} onCancel={onCancel} submitting={submitting}/>
      </div>
    </div>
  );
}
