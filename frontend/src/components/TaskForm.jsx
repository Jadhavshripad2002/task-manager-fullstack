
import { useEffect, useState } from "react";
import { createTask, updateTask } from "../services/taskService";

const initialFormData = {
  title: "",
  description: "",
  status: "To Do",
  priority: "Medium",
  dueDate: "",
};

function TaskForm({ onTaskCreated, editingTask, onCancelEdit }) {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // Get today's date in YYYY-MM-DD format
  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Load existing task when editing
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "To Do",
        priority: editingTask.priority || "Medium",
        dueDate: editingTask.dueDate || "",
      });
    } else {
      setFormData(initialFormData);
    }

    setError("");
    setFieldErrors({});
  }, [editingTask]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setError("");
  };

  // Validate form
  const validateForm = () => {
    const errors = {};

    if (!formData.title.trim()) {
      errors.title = "Task title is required.";
    } else if (formData.title.trim().length < 3) {
      errors.title = "Title must contain at least 3 characters.";
    }

    if (!formData.dueDate) {
      errors.dueDate = "Due date is required.";
    } else if (formData.dueDate < minDate) {
      errors.dueDate = "Due date cannot be in the past.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const taskData = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
      };

      if (editingTask) {
        await updateTask(editingTask.id, taskData);
      } else {
        await createTask(taskData);
      }

      setFormData(initialFormData);
      setFieldErrors({});

      await onTaskCreated();

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>

      <form onSubmit={handleSubmit} noValidate>

        {/* Title */}
        <div>
          <label>Title</label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            maxLength={100}
          />

          {fieldErrors.title && (
            <p className="field-error">
              {fieldErrors.title}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label>Description</label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description"
            maxLength={500}
          />
        </div>

        {/* Status */}
        <div>
          <label>Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Priority */}
        <div>
          <label>Priority</label>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Due Date */}
        <div>
          <label>Due Date</label>

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            min={minDate}
          />

          {fieldErrors.dueDate && (
            <p className="field-error">
              {fieldErrors.dueDate}
            </p>
          )}
        </div>

        {/* API Error */}
        {error && (
          <p className="form-error">
            {error}
          </p>
        )}

        {/* Buttons */}
        <button type="submit" disabled={loading}>
          {loading
            ? "Please wait..."
            : editingTask
              ? "Update Task"
              : "Create Task"}
        </button>

        {editingTask && (
          <button
            type="button"
            onClick={onCancelEdit}
            disabled={loading}
          >
            Cancel
          </button>
        )}

      </form>
    </div>
  );
}

export default TaskForm;
