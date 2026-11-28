
function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="task-card">

      <div className="task-card-header">
        <h3>{task.title}</h3>

        <span className={`status-badge ${task.status
          ?.toLowerCase()
          .replace(/\s+/g, "-")}`}>
          {task.status}
        </span>
      </div>

      <p className="task-description">
        {task.description || "No description provided"}
      </p>

      <div className="task-details">
        <span>
          Priority:{" "}
          <strong className={`priority-${task.priority?.toLowerCase()}`}>
            {task.priority}
          </strong>
        </span>

        <span>
          Due Date: {task.dueDate || "Not specified"}
        </span>
      </div>

      <div className="task-actions">
        <button
          className="edit-btn"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default TaskCard;
