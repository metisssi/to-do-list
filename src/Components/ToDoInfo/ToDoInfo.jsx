import { memo, useContext, useMemo } from 'react'
import { TasksContext } from '../../context/TaskContext'

const ToDoInfo = (props) => {
  const {styles} = props
  
  const { tasks, deleteAllTasks } = useContext(TasksContext)

  const total = tasks.length

  const done = useMemo(() => {
    return tasks.filter(({ isDone }) => isDone).length
  }, [tasks])

  return (
    <div className={styles.info}>
      <div className={styles.totalTasks}>
        Done {done} from {total}
      </div>
      <button
        className={styles.deleteAlButton}
        type="button"
        onClick={deleteAllTasks}
      >
        Delete all
      </button>
    </div>
  )
}

export default memo(ToDoInfo)