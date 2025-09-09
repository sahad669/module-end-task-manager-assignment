import React from "react";
import Navbar from "../components/Navbar";
import TaskTable from "../components/TaskTable";

const Home = () => {
  return (
    <div className="bg-gradient-to-tr from-purple-300 via-blue-200 to-green-200 min-h-screen">
      <Navbar />
      <div className="flex flex-col justify-start items-center px-2 sm:px-4 pt-24">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
          My Tasks
        </h1>
        <TaskTable />
      </div>
    </div>
  );
};

export default Home;




