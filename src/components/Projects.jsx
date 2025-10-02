import React, { useState } from "react";
import { Link } from "react-router-dom";

function Projects({ projects, setProjects }) {
  const [newProjectName, setNewProjectName] = useState("");
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingProjectName, setEditingProjectName] = useState("");

  const addProject = () => {
    if (!newProjectName.trim()) return;
    const newProj = {
      id: Date.now(),
      name: newProjectName,
      status: "Not Started",
      tasks: [],
    };
    setProjects([...projects, newProj]);
    setNewProjectName("");
  };

  const editProject = (id) => {
    setEditingProjectId(id);
    const proj = projects.find((p) => p.id === id);
    setEditingProjectName(proj.name);
  };

  const saveProject = (id) => {
    setProjects(
      projects.map((p) => (p.id === id ? { ...p, name: editingProjectName } : p))
    );
    setEditingProjectId(null);
    setEditingProjectName("");
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>

      {/* Add New Project */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="New project name"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button onClick={addProject} className="bg-blue-500 text-white px-4 rounded">
          Add Project
        </button>
      </div>

      {/* Projects List */}
      {projects.map((p) => (
        <div
          key={p.id}
          className="border rounded p-4 mb-4 shadow hover:shadow-lg transition"
        >
          <div className="flex justify-between items-center">
            {editingProjectId === p.id ? (
              <div className="flex gap-2 flex-1">
                <input
                  value={editingProjectName}
                  onChange={(e) => setEditingProjectName(e.target.value)}
                  className="border p-1 rounded flex-1"
                />
                <button
                  onClick={() => saveProject(p.id)}
                  className="bg-green-500 text-white px-2 rounded"
                >
                  Save
                </button>
              </div>
            ) : (
              <Link
                to={`/projects/${p.id}`}
                className="text-xl font-semibold text-blue-600 underline flex-1"
              >
                {p.name}
              </Link>
            )}

            <div className="flex gap-2">
              {editingProjectId !== p.id && (
                <button onClick={() => editProject(p.id)} className="text-yellow-500">
                  Edit
                </button>
              )}
              <button onClick={() => deleteProject(p.id)} className="text-red-500">
                Delete
              </button>
            </div>
          </div>

          <p className="mt-1 text-sm">Status: {p.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Projects;
