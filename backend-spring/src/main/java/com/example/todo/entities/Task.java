package com.example.todo.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

// Entity: Java-класс, который соответствует таблице tasks в базе
@Entity
@Table(name = "tasks")
public class Task {

    // id создаёт сама база (BIGSERIAL), поэтому IDENTITY
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    // В базе колонка называется is_done, а в Java поле done
    @Column(name = "is_done", nullable = false)
    private boolean done;

    // Пустой конструктор нужен JPA, снаружи его вызывать не надо
    protected Task() {
    }

    public Task(String title) {
        this.title = title;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isDone() {
        return done;
    }

    public void setDone(boolean done) {
        this.done = done;
    }
}