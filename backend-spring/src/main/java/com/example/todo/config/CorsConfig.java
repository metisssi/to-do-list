package com.example.todo.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

// CORS: без него браузер блокирует запросы React (localhost:5173) к API (localhost:3001),
// потому что это разные адреса. curl и Postman работают и без него.
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    // Разрешённые адреса фронтенда через запятую. По умолчанию локальный Vite.
    // На сервере можно задать переменной окружения APP_CORS_ORIGINS
    @Value("${app.cors.origins:http://localhost:5173}")
    private String[] origins;

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins(origins)
                .allowedMethods("GET", "POST", "PATCH", "DELETE", "OPTIONS");
    }
}