import { createContext, useMemo } from "react"
import useTasks from "../hooks/useTask"
import useIncompleteTaskScroll from "../hooks/useIncompleteTaskScroll"
export const TasksContext = createContext(null)

export const TasksProvider = ({ children }) => {
  const {
    tasks,
    filteredTasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    searchQuery,
    setSearchQuery,
    newTaskInputRef,
    addTask,
  } = useTasks()

  const { firstIncompleteTaskRef, firstIncompleteTaskId } =
    useIncompleteTaskScroll(
        
    )

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      firstIncompleteTaskRef,
      firstIncompleteTaskId,
      deleteTask,
      deleteAllTasks,
      toggleTaskComplete,
      searchQuery,
      setSearchQuery,
      newTaskInputRef,
      addTask,
    }),
    [
      tasks,
      filteredTasks,
      firstIncompleteTaskId,
      deleteTask,
      deleteAllTasks,
      toggleTaskComplete,
      searchQuery,
      addTask,
    ]
  )

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}