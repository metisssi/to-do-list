
import ToDo from "./Components/ToDo"
import { TasksProvider } from "./context/TaskContext"

const App = () => {

 
  return (
  
   <TasksProvider>
    <ToDo/>
   </TasksProvider>

    
  )

}

export default App