import { useCallback, useEffect, useMemo, useState, Suspense, lazy } from "react";
import { CheckCircle2, Clock3, ListTodo, Plus, RotateCw } from "lucide-react";
import { useSelector } from "react-redux";
import { useTasks } from "../hooks/useTasks";
import StatCard from "../components/StatCard";

const TaskChart = lazy(() => import("../components/TaskChart"));

export default function Dashboard() {
  const { items } = useSelector((s) => s.tasks);
  const { user } = useSelector((s) => s.auth);
  const { fetchTasks } = useTasks();
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    try { await fetchTasks({ limit: 50 }); } finally { setRefreshing(false); }
  }, [fetchTasks]);

  useEffect(() => { load(); }, [load]);

  const metrics = useMemo(() => ({
    total: items.length,
    pending: items.filter(t => t.status === "Pending").length,
    completed: items.filter(t => t.status === "Completed").length,
    progress: items.filter(t => t.status === "In Progress").length
  }), [items]);

  return (
    <div>
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">Good to see you, {user?.name?.split(" ")[0]}</p>
          <h1 className="mt-1 text-2xl font-bold md:text-3xl">Team overview</h1>
          <p className="mt-1 text-sm text-slate-500">Track your team's tasks and delivery progress.</p>
        </div>
        <button onClick={load} className="btn-secondary flex items-center gap-2 self-start"><RotateCw size={17} className={refreshing ? "animate-spin" : ""}/> Refresh</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Tasks" value={metrics.total} icon={ListTodo} tone="bg-indigo-50 text-indigo-600"/>
        <StatCard label="Pending" value={metrics.pending} icon={Clock3} tone="bg-amber-50 text-amber-600"/>
        <StatCard label="In Progress" value={metrics.progress} icon={RotateCw} tone="bg-blue-50 text-blue-600"/>
        <StatCard label="Completed" value={metrics.completed} icon={CheckCircle2} tone="bg-emerald-50 text-emerald-600"/>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="mb-4">
            <h2 className="font-bold">Task status</h2>
            <p className="text-sm text-slate-500">Current distribution across your workspace.</p>
          </div>
          <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800"/>}>
            <TaskChart data={metrics}/>
          </Suspense>
        </div>

        <div className="card p-6">
          <div className="mb-4">
            <h2 className="font-bold">Recent tasks</h2>
            <p className="text-sm text-slate-500">Latest work items in the system.</p>
          </div>
          <div className="space-y-3">
            {items.slice(0, 5).map(t => (
              <div key={t._id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t.title}</p>
                  <p className="text-xs text-slate-500">{t.assignedUser?.name || "Unassigned"}</p>
                </div>
                <span className="ml-3 whitespace-nowrap text-xs font-semibold text-indigo-600">{t.status}</span>
              </div>
            ))}
            {!items.length && <div className="py-10 text-center text-sm text-slate-500">No tasks yet. Create your first task.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
