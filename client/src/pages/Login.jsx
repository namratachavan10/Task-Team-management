import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import api from "../services/api";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/login", form);
      dispatch(setCredentials(data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-900">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white"><LockKeyhole/></div>
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to your TaskFlow workspace.</p>
        </div>
        {error && <div className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <input required type="email" className="input" placeholder="Email address" value={form.email} onChange={e => setForm({...form, email:e.target.value})}/>
          <input required minLength={6} type="password" className="input" placeholder="Password" value={form.password} onChange={e => setForm({...form, password:e.target.value})}/>
          <label className="flex items-center gap-2 text-sm text-slate-500"><input type="checkbox" checked={form.remember} onChange={e => setForm({...form, remember:e.target.checked})}/> Remember Me</label>
          <button className="btn-primary w-full" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">New here? <Link className="font-semibold text-indigo-600" to="/register">Create an account</Link></p>
      </div>
    </div>
  );
}
