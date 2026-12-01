  import { useCallback, useEffect, useRef, useState, useMemo  } from "react"
  import AddTaskForm from "./AddTaskForm"
  import SearchTaskForm from "./SearchTaskForm"
  import ToDoInfo from "./ToDoInfo"
  import ToDoList from "./ToDoList"
  import Button from './Button'



  const Todo = () => {

  

    const [tasks, setTasks] = useState(() => {
      const savedTasks = localStorage.getItem('tasks')

      if (savedTasks) {
        return JSON.parse(savedTasks)
      }

      return [
        { id: 'task1', title: 'Buy milk', isDone: false },
        { id: 'task2', title: 'Pet a cat', isDone: true },
      ]
    })

    const [searchQuery, setSearchQuery] = useState('')
    const newTaskInputRef = useRef(null)
    const firstIncompleteTaskRef= useRef(null)
    const firstIncompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id

    useEffect(() => {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])


    useEffect(() => {
      newTaskInputRef.current.focus()
    }, [])


    const deleteAllTasks = useCallback(() => {
      isConfrimed = confirm('Are you sure u want to delete all')

      if(isConfrimed){
        setTasks([])
      }
    
    }, [])


    const deleteTask = useCallback((taskId) => {
      setTasks(tasks.filter(({ id }) => id !== taskId))
    }, [tasks])  

    const toggleTaskComplete = useCallback((taskId, isDone) => {
      setTasks(
        tasks.map((task) =>
          task.id === taskId ? { ...task, isDone } : task
        )
      )
    }, [tasks]
)
 const addTask = useCallback(() => {
  const input = newTaskInputRef.current
  if (!input) return

  const newTaskTitle = input.value.trim()

  if (newTaskTitle.length > 0) {
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: crypto?.randomUUID?.() ?? Date.now().toString(),
        title: newTaskTitle,
        isDone: false,
      },
    ])
    setSearchQuery('')
    input.value = ''
    input.focus()
  }
}, [])

    const filteredTasks = useMemo(() => {

      const clearSearchQuery = searchQuery.trim().toLowerCase()

      return clearSearchQuery.length > 0
        ? tasks.filter(({ title }) =>
            title.toLowerCase().includes(clearSearchQuery)
          )
        : null
    }, [ searchQuery, tasks ])

    const doneTasks = useMemo(() => {
      return tasks.filter(({ isDone }) => isDone).length
    }, [tasks])

    return (
      <div className="todo">
        <h1 className="todo__title">To Do List</h1>
        <AddTaskForm addTask={addTask}
        // newTaskTitle={newTaskTitle}
        // setNewTaskTitle={setNewTaskTitle}
        newTaskInputRef={newTaskInputRef} />
        <SearchTaskForm
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <ToDoInfo
          total={tasks.length}
          done={doneTasks}
          onDeleteAllButtonClick={deleteAllTasks}
        />
        <Button
    onClick={() => {
      console.log('ref:', firstIncompleteTaskRef.current)
      firstIncompleteTaskRef.current?.scrollIntoView({ behavior: 'smooth' })
    }}
  >
    Show first incomplete task
  </Button>
        <ToDoList
          tasks={tasks}
          filteredTasks={filteredTasks}
          firstIncompleteTaskRef={firstIncompleteTaskRef}
          firstIncompleteTaskId={firstIncompleteTaskId}
          onDeleteTaskButtonClick={deleteTask}
          onTaskCompleteChange={toggleTaskComplete}
        />
      </div>
    )
  }

  export default Todo