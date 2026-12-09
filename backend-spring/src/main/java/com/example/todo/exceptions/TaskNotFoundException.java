package com.example.todo.exceptions;

// Исключение "задача не найдена".
// На шаге 6 @ControllerAdvice превратит его в ответ 404 { "error": "Not found" }.
public class TaskNotFoundException extends RuntimeException {

    public TaskNotFoundException(Long id) {
        super("Task " + id + " not found");
    }
}