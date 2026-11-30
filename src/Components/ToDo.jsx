import { useEffect, useRef, useState } from "react"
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


  const deleteAllTasks = () => {
    setTasks([])
  }

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(({ id }) => id !== taskId))
  }

  const toggleTaskComplete = (taskId, isDone) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, isDone } : task
      )
    )
  }

const addTask = () => {
  const input = newTaskInputRef.current
  if (!input) return

  const newTaskTitle = input.value

  if (newTaskTitle.trim().length > 0) {
    setTasks([
      ...tasks,
      {
        id: crypto?.randomUUID?.() ?? Date.now().toString(),
        title: newTaskTitle.trim(),
        isDone: false,
      },
    ])
    setSearchQuery('')
    input.value = ''
    input.focus()
  }
}
  const clearSearchQuery = searchQuery.trim().toLowerCase()

  const filteredTasks =
    clearSearchQuery.length > 0
      ? tasks.filter(({ title }) =>
          title.toLowerCase().includes(clearSearchQuery)
        )
      : null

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
        done={tasks.filter(({ isDone }) => isDone).length}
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