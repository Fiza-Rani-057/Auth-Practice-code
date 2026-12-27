
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../Service/api";

import { useAuth } from "../Context/AuthContext.jsx";

function Login() {
  const navigate = useNavigate();
  const { getUser } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", form);

      setMessage(response.data.message);

      await getUser();
      navigate("/dashboard");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080d18] px-4 py-10">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">

        {/* Header */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15 text-3xl text-blue-400">
            ✦
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white">
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Login to access your account
          </p>

        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              required
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={form.password}
              required
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 hover:shadow-blue-500/30 active:scale-[0.98]"
          >
            Login →
          </button>

        </form>

        {/* Message */}
        {message && (
          <p className="mt-4 text-center text-sm text-red-400">
            {message}
          </p>
        )}

        {/* Footer */}
        <p className="mt-7 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-blue-400 transition hover:text-blue-300"
          >
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
