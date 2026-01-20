import styles from "./TodoItem.module.css";
import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-item-store";
function TodoItem({ todoName, todoDate}) {
    const {deleteItem} = useContext(TodoItemsContext);
  return (
    <div class="container">
      <div className={`row ${styles.kgRow}`}>
        <div class="col-6">{todoName}</div>
        <div class="col-4">{todoDate}</div>
        <div class="col-2">
          <button type="button" className={`btn btn-danger ${styles.kgButton}
          `}
          onClick={()=> deleteItem(todoName)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
