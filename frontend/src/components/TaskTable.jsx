import React, { useEffect, useState } from "react";
import axios from "axios";

const TaskTable = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [createdDate, setCreatedDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCreatedDate, setEditCreatedDate] = useState("");
  const [editStatus, setEditStatus] = useState("pending");
  const token = localStorage.getItem("token");

  const fetchtasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:3000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(response.data.tasks || []);
    } catch (err) {
      setTasks([]);
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchtasks();
  }, []);

  // Create Task
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/api/tasks",
        { title, description, createdDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Task created successfully");
      setTitle("");
      setDescription("");
      setCreatedDate("");
      fetchtasks();
    } catch (err) {
      alert("Error creating task");
    }
  };

  // Update Task
  const handleUpdate = async () => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/api/tasks/${editingId}`,
        {
          title: editTitle,
          description: editDescription,
          createdDate: editCreatedDate,
          status: editStatus,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message);
      setEditingId(null);
      fetchtasks();
    } catch (err) {
      alert("Error updating task");
    }
  };

  // Delete Task
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/tasks/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Task deleted successfully");
      fetchtasks();
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  // Start Editing
  const handleEditInit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditCreatedDate(task.createdDate);
    setEditStatus(task.status);
  };

  // Cancel Editing
  const handleEditCancel = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
    setEditCreatedDate("");
    setEditStatus("pending");
  };

  return (
    <>
      <div className="backdrop-blur-md bg-white/70 shadow-xl p-8 rounded-3xl w-full max-w-2xl border border-white/40 mb-10">
        <h2 className="text-2xl font-extrabold text-center text-gray-800 mb-6">
          Create a Task
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
            required
          />
          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80 resize-none"
            rows={3}
            required
          />
          <input
            type="date"
            value={createdDate}
            onChange={(e) => setCreatedDate(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
            required
          />
          <button
            type="submit"
            className="bg-purple-500 shadow-lg text-white font-semibold hover:bg-purple-600 py-3 rounded-xl transition duration-200"
          >
            Save Task
          </button>
        </form>
      </div>

      {/* Task List */}
      <div className="w-full max-w-6xl">
        {loading ? (
          <div className="p-6 text-center text-gray-700 font-medium bg-white/70 backdrop-blur-md rounded-2xl shadow-md">
            Loading...
          </div>
        ) : tasks.length === 0 ? (
          <div className="p-6 text-center text-gray-700 font-medium bg-white/70 backdrop-blur-md rounded-2xl shadow-md">
            <p>No tasks found.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <div
                key={task._id}
                className={`p-6 rounded-2xl shadow-lg border backdrop-blur-md bg-white/80 transition ${
                  task.status === "completed"
                    ? "border-green-400"
                    : "border-gray-200"
                }`}
              >
                {editingId === task._id ? (
                  <div className="flex flex-col gap-3">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="p-3 border rounded-xl bg-white/90"
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="p-3 border rounded-xl bg-white/90 resize-none"
                      rows={2}
                    />
                    <input
                      type="date"
                      value={editCreatedDate}
                      onChange={(e) => setEditCreatedDate(e.target.value)}
                      className="p-3 border rounded-xl bg-white/90"
                    />
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="p-3 border rounded-xl bg-white/90"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In-Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <div className="flex gap-2">
                      <button
                        onClick={handleUpdate}
                        className="flex-1 bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600"
                      >
                        Update
                      </button>
                      <button
                        onClick={handleEditCancel}
                        className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {task.title}
                    </h3>
                    <p className="text-gray-600 mb-2">{task.description}</p>
                    <p className="text-sm text-gray-500 mb-2">
                      Date: {task.createdDate}
                    </p>
                    <span
                      className={`inline-block px-3 py-1 text-sm rounded-full mb-3 ${
                        task.status === "completed"
                          ? "bg-green-200 text-green-800"
                          : task.status === "in-progress"
                          ? "bg-yellow-200 text-yellow-800"
                          : "bg-gray-200 text-gray-800"
                      }`}
                    >
                      {task.status}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditInit(task)}
                        className="flex-1 bg-purple-500 text-white px-4 py-2 rounded-xl hover:bg-purple-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="flex-1 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
   </>
  );
};

export default TaskTable;

