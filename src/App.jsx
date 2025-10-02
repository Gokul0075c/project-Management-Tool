import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Projects from "./components/Projects";
import ProjectDetails from "./components/ProjectDetails";
import Kanban from "./components/Kanban";
import Reports from "./components/Reports";

// Default projects template
const defaultProjects = [
  {
    id: 1,
    name: "Website Redesign",
    status: "In Progress",
    tasks: [
      { name: "UI Design", done: false },
      { name: "API Integration", done: false },
    ],
  },
  {
    id: 2,
    name: "Mobile App Launch",
    status: "Not Started",
    tasks: [],
  },
];

function App() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]); // Stores { username, password }
  const [projects, setProjects] = useState([]);

  // Handle login
  const handleLogin = (username, password) => {
    const existingUser = users.find(u => u.username === username && u.password === password);
    if (existingUser) {
      setUser(username);
      // Reset projects to default for this user
      setProjects(JSON.parse(JSON.stringify(defaultProjects)));
      return true;
    }
    return false;
  };

  // Handle signup
  const handleSignup = (username, password) => {
    const exists = users.some(u => u.username === username);
    if (exists) return false;
    setUsers([...users, { username, password }]);
    return true; // After signup, go to login page
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
    setProjects([]); // Clear projects for the next login
  };

  if (!user)
    return <Login onLogin={handleLogin} onSignup={handleSignup} />;

  return (
    <Router>
      <div className="flex">
        <aside className="w-64 bg-gray-800 text-white h-screen p-4 flex flex-col">
          <h1 className="text-xl font-bold mb-6">PM Hub</h1>
          <nav className="flex flex-col gap-2">
            <Link to="/" className="hover:underline">Dashboard</Link>
            <Link to="/projects" className="hover:underline">Projects</Link>
            <Link to="/kanban" className="hover:underline">Kanban</Link>
            <Link to="/reports" className="hover:underline">Reports</Link>
            <button onClick={handleLogout} className="mt-auto bg-red-500 p-2 rounded">Logout</button>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Dashboard projects={projects} />} />
            <Route path="/projects" element={<Projects projects={projects} setProjects={setProjects} />} />
            <Route path="/projects/:id" element={<ProjectDetails projects={projects} setProjects={setProjects} />} />
            <Route path="/kanban" element={<Kanban />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
