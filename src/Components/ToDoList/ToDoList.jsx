import { memo, useContext } from "react"
import { TasksContext } from "../../context/TaskContext"
import ToDoItem from "../ToDoItem/ToDoItem"

const ToDoList = (props) => {

  const { styles } = props

  const { tasks, filteredTasks } = useContext(TasksContext)

  const hasTasks = tasks.length > 0

  if (!hasTasks) {
    return <div className={styles.emptyMessage}>There are no tasks yet</div>
  }

  const list = filteredTasks ?? tasks

  if (list.length === 0) {
    return <div className={styles.emptyMessage}>Tasks not found</div>
  }

  return (
    <ul className={styles.list}>
      {list.map((task) => (
        <ToDoItem
          className={styles.item}
          key={task.id}
          {...task}
        />
      ))}
    </ul>
  )
}

export default memo(ToDoList)