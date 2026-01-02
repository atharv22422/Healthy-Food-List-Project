import ListItem from "./ListItem";
import styles from "./ListItems.module.css";

function ListContainer({ FoodItems, handleDeleteOnButtonClicked }) {
  return (
    <ul className={`${styles.style} list-group`}>
      {FoodItems.map((items, index) => (
        <ListItem
          key={index}
          items={items}
          handleDeleteOnButtonClicked={handleDeleteOnButtonClicked}
        />
      ))}
    </ul>
  );
}

export default ListContainer;
