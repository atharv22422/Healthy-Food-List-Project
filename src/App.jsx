import ListHeading from "./components/ListHeading";
import ErrorMessage from "./components/ErrorMessage";
import EnterItem from "./components/EnterItem";
import ListContainer from "./components/ListItems";
import ItemsCompleted from "./components/ItemsCompleted";
import styles from "./App.module.css";
import { useState } from "react";

function App() {
  // let FoodItems = ["dry fruits", "milk", "salad"];
  // let FoodItems = [];

  const [FoodItems, setFoodItems] = useState([
    "dry fruits",
    "milk",
    "salad",
    "slice",
    "soda",
  ]);
  const [newItem, setNewItem] = useState("");

  const OnInputChange = (e) => {
    setNewItem(e.target.value);
  };

  const OnKeyChange = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      OnAddButtonClicked();
    }
  };

  const OnAddButtonClicked = () => {
    if (newItem.trim() === "") return;

    setFoodItems([...FoodItems, newItem]);
    setNewItem("");
  };

  const [completedItems, setCompletedItems] = useState([]);

  const onDeleteButtonClicked = (itemToDelete) => {
    setFoodItems(FoodItems.filter((item) => item !== itemToDelete));
    setCompletedItems([...completedItems, itemToDelete]);
  };

  return (
    <>
      <div className={styles.hello}>
        <ListHeading></ListHeading>
        <EnterItem
          handleOnAddButtonClicked={OnAddButtonClicked}
          handleOnInputChange={OnInputChange}
          handleOnKeyChange={OnKeyChange}
          newItem={newItem}
        />
        <hr />
        <div className={styles.incomplete}>
          <ErrorMessage FoodItems={FoodItems}></ErrorMessage>
          <ListContainer
            FoodItems={FoodItems}
            handleDeleteOnButtonClicked={onDeleteButtonClicked}
          ></ListContainer>
        </div>
        <hr />
        <div className={styles.complete}>
          <ItemsCompleted completedItems={completedItems} />
        </div>
      </div>
    </>
  );
}

export default App;
