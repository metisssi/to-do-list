import { useContext, useState } from "react"
import Field from "./Field"
import { TasksContext } from "../context/TaskContext"

const AddTaskForm = () => {
  const {
    addTask,
    newTaskTitle = "",
    setNewTaskTitle,
    newTaskInputRef,
  } = useContext(TasksContext) ?? {}

  const [error, setError] = useState("")

  const clearNewTaskTitle = newTaskTitle.trim()
  const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0

  const onSubmit = (event) => {
    event.preventDefault()

    if (!isNewTaskTitleEmpty) {
      addTask?.(clearNewTaskTitle)
      setError("")
    }
  }

  const onInput = (event) => {
    const { value } = event.target
    const clearValue = value.trim()
    const hasOnlySpaces = value.length > 0 && clearValue.length === 0
 
    setNewTaskTitle?.(value)
    setError(hasOnlySpaces ? "The task cannot be empty" : "")
  }

  return (
    <form className="todo__form" onSubmit={onSubmit}>
      <Field
        id="new-task"
        label="New task title"
        value={newTaskTitle}
        error={error}
        onChange={onInput}
        inputRef={newTaskInputRef}
      />
      <button type="submit" disabled={isNewTaskTitleEmpty}>
        Add
      </button>
    </form>
  )
}

export default AddTaskForm