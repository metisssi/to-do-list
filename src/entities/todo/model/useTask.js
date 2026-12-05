import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import tasksApi from "@/shared/api/tasks"

const useTasks = () => {
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [tasks, setTasks] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [appearingTaskId, setApearingTaskId] = useState(null)
  const [disappearingTaskId, setDisappearingTaskId] = useState(null)    


  const newTaskInputRef = useRef(null)

  useEffect(() => {
    newTaskInputRef.current?.focus()
    tasksApi.getAll().then(setTasks)
  }, [])

  const deleteAllTasks = useCallback(() => {
    const isConfirmed = confirm('Are you sure you want to delete all?')

    if (isConfirmed) {
      tasksApi.deleteAll(tasks).then(() => setTasks([]))
    }
  }, [tasks])

const deleteTask = useCallback((taskId) => {
  tasksApi.delete(taskId).then(() => {
    setDisappearingTaskId(taskId)

    setTimeout(() => {
      setTasks((prevTasks) => prevTasks.filter(({ id }) => id !== taskId))
      setDisappearingTaskId(null)
    }, 400)
  })
}, [])

  const toggleTaskComplete = useCallback((taskId, isDone) => {
    tasksApi.toggleTaskComplete(taskId, isDone).then((response) => {
      if (response.ok) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task.id === taskId ? { ...task, isDone } : task
          )
        )
      }
    })
  }, [])

  const addTask = useCallback((title) => {
    const newTask = { title, isDone: false }

    tasksApi.add(newTask).then((addedTask) => {
      setTasks((prevTasks) => [...prevTasks, addedTask])
      setNewTaskTitle('')
      setSearchQuery('')
      newTaskInputRef.current?.focus()
      setApearingTaskId(addedTask.id)
      setTimeout(() => {
        setApearingTaskId(null)
      }, 400)
    })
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
    newTaskTitle,
    setNewTaskTitle,
    newTaskInputRef,
    addTask,
    disappearingTaskId,
    appearingTaskId
  }
}

export default useTasks