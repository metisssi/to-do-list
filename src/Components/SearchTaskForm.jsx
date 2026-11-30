import Field from "./Field"

const SearchTaskForm = (props) => {

    const { searchQuery, setSearchQuery } = props

    return (
        <form className="todo__form"
        onSubmit={(event) => event.preventDefault()}>
           
        <Field
  id="search-task"
  label="Search task"
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
/>
      </form>
    )
}


export default SearchTaskForm