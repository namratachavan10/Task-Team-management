import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Edit3,
  Eye,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useTasks } from "../hooks/useTasks";
import api from "../services/api";
import TaskModal from "../components/TaskModal";

const badge = {
  Pending: "bg-amber-50 text-amber-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

export default function Tasks() {
  const {
    items = [],
    page = 1,
    pages = 1,
    total = 0,
    loading,
    error,
  } = useSelector((state) => state.tasks);

  const { fetchTasks } = useTasks();

  const [users, setUsers] = useState([]);

  const [filters, setFilters] = useState({
    search: "",
    status: "All",
    priority: "All",
    sort: "asc",
    page: 1,
  });

  const [modal, setModal] = useState({
    open: false,
    task: null,
  });

  const [detail, setDetail] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const loadTasks = useCallback(() => {
    return fetchTasks(filters);
  }, [fetchTasks, filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    api
      .get("/users")
      .then(({ data }) => {
        if (Array.isArray(data)) {
          setUsers(data);
        } else if (Array.isArray(data.users)) {
          setUsers(data.users);
        } else if (Array.isArray(data.data)) {
          setUsers(data.data);
        } else {
          setUsers([]);
        }
      })
      .catch((err) => {
        console.error(
          "Failed to load users:",
          err.response?.data || err.message
        );
        setUsers([]);
      });
  }, []);

  const metricsText = useMemo(() => {
    return `${total} task${total === 1 ? "" : "s"} found`;
  }, [total]);

  const changeFilter = (key, value) => {
    setFilters((current) => ({
      ...current,
      [key]: value,
      page: key === "page" ? value : 1,
    }));
  };

  const saveTask = async (data) => {
    setSaving(true);
    setMessage("");

    try {
      if (modal.task) {
        await api.put(`/tasks/${modal.task._id}`, data);
        setMessage("Task updated successfully.");
      } else {
        await api.post("/tasks", data);
        setMessage("Task created successfully.");
      }

      setModal({
        open: false,
        task: null,
      });

      await loadTasks();
    } catch (error) {
      console.error(
        "Task save error:",
        error.response?.data || error.message
      );

      setMessage(
        error.response?.data?.message ||
          "Unable to save task."
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (
      !window.confirm(
        "Delete this task? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      await api.delete(`/tasks/${id}`);

      setMessage("Task deleted successfully.");

      await loadTasks();
    } catch (error) {
      console.error(
        "Task delete error:",
        error.response?.data || error.message
      );

      setMessage(
        error.response?.data?.message ||
          "Unable to delete task."
      );
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold">
            Tasks
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {metricsText}
          </p>
        </div>

        <button
          className="btn-primary flex items-center gap-2 self-start"
          onClick={() =>
            setModal({
              open: true,
              task: null,
            })
          }
        >
          <Plus size={18} />
          New Task
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-700">
          {message}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="card mb-5 p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="relative md:col-span-1">
            <Search
              size={17}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              className="input pl-9"
              placeholder="Search by title..."
              value={filters.search}
              onChange={(event) =>
                changeFilter(
                  "search",
                  event.target.value
                )
              }
            />
          </div>

          <select
            className="input"
            value={filters.status}
            onChange={(event) =>
              changeFilter(
                "status",
                event.target.value
              )
            }
          >
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <select
            className="input"
            value={filters.priority}
            onChange={(event) =>
              changeFilter(
                "priority",
                event.target.value
              )
            }
          >
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <select
            className="input"
            value={filters.sort}
            onChange={(event) =>
              changeFilter(
                "sort",
                event.target.value
              )
            }
          >
            <option value="asc">
              Due date: earliest
            </option>

            <option value="desc">
              Due date: latest
            </option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Loading tasks...
            </div>
          ) : items.length > 0 ? (
            <table className="w-full min-w-[800px] text-left">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
                <tr>
                  <th className="px-5 py-4">
                    Task
                  </th>

                  <th>Priority</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Assigned To</th>
                  <th className="pr-5">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {items.map((task) => (
                  <tr
                    key={task._id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold">
                        {task.title}
                      </p>

                      <p className="max-w-xs truncate text-xs text-slate-500">
                        {task.description ||
                          "No description"}
                      </p>
                    </td>

                    <td>
                      <span className="text-sm">
                        {task.priority}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          badge[task.status] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>

                    <td className="text-sm">
                      {task.dueDate
                        ? new Date(
                            task.dueDate
                          ).toLocaleDateString()
                        : "—"}
                    </td>

                    <td className="text-sm">
                      {task.assignedUser?.name ||
                        task.assignedTo?.name ||
                        "—"}
                    </td>

                    <td className="pr-5">
                      <div className="flex gap-1">
                        <button
                          title="View"
                          onClick={() =>
                            setDetail(task)
                          }
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() =>
                            setModal({
                              open: true,
                              task,
                            })
                          }
                          className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"
                        >
                          <Edit3 size={16} />
                        </button>

                        <button
                          title="Delete"
                          onClick={() =>
                            remove(task._id)
                          }
                          className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-16 text-center text-sm text-slate-500">
              {total > 0
                ? "No tasks match your filters."
                : "No tasks found. Create your first task."}
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4 text-sm dark:border-slate-800">
          <span className="text-slate-500">
            Page {page} of {pages}
          </span>

          <div className="flex gap-2">
            <button
              disabled={page <= 1 || loading}
              onClick={() =>
                changeFilter(
                  "page",
                  page - 1
                )
              }
              className="btn-secondary disabled:opacity-40"
            >
              Previous
            </button>

            <button
              disabled={
                page >= pages || loading
              }
              onClick={() =>
                changeFilter(
                  "page",
                  page + 1
                )
              }
              className="btn-secondary disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      <TaskModal
        open={modal.open}
        users={users}
        initial={modal.task}
        onSubmit={saveTask}
        onCancel={() =>
          setModal({
            open: false,
            task: null,
          })
        }
        submitting={saving}
      />

      {/* Details Modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="card w-full max-w-lg p-6">
            <div className="flex justify-between">
              <h2 className="text-xl font-bold">
                {detail.title}
              </h2>

              <button
                onClick={() =>
                  setDetail(null)
                }
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {detail.description ||
                "No description provided."}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-500">
                  Priority
                </span>

                <div className="font-semibold">
                  {detail.priority}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-500">
                  Status
                </span>

                <div className="font-semibold">
                  {detail.status}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-500">
                  Due Date
                </span>

                <div className="font-semibold">
                  {detail.dueDate
                    ? new Date(
                        detail.dueDate
                      ).toLocaleDateString()
                    : "—"}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-500">
                  Assigned To
                </span>

                <div className="font-semibold">
                  {detail.assignedUser?.name ||
                    detail.assignedTo?.name ||
                    "—"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}