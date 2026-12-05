import { useEffect, useState } from "react"
import tasksApi from "@/shared/api/tasks"


const TaskPage = ({ params }) => {
  const taskId = params.id

  const [task, setTask] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    setHasError(false)

    tasksApi
      .getById(taskId)
      .then((taskData) => {
        setTask(taskData)
      })
      .catch((error) => {
        console.error(error)
        setHasError(true)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [taskId])

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (hasError) {
    return <div>Task not found</div>
  }

  return (
    <div>
      <h1>{task.title}</h1>
      <p>{task.isDone ? 'task complete' : 'task is not complete'}</p>
    </div>
  )
}

export default TaskPage