const useTaskLocalStorage = () => {
    const savedTasks = localStorage.getItem('tasks')


    const saveTasks = (task) => {
        localStorage.setItem('tasks', JSON.stringify(task))
    }

    return {
        savedTasks: savedTasks ? JSON.parse(savedTasks) : null,
        saveTasks
    }
}

export default useTaskLocalStorage