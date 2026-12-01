import { memo } from "react"

const ToDoItem = (props) => {

   
    
  const {
    className = '',
    id,
    title,
    isDone,
    onDeleteTaskButtonClick,
    onTaskCompleteChange,
    ref
  } = props

  return (
    <li className={`todo-item ${className}`} ref={ref}>
      <input
        className="todo-item__checkbox"
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={({ target }) => onTaskCompleteChange(id, target.checked)}
      />
      <label className="todo-item__label" htmlFor={id}>
        {title}
      </label>
      <button
        className="todo-item__delete-button"
        type="button"
        aria-label="Delete"
        title="Delete"
        onClick={() => onDeleteTaskButtonClick(id)}
      >
        ✕
      </button>
    </li>
  )
}

export default memo(ToDoItem) 