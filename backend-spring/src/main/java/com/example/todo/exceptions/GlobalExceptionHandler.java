package com.example.todo.exceptions;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

// @RestControllerAdvice: единое место, где исключения из любого контроллера
// превращаются в ответы. Формат ошибки такой же, как в JS-бэкенде: { "error": "..." }
@RestControllerAdvice
public class GlobalExceptionHandler {

    // Задача не найдена, или в адресе вместо числа что-то другое (/tasks/abc): 404
    @ExceptionHandler({ TaskNotFoundException.class, MethodArgumentTypeMismatchException.class })
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String, String> handleNotFound() {
        return Map.of("error", "Not found");
    }

    // Не прошла проверка (@NotBlank, @Size, @NotNull) или тело запроса не удалось разобрать: 400
    @ExceptionHandler({ MethodArgumentNotValidException.class, HttpMessageNotReadableException.class })
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> handleBadRequest() {
        return Map.of("error", "Invalid request");
    }
}