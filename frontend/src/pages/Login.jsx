import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/users/login", {
        email,
        password,
      });

      alert(res.data.message);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      navigate("/");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
        navigate("/register");
      } else {
        alert("Network error, please try again");
      }
    }
  };

  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gradient-to-tr from-purple-300 via-blue-200 to-green-200">
      <div className="backdrop-blur-md bg-white/70 shadow-xl p-10 rounded-3xl w-[400px] border border-white/40">
        <h1 className="text-3xl font-extrabold mb-8 text-center text-gray-800">
          Login
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
          />
          <button
            type="submit"
            className="bg-purple-500 shadow-lg text-white font-semibold hover:bg-purple-600 py-3 rounded-xl transition duration-200"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-gray-600 text-sm">
          Don’t have an account?{" "}
          <a href="/register" className="text-purple-600 font-semibold hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;

