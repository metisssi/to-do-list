import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import useTaskLocalStorage from "./useTaskLocalStorage"


const useTasks = () => {

    const { savedTasks, saveTasks } = useTaskLocalStorage()

    const [tasks, setTasks] = useState(( savedTasks ?? [
         { id: 'task1', title: 'Buy milk', isDone: false },
      { id: 'task2', title: 'Pet a cat', isDone: true },
    ]))

  const [searchQuery, setSearchQuery] = useState('')
  const newTaskInputRef = useRef(null)
 

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  useEffect(() => {
    newTaskInputRef.current?.focus()
  }, [])

  const deleteAllTasks = useCallback(() => {
    const isConfirmed = confirm('Are you sure you want to delete all?')

    if (isConfirmed) {
      setTasks([])
    }
  }, [])

  const deleteTask = useCallback((taskId) => {
    setTasks((prevTasks) => prevTasks.filter(({ id }) => id !== taskId))
  }, [])

  const toggleTaskComplete = useCallback((taskId, isDone) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, isDone } : task
      )
    )
  }, [])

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
  }, [searchQuery, tasks])


  
  return {
  tasks,
  filteredTasks,
  deleteTask,
  deleteAllTasks,
  toggleTaskComplete,
  searchQuery,
  setSearchQuery,
  newTaskInputRef,
  addTask,
}
}

export default useTasks