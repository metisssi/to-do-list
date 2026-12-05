import { memo, useContext, useRef } from "react"
import { TasksContext } from "../../context/TaskContext"
import RouterLink from "../RouterLink/RouterLink"
import styles from "./todo-item.module.scss"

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
    disappearingTaskId,
    appearingTaskId
  } = useContext(TasksContext)


 
  return (
  <li
  className={`
    ${styles.todoItem}
    ${className}
    ${disappearingTaskId === id ? styles.isDisappearing : ''}
    ${appearingTaskId === id ? styles.isAppearing : ''}
  `}
>
      <input
        className={styles.checkbox}
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={({ target }) => toggleTaskComplete(id, target.checked)}

      />
      <label className={styles.label} htmlFor={id}>
        {title}
      </label>
      <RouterLink to={`/tasks/${id}`} aria-label="task detail page">
        {title}
      </RouterLink>
      <button
        className={styles.deleteButton}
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