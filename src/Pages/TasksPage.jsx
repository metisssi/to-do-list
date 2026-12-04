import {TasksProvider} from '../context/TaskContext'
import Todo from '../Components/ToDo/ToDo'

const TasksPage = () => {
    return (
        <TasksProvider> 
            <Todo />
        </TasksProvider>
    )
}

export default TasksPage