import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

function ProjectDetails({ projects, setProjects }) {
  const { id } = useParams();
  const projectId = parseInt(id);
  const project = projects.find((p) => p.id === projectId);
  const navigate = useNavigate();

  const [taskName, setTaskName] = useState("");

  if (!project) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const addTask = () => {
    if (!taskName.trim()) return;
    const updatedProjects = projects.map((p) =>
      p.id === projectId ? { ...p, tasks: [...p.tasks, { name: taskName, done: false }] } : p
    );
    setProjects(updatedProjects);
    setTaskName("");
  };

  const toggleTaskDone = (index) => {
    const updatedProjects = projects.map((p) =>
      p.id === projectId
        ? {
            ...p,
            tasks: p.tasks.map((t, i) =>
              i === index ? { ...t, done: !t.done } : t
            ),
          }
        : p
    );
    setProjects(updatedProjects);
  };

  const deleteTask = (index) => {
    const updatedProjects = projects.map((p) =>
      p.id === projectId
        ? { ...p, tasks: p.tasks.filter((_, i) => i !== index) }
        : p
    );
    setProjects(updatedProjects);
  };

  return (
    <div className="p-6">
      <Link to="/projects" className="text-blue-500 underline">
        &larr; Back to Projects
      </Link>
      <h1 className="text-3xl font-bold my-4">{project.name}</h1>
      <p>Status: {project.status}</p>

      {/* Task List */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">Tasks</h2>
        <ul>
          {project.tasks.map((t, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center mb-1"
            >
              <span
                className={`flex-1 ${t.done ? "line-through text-gray-400" : ""}`}
              >
                {t.name}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleTaskDone(idx)}
                  className="text-green-500"
                >
                  {t.done ? "Undo" : "Done"}
                </button>
                <button
                  onClick={() => deleteTask(idx)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex mt-2 gap-2">
          <input
            type="text"
            placeholder="New task"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="border p-1 rounded flex-1"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white p-1 rounded"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
