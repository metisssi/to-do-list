package com.example.todo.services;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.todo.dto.CreateTaskRequest;
import com.example.todo.dto.TaskResponse;
import com.example.todo.dto.UpdateTaskRequest;
import com.example.todo.entities.Task;
import com.example.todo.exceptions.TaskNotFoundException;
import com.example.todo.repositories.TaskRepository;

// Service: бизнес-логика. Контроллер будет вызывать только его, а он обращается к репозиторию.
@Service
public class TaskService {

    private final TaskRepository taskRepository;

    // Spring сам передаст сюда готовый TaskRepository (внедрение зависимостей)
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // readOnly = true: транзакция только для чтения, это быстрее и безопаснее
    @Transactional(readOnly = true)
    public List<TaskResponse> getAll() {
        return taskRepository.findAllByOrderByIdAsc().stream()
                .map(TaskResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public TaskResponse getById(Long id) {
        return TaskResponse.from(findOrThrow(id));
    }

    @Transactional
    public TaskResponse create(CreateTaskRequest request) {
        Task task = new Task(request.title().trim());

        if (request.isDone() != null) {
        task.setDone(request.isDone());
        }

    return TaskResponse.from(taskRepository.save(task));
}

    // Отдельного save тут нет: внутри @Transactional Hibernate сам заметит,
    // что поле изменилось, и сохранит изменения при завершении метода
    @Transactional
    public TaskResponse updateDone(Long id, UpdateTaskRequest request) {
        Task task = findOrThrow(id);
        task.setDone(request.isDone());
        return TaskResponse.from(task);
    }

    @Transactional
    public void delete(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new TaskNotFoundException(id);
        }
        taskRepository.deleteById(id);
    }

    // Общий помощник: найти задачу или бросить исключение
    private Task findOrThrow(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException(id));
    }
}