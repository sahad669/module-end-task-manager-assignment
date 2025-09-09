import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      return alert("Passwords do not match!");
    }

    try {
      const res = await axios.post("http://localhost:3000/api/users/register", {
        email,
        password,
      });

      if (!res.data.success) {
        return alert(res.data.message);
      }

      localStorage.setItem("token", res.data.token);
      alert(res.data.message);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
      console.error(error.message);
    }
  };

  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gradient-to-tr from-purple-300 via-blue-200 to-green-200">
      <div className="backdrop-blur-md bg-white/70 shadow-xl p-10 rounded-3xl w-[400px] border border-white/40">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
          Create Your Account
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
            type="email"
            placeholder="Enter your email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
            type="password"
            placeholder="Password"
          />
          <input
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
            type="password"
            placeholder="Confirm Password"
          />
          <button
            className="bg-purple-500 shadow-lg text-white font-semibold hover:bg-purple-600 py-3 rounded-xl transition duration-200"
            type="submit"
          >
            Sign Up
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-purple-600 font-semibold hover:underline"
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;


