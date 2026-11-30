import Field from "./Field"

const AddTaskForm = ({ addTask, newTaskInputRef }) => {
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