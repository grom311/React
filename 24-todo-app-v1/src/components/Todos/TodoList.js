import Todo from './Todo'
import styles from './TodoList.module.css'

function TodoList({ todos, deleteTodo }) {
  return (
    <div className={styles.toListContainer}>
      {!todos.length ? (
        <h2>TodoList is empty</h2>
      ) : (
        todos.map((todo, index) => (
          <Todo key={index} todo={todo} deleteTodo={deleteTodo} index={index} />
        ))
      )}
    </div>
  )
}

export default TodoList
