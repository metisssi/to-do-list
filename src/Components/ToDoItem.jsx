import { memo, useContext } from "react"
import { TasksContext } from "../context/TaskContext"
import RouterLink from "./RouterLink"


const ToDoItem = (props) => {
  const {
    className = '',
    id,
    title,
    isDone,
  } = props

  const {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
    deleteTask,
    toggleTaskComplete,
  } = useContext(TasksContext)

  return (
    <li
      className={`todo-item ${className}`}
      ref={id === firstIncompleteTaskId ? firstIncompleteTaskRef : null}
    >
      <input
        className="todo-item__checkbox"
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={({ target }) => toggleTaskComplete(id, target.checked)}
      />
      <label className="todo-item__label visually-hidden" htmlFor={id}>
        {title}
      </label>
      <RouterLink to={`/tasks/${id}`} aria-label="task detail page">
        {title}
      </RouterLink>
      <button
        className="todo-item__delete-button"
        type="button"
        aria-label="Delete"
        title="Delete"
        onClick={() => deleteTask(id)}
      >
        ✕
      </button>
    </li>
  )
}

export default memo(ToDoItem)