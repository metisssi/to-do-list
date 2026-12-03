import { useContext } from "react"
import Field from "./Field"
import { TasksContext } from "../context/TaskContext"

const SearchTaskForm = () => {
  
  const { searchQuery, setSearchQuery } = useContext(TasksContext)
  
  return (
    <form className="todo__form" onSubmit={(event) => event.preventDefault()}>
      <Field
        className="todo__field"
        id="search-task"
        label="Search task"
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
    </form>
  )
}

export default SearchTaskForm