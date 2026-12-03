import { memo, useContext } from "react"
import { TasksContext } from "../context/TaskContext"
import ToDoItem from "./ToDoItem"

const ToDoList = () => {
  const { tasks, filteredTasks } = useContext(TasksContext)

  const hasTasks = tasks.length > 0

  if (!hasTasks) {
    return <div className="todo__empty-message">There are no tasks yet</div>
  }

  const list = filteredTasks ?? tasks

  if (list.length === 0) {
    return <div className="todo__empty-message">Tasks not found</div>
  }

  return (
    <ul className="todo__list">
      {list.map((task) => (
        <ToDoItem
          className="todo__item"
          key={task.id}
          {...task}
        />
      ))}
    </ul>
  )
}

export default memo(ToDoList)