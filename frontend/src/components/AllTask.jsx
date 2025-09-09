import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const AllTask = () => {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/tasks", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(response.data.tasks);
      } catch (error) {
        console.error("Failed to fetch tasks", error);
      }
    };
    fetchTasks();
  }, [token]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen w-full p-6 bg-gradient-to-tr from-purple-300 via-blue-200 to-green-200">

        {/* Heading */}
        <h2 className="text-3xl font-bold m-15 text-center text-gray-800">
          All Tasks
        </h2>

        {/* Task Grid */}
        {tasks.length === 0 ? (
          <div className="text-center text-gray-600 font-medium py-10 bg-white rounded-2xl shadow-md">
            No tasks found.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="p-6 bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition"
              >
                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {task.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {task.description}
                </p>

                {/* Status + User */}
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      task.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : task.status === "in-progress"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {task.status}
                  </span>
                  <span className="text-sm text-gray-500 italic">
                    {task.user?.email || task.user || "Unknown"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AllTask;


