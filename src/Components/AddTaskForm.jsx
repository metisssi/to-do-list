import { useContext } from "react"
import Field from "./Field"
import { TasksContext } from "../context/TaskContext"

const AddTaskForm = () => {

  const { addTask, newTaskTitle, setNewTaskTItle, newTaskInputRef } = useContext(TasksContext)

  const onSubmit = (event) => {
    event.preventDefault()
    addTask()
  }

  return (
    <form className="todo__form" onSubmit={onSubmit}>
      <Field
        id="new-task"
        label="New task title"
        inputRef={newTaskInputRef}
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default AddTaskForm