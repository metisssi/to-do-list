import { useRef } from "react"

const useIncompleteTaskScroll = (tasks = []) => {
  const firstIncompleteTaskRef = useRef(null)
  const firstIncompleteTaskId = Array.isArray(tasks)
    ? tasks.find(({ isDone }) => !isDone)?.id
    : undefined

  return {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
  }
}

export default useIncompleteTaskScroll