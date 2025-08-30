import Todo from './Todo'
import styles from './TodoList.module.css'

function TodoList({ todos, deleteTodo, toogleTodo }) {
  return (
    <div className={styles.toListContainer}>
      {!todos.length ? (
        <h2>TodoList is empty</h2>
      ) : (
        todos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toogleTodo={toogleTodo}
          />
        ))
      )}
    </div>
  )
}

export default TodoList
