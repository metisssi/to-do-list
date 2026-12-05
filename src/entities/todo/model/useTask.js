import { useCallback, useEffect, useMemo, useRef, useState, useReducer } from "react"
import tasksApi from "@/shared/api/tasks"


const tasksReducer = (state, action) => {
  switch(action.type) {
    case 'SET_ALL': {
      return Array.isArray(action.tasks) ? action.tasks : state
    }
    case 'ADD': {
      return [...state, action.task]
    }
    case 'TOGGLE_COMPLETE': {
      const {id, isDone} = action

      return state.map((task) => {
        return task.id === id ? {...task, isDone} : task
      })
    }
    case 'DELETE': {
      return state.filter((task) => task.id !== action.id)
    }
    case 'DELETE_ALL': {
      return []
    }
    default: {
      return state
    }

  }
}


const useTasks = () => {
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const [tasks, dispatch] = useReducer(tasksReducer, [])

  const [searchQuery, setSearchQuery] = useState('')
  const [appearingTaskId, setApearingTaskId] = useState(null)
  const [disappearingTaskId, setDisappearingTaskId] = useState(null)    


 const newTaskInputRef = useRef(null)

  useEffect(() => {
    newTaskInputRef.current?.focus()
    tasksApi.getAll()
    .then((serverTasks) => dispatch({ type: 'SET_ALL', tasks: serverTasks }))
  }, [])

  const deleteAllTasks = useCallback(() => {
    const isConfirmed = confirm('Are you sure you want to delete all?')

    if (isConfirmed) {
      tasksApi.deleteAll(tasks).then(() => dispatch({ type: "DELETE_ALL"}))
    }
  }, [tasks])

const deleteTask = useCallback((taskId) => {
  tasksApi.delete(taskId).then(() => {
    setDisappearingTaskId(taskId)

    setTimeout(() => {
      dispatch({ type: 'DELETE', id: taskId})
      setDisappearingTaskId(null)
    }, 400)
  })
}, [])

  const toggleTaskComplete = useCallback((taskId, isDone) => {
  tasksApi.toggleTaskComplete(taskId, isDone).then((response) => {
    if (response.ok) {
      dispatch({ type: 'TOGGLE_COMPLETE', id: taskId, isDone })
    }
  })
}, [])

  const addTask = useCallback((title) => {
    const newTask = { title, isDone: false }

    tasksApi.add(newTask).then((addedTask) => {
      dispatch({ type: 'ADD', task: addedTask })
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