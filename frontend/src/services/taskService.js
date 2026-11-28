
const API_URL = "http://localhost:8080/api/tasks";

// Common API response handler
const handleResponse = async (response) => {
  if (response.ok) {
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  }

  let message = "Something went wrong. Please try again.";

  try {
    const errorData = await response.json();

    message =
      errorData.message ||
      errorData.error ||
      errorData.detail ||
      message;
  } catch {
    if (response.status === 400) {
      message = "Invalid request. Please check your input.";
    } else if (response.status === 404) {
      message = "Requested task was not found.";
    } else if (response.status === 500) {
      message = "Internal server error. Please try again later.";
    } else {
      message = `Request failed with status ${response.status}.`;
    }
  }

  throw new Error(message);
};

// Common fetch handler
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, options);
    return await handleResponse(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the server. Please check whether Spring Boot is running."
      );
    }

    throw error;
  }
};

// GET: Fetch all tasks
export const getAllTasks = async () => {
  return await apiRequest(API_URL);
};

// POST: Create task
export const createTask = async (task) => {
  return await apiRequest(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });
};

// PUT: Update task
export const updateTask = async (id, task) => {
  return await apiRequest(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });
};

// DELETE: Delete task
export const deleteTask = async (id) => {
  return await apiRequest(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};

// GET: Search and filter tasks
export const searchTasks = async (filters) => {
  const params = new URLSearchParams();

  if (filters.title.trim()) {
    params.append("title", filters.title.trim());
  }

  if (filters.status) {
    params.append("status", filters.status);
  }

  if (filters.priority) {
    params.append("priority", filters.priority);
  }

  return await apiRequest(
    `${API_URL}/search?${params.toString()}`
  );
};
