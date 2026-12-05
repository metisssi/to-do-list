import Router from './routing/Router'
import TaskPage from '@/Pages/TaskPage/TaskPage'
import TasksPage from '@/Pages/TasksPage/TasksPage'
import './styles' 
  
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