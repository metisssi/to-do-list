package com.example.todo.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.example.todo.dto.CreateTaskRequest;
import com.example.todo.dto.TaskResponse;
import com.example.todo.dto.UpdateTaskRequest;
import com.example.todo.services.TaskService;

import jakarta.validation.Valid;

// Controller: принимает HTTP-запросы и отдаёт ответы. Логики здесь почти нет,
// всё делегируем сервису. @RestController значит, что методы возвращают JSON.
// @RequestMapping("/tasks") это общий префикс адреса для всех методов (как app.use('/tasks') в Express).
@RestController
@RequestMapping("/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // GET /tasks
    @GetMapping
    public List<TaskResponse> getAll() {
        return taskService.getAll();
    }

    // GET /tasks/5   ({id} из адреса попадает в параметр id)
    @GetMapping("/{id}")
    public TaskResponse getById(@PathVariable Long id) {
        return taskService.getById(id);
    }

    // POST /tasks   @RequestBody превращает JSON в CreateTaskRequest,
    // @Valid запускает проверки (@NotBlank, @Size). По умолчанию код ответа 200, нужен 201.
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponse create(@Valid @RequestBody CreateTaskRequest request) {
        return taskService.create(request);
    }

    // PATCH /tasks/5   тело { "isDone": true }
    @PatchMapping("/{id}")
    public TaskResponse updateDone(@PathVariable Long id, @Valid @RequestBody UpdateTaskRequest request) {
        return taskService.updateDone(id, request);
    }

    // DELETE /tasks/5   как в Express-версии возвращаем пустой объект {}
    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        taskService.delete(id);
        return Map.of();
    }
}