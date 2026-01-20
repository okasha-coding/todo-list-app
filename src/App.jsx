import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import Item from "./components/Item";
import styles from "./App.module.css";
import { useReducer, useState } from "react";
import WelcomeMsg from "./components/welcome";
import { TodoItemsContext } from "./store/todo-item-store";

const todoItemsReducer = (currTodoItems, action) => {
  let newTodoItems = currTodoItems;
  if (action.type === "NEW_ITEM") {
    newTodoItems = [
      ...currTodoItems,
      {
        name: action.payload.itemName,
        dueDate: action.payload.itemDueDate,
      },
    ];
    return newTodoItems;
  } else if (action.type === "DELETE_ITEM") {
    newTodoItems = currTodoItems.filter((item) => item.name !== action.payload.itemName);
  }
  return [];
};

function App() {
  // let initialTodoItems = [
  //   {
  //     name: "Buy Milk",
  //     dueDate: "29/11/2025",
  //   },
  //   {
  //     name: "Go to college",
  //     dueDate: "29/11/2025",
  //   },
  //   {
  //     name: "Go to uni",
  //     dueDate: "29/11/2025",
  //   },
  // ];

  // const [todoItems, setTodoItems] = useState([]);
  const [todoItems, dispatchTodoItems] = useReducer(todoItemsReducer, []);

  const addNewItem = (itemName, itemDueDate) => {
    const newItemAction = {
      type: "NEW_ITEM",
      payload: {
        itemName,
        itemDueDate,
      },
    };
    dispatchTodoItems(newItemAction);
  };
  const deleteItem = (todoItemName) => {
    const deleteItemAction = {
      type: "DELETE_ITEM",
      payload: {
        itemName: todoItemName,
      },
    };
    dispatchTodoItems(deleteItemAction);
  };

  const defaultTodoItems = [
    {
      name: "buy ghee",
      dueDate: "10/11/25",
    },
  ];

  return (
    <TodoItemsContext.Provider
      value={{
        todoItems: todoItems,
        addNewItem: addNewItem,
        deleteItem: deleteItem,
      }}
    >
      <center className="todo-container">
        <AppName />
        <AddTodo />
        <WelcomeMsg />
        <Item />
      </center>
    </TodoItemsContext.Provider>
  );
}

export default App;
