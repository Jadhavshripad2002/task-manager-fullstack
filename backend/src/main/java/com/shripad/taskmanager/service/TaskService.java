
package com.shripad.taskmanager.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.shripad.taskmanager.entity.Task;
import com.shripad.taskmanager.exception.ResourceNotFoundException;
import com.shripad.taskmanager.repository.TaskRepository;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    
    
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }


public Task getTaskById(Long id) {

    return taskRepository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Task not found with ID: " + id
                )
            );
}

   


    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

   
    public Task updateTask(Long id, Task updatedTask) {

        Task existingTask = getTaskById(id);

        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setStatus(updatedTask.getStatus());
        existingTask.setPriority(updatedTask.getPriority());
        existingTask.setDueDate(updatedTask.getDueDate());

        return taskRepository.save(existingTask);
    }

    
    public void deleteTask(Long id) {
        Task task = getTaskById(id);
        taskRepository.delete(task);
    }



    public List<Task> searchAndFilterTasks(
            String title,
            String status,
            String priority) {

        return taskRepository.searchAndFilterTasks(
                title, status, priority);
    }
    
    
}
