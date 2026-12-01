import { memo } from 'react'

const ToDoInfo = ({ total, done, 
  onDeleteAllButtonClick } ) => {
  

  return (
    <div className="todo__info">
      <div className="todo__total-tasks">
        Done {done} from {total}
      </div>
      <button
        className="todo__delete-all-button"
        type="button"
        onClick={onDeleteAllButtonClick}
      >
        Delete all
      </button>
    </div>
  )
}

export default memo(ToDoInfo)