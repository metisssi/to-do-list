import { useContext } from "react"
import Field from "../Field/Field"
import { TasksContext } from "../../context/TaskContext"

const SearchTaskForm = (props) => {
  
  const { styles } = props
  const { searchQuery, setSearchQuery } = useContext(TasksContext)
  
  return (
    <form className="todo__form" onSubmit={(event) => event.preventDefault()}>
      <Field
        className={styles.field}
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