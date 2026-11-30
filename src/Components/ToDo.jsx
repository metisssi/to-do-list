import { useEffect, useState } from "react"
import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import ToDoInfo from "./ToDoInfo"
import ToDoList from "./ToDoList"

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
  const [newTaskTitle, setNewTaskTitle] = useState('')


  const [searchQuery, setSearchQuery ] = useState('')
  const deleteAllTasks = () => {
    setTasks([])
  }

  const deleteTask = (taskId) => {
    console.log(`Delete task with id: ${taskId}`)
  }

  const toggleTaskComplete = (taskId, isDone) => {
    console.log(`Task ${taskId} ${isDone ? 'done' : 'not done'}`)
  }

  useEffect[() => {
    localStorage.getItem('tasks')
  }]
  const addTask = () => {
    if (newTaskTitle.trim().length > 0) {
      const newTask = {
        id: crypto?.randomUUID?.() ?? Date.now().toString(),
        title: newTaskTitle,
        isDone: false,
      }
      setTasks([...tasks, newTask])
      setNewTaskTitle('')
      setSearchQuery('')
    }
  }


   useEffect[() => {
    localStorage.getItem('tasks')
  }]

  const clearSearchQuery = searchQuery.trim().toLowerCase()


   const filteredTasks = clearSearchQuery.length > 0 
   ? tasks.filter(({ title }) => title.toLowerCase().includes(clearSearchQuery))
  : null;

  return (  
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm
        addTask={addTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
      />
      <SearchTaskForm
  searchQuery={searchQuery}
  setSearchQuery={setSearchQuery}
/>
      <ToDoInfo
        total={tasks.length}
        setSearchQuery={setSearchQuery}
        done={tasks.filter(({ isDone }) => isDone).length}
        onDeleteAllButtonClick={deleteAllTasks}
      />
      <ToDoList
        tasks={tasks}
        filteredTasks={filteredTasks}
        onDeleteTaskButtonClick={deleteTask}
        onTaskCompleteChange={toggleTaskComplete}
      />
    </div>
  )
}

export default Todo