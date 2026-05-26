import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#1a1a2e] p-8 rounded-2xl border border-purple-700 shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-purple-500 mb-2">
          SwiftWheels
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Login to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <button
            className="w-full bg-purple-600 hover:bg-purple-700 transition-all py-3 rounded-xl font-semibold"
          >
            Login
          </button>

        </form>

        <p className="text-gray-400 text-center mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-purple-400"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;