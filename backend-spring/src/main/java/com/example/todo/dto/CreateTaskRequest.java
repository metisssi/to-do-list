package com.example.todo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// DTO (Data Transfer Object): то, что клиент присылает в теле POST /tasks.
// record это короткая запись класса только с данными (поля, конструктор и геттеры создаются сами).
// Аннотации проверяют данные: пустой заголовок или длиннее 200 символов дадут ошибку 400.
public record CreateTaskRequest(
        @NotBlank @Size(max = 200) String title,
        Boolean isDone) {
}