import React, { useContext } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TaskContext } from "./TaskContext";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"];

function Reports() {
  const { tasks } = useContext(TaskContext);

  const data = Object.entries(tasks).map(([key, value]) => ({
    name: key.toUpperCase(),
    value: value.length,
  }));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Reports</h1>
      <div className="w-full h-64 bg-white rounded shadow p-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Reports;
