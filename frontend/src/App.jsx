import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import IsLogged from "./protectedRoutes/IsLogged";
import TaskTable from "./components/TaskTable";
import AllTask from "./components/AllTask";

const App = () => {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <IsLogged>
              {" "}
              <Home />{" "}
            </IsLogged>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <IsLogged>
              <TaskTable />
            </IsLogged>
          }
        />
        <Route
          path="/alltasks"
          element={
            <IsLogged>
              <AllTask />
            </IsLogged>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
