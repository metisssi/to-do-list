import Router from './Router'
import TaskPage from './Pages/TaskPage'
import TasksPage from './Pages/TasksPage'

  
const App = () => {
  const routes = {
    '/': TasksPage,
    '/tasks/:id': TaskPage,
    '*': () => <div>404 Page Not Found</div>
  }
 
  return (
  
    <Router routes={routes} />
  ) 

}

export default App