import { memo, useContext, useRef } from "react"
import { TasksContext } from "../../model/TaskContext"
import RouterLink from "@/shared/ui/RouterLink"
import useCombinesRef from "@/shared/hooks/useCombinesRef"
import styles from "./todo-item.module.scss"
import { highlightCaseinsensitive } from "@/shared/utils/highlightCaseinsensitive"

const ToDoItem = (props) => {
  const { className = '', id, title, isDone } = props

  const {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
    deleteTask,
    toggleTaskComplete,
    disappearingTaskId,
    appearingTaskId,
    searchQuery,
  } = useContext(TasksContext)

  const highlightedTitle = highlightCaseinsensitive(title, searchQuery)

  const animationRef = useRef(null)
  // ...остальное без изменений
  const combinedRef = useCombinesRef(
    id === firstIncompleteTaskId ? firstIncompleteTaskRef : null,
    animationRef
  )

  return (
    <li
      className={`
        ${styles.todoItem}
        ${className}
        ${disappearingTaskId === id ? styles.isDisappearing : ''}
        ${appearingTaskId === id ? styles.isAppearing : ''}
      `}
      ref={combinedRef}
    >
      <input
        className={styles.checkbox}
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={({ target }) => toggleTaskComplete(id, target.checked)}
      />
      <label className={styles.label} htmlFor={id}>
        {/* {title} */}
        <span dangerouslySetInnerHTML={{ __html: highlightedTitle }} />
          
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