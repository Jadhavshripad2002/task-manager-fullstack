
import { useEffect, useState } from "react";
import "./App.css";

import {
  getAllTasks,
  deleteTask,
  searchTasks,
} from "./services/taskService";

import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // Search and filter states
  const [filters, setFilters] = useState({
    title: "",
    status: "",
    priority: "",
  });

  // Fetch all tasks
  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getAllTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load tasks when component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  // Dashboard statistics
  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // Create or update task
  const handleTaskSaved = async () => {
    setEditingTask(null);
    await fetchTasks();
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  // Handle search and filter inputs
  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Search tasks
  const handleSearch = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await searchTasks(filters);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Clear filters
  const handleClearFilters = async () => {
    setFilters({
      title: "",
      status: "",
      priority: "",
    });

    await fetchTasks();
  };

  return (
    <div className="app-container">

      <h1>Task Manager</h1>

      {/* Dashboard Statistics */}
      <div className="dashboard-stats">

        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{totalTasks}</h2>
        </div>

        <div className="stat-card">
          <h3>To Do</h3>
          <h2>{todoTasks}</h2>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <h2>{inProgressTasks}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h2>{completedTasks}</h2>
        </div>

      </div>

      {/* Create and Edit Task Form */}
      <TaskForm
        onTaskCreated={handleTaskSaved}
        editingTask={editingTask}
        onCancelEdit={() => setEditingTask(null)}
      />

      <hr />

      {/* Search and Filter */}
      <h2>Search and Filter Tasks</h2>

      <div className="filter-section">

        <input
          type="text"
          name="title"
          placeholder="Search by task title"
          value={filters.title}
          onChange={handleFilterChange}
        />

        <select
          name="status"
          value={filters.status}
          onChange={handleFilterChange}
        >
          <option value="">All Statuses</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          name="priority"
          value={filters.priority}
          onChange={handleFilterChange}
        >
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <button
          onClick={handleSearch}
          disabled={loading}
        >
          Search
        </button>

        <button
          onClick={handleClearFilters}
          disabled={loading}
        >
          Clear Filters
        </button>

      </div>

      <hr />

      {/* All Tasks */}
      <h2>All Tasks</h2>

      {loading ? (
        <p>Loading tasks...</p>
      ) : error ? (
        <div className="error-message">
          <p>{error}</p>

          <button onClick={fetchTasks}>
            Try Again
          </button>
        </div>
      ) : tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        <div className="task-list">

          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default App;
