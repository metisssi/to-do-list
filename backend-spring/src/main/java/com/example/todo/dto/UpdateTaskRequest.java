package com.example.todo.dto;

import jakarta.validation.constraints.NotNull;

// Тело запроса PATCH /tasks/{id}: { "isDone": true }
// Тип Boolean (с большой буквы) позволяет отличить "поле не прислали" (null) от false,
// а @NotNull в этом случае вернёт ошибку 400.
public record UpdateTaskRequest(
        @NotNull Boolean isDone) {
}
