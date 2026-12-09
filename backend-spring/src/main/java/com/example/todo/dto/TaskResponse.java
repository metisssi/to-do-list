package com.example.todo.dto;

import com.example.todo.entities.Task;

// То, что API возвращает клиенту: { "id": 1, "title": "...", "isDone": false }
// Entity наружу не отдаём: так внутреннее устройство базы не связано с форматом API.
public record TaskResponse(
        Long id,
        String title,
        boolean isDone) {

    // Превращает entity в ответ
    public static TaskResponse from(Task task) {
        return new TaskResponse(task.getId(), task.getTitle(), task.isDone());
    }
}