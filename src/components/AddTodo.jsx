import { TodoItemsContext } from "../store/todo-item-store";
import { useState, useContext } from "react";
import styles from "./AddTodo.module.css";

function AddTodo() {
  const {addNewItem} = useContext(TodoItemsContext);
  const [todoName, setTodoName] = useState();
  const [dueDate, setDueDate] = useState();

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };
  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleAddButtonClicked = () => {
    addNewItem(todoName, dueDate);
    setDueDate("");
    setTodoName("");
  };

  return (
    <div className="container text-center">
      <div className={`row ${styles.kgRow}`}>
        <div className="col-6">
          <input
            className={styles.input}
            type="text"
            placeholder="Enter Todo here"
            onChange={handleNameChange}
            value={todoName}
          />
        </div>
        <div className="col-4">
          <input type="date" onChange={handleDateChange} value={dueDate} />
        </div>
        <div className="col-2">
          <button
            onClick={handleAddButtonClicked}
            type="button"
            className={`btn btn-success ${styles.kgButton}`}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTodo;
