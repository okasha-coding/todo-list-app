import { TodoItemsContext } from "../store/todo-item-store";
import { useContext } from "react";

const WelcomeMsg = () => {
  const { todoItems } = useContext(TodoItemsContext);

  return todoItems.length === 0 && <p>Enjoy your day</p>;
};

export default WelcomeMsg;
