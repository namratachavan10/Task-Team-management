import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/register", form);
      dispatch(setCredentials(data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-900">
        <div className="mb-8">
          <p className="font-bold text-indigo-600">TaskFlow</p>
          <h1 className="mt-2 text-2xl font-bold">Create your account</h1>
          <p className="mt-2 text-sm text-slate-500">Start managing your team's work.</p>
        </div>
        {error && <div className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <input required minLength={2} className="input" placeholder="Full name" value={form.name} onChange={e => setForm({...form, name:e.target.value})}/>
          <input required type="email" className="input" placeholder="Email address" value={form.email} onChange={e => setForm({...form, email:e.target.value})}/>
          <input required minLength={6} type="password" className="input" placeholder="Password (min 6 characters)" value={form.password} onChange={e => setForm({...form, password:e.target.value})}/>
          <button className="btn-primary w-full" disabled={loading}>{loading ? "Creating..." : "Create Account"}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Already registered? <Link className="font-semibold text-indigo-600" to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
