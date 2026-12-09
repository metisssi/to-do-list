        package com.example.todo.repositories;

        import java.util.List;

        import org.springframework.data.jpa.repository.JpaRepository;

        import com.example.todo.entities.Task;

        // Repository: слой доступа к базе. Реализацию Spring создаёт сам,
        // мы описываем только интерфейс.
        // JpaRepository<Task, Long>: работаем с сущностью Task, тип id это Long.
        // Уже готовы: findAll, findById, save, deleteById, existsById и другие.
        public interface TaskRepository extends JpaRepository<Task, Long> {

            // Свой метод: имя разбирается по частям (find all, order by id, ascending)
            // и превращается в SELECT ... ORDER BY id. Как ORDER BY id в вашем JS-бэкенде.
            List<Task> findAllByOrderByIdAsc();
        }