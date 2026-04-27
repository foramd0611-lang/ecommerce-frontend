import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useShop();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSubmitting(true);
      setError("");
      await signup(form);
      navigate("/shop", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-4xl bg-white p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
        Join Gocart
      </p>
      <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold">
        Create Account
      </h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          required
          className="w-full rounded-2xl bg-surface-container-low px-4 py-3"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          type="email"
          required
          className="w-full rounded-2xl bg-surface-container-low px-4 py-3"
        />
        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          type="password"
          required
          className="w-full rounded-2xl bg-surface-container-low px-4 py-3"
        />

        {error && (
          <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-linear-to-r from-emerald-700 to-emerald-500 px-6 py-3 text-sm font-semibold text-white disabled:opacity-70"
        >
          {submitting ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <p className="mt-5 text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-emerald-700">
          Login
        </Link>
      </p>
    </div>
  );
}

export default SignupPage;
