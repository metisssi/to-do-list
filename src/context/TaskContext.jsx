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
    newTaskTitle,
    setNewTaskTitle,
    newTaskInputRef,
    addTask,
    disappearingTaskId,
    appearingTaskId
  } = useTasks()

  const { firstIncompleteTaskRef, firstIncompleteTaskId } =
    useIncompleteTaskScroll(tasks)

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
      newTaskTitle,
      setNewTaskTitle,
      newTaskInputRef,
      addTask,
      disappearingTaskId,
      appearingTaskId
    }),
    [
      tasks,
      filteredTasks,
      firstIncompleteTaskRef,
      firstIncompleteTaskId,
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
    ]
  )

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}