import {TasksProvider} from '../context/TaskContext'
import Todo from '../Components/ToDo'

const TasksPage = () => {
    return (
        <TasksProvider> 
            <Todo />
        </TasksProvider>
    )
}

export default TasksPage