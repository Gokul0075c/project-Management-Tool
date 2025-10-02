import React, { useContext, useState } from "react";
import { TaskContext } from "./TaskContext";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"];

function Dashboard() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => ({ ...prev, todo: [...prev.todo, newTask] }));
    setNewTask("");
  };

  const totalTasks = Object.values(tasks).reduce((acc, arr) => acc + arr.length, 0);

  const pieData = Object.entries(tasks).map(([key, value]) => ({
    name: key.toUpperCase(),
    value: value.length,
  }));

  const barData = [
    { name: "Todo", Tasks: tasks.todo.length },
    { name: "In Progress", Tasks: tasks.inprogress.length },
    { name: "Review", Tasks: tasks.review.length },
    { name: "Done", Tasks: tasks.done.length },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-blue-500 text-white p-4 rounded shadow">
          <h2 className="font-bold">Total Tasks</h2>
          <p className="text-3xl">{totalTasks}</p>
        </div>
        <div className="bg-green-500 text-white p-4 rounded shadow">
          <h2 className="font-bold">Todo</h2>
          <p className="text-3xl">{tasks.todo.length}</p>
        </div>
        <div className="bg-yellow-500 text-white p-4 rounded shadow">
          <h2 className="font-bold">In Progress</h2>
          <p className="text-3xl">{tasks.inprogress.length}</p>
        </div>
        <div className="bg-purple-500 text-white p-4 rounded shadow">
          <h2 className="font-bold">Done</h2>
          <p className="text-3xl">{tasks.done.length}</p>
        </div>
      </div>

      {/* Add Quick Task */}
      <div className="flex gap-2">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task"
          className="border p-2 rounded flex-1"
        />
        <button onClick={addTask} className="bg-green-500 text-white p-2 rounded">Add</button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow h-64">
          <h2 className="font-bold mb-2">Task Distribution</h2>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded shadow h-64">
          <h2 className="font-bold mb-2">Tasks by Status</h2>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Tasks" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">Recent Tasks</h2>
        <ul>
          {Object.entries(tasks).flatMap(([col, arr]) => arr.map((task) => ({ col, task }))).slice(-5).map((t, idx) => (
            <li key={idx} className="flex justify-between border-b py-1">
              <span>{t.task}</span>
              <span className="text-sm text-gray-500">{t.col.toUpperCase()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
