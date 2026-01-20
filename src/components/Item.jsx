import TodoItem from "./TodoItem";
import styles from "./Item.module.css";
import { TodoItemsContext } from "../store/todo-item-store";
import { useContext } from "react";
const Item = ({ onDeleteClick }) => {
  const { todoItems} = useContext(TodoItemsContext);
  return (
    <>
      <div className={styles.itemsContainer}>
        {todoItems.map((item) => (
          <TodoItem
            todoName={item.name}
            todoDate={item.dueDate}

          ></TodoItem>
        ))}
      </div>
    </>
  );
};

export default Item;
