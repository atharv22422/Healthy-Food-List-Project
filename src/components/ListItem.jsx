import styles from "./ListItem.module.css";

function ListItem({ items, handleDeleteOnButtonClicked }) {
  return (
    <>
      <li className={`${styles.ItemRow} list-group-item`}>
        <span className={styles.kgItem}> {items}</span>
        <button
          className={styles.buttons}
          onClick={() => handleDeleteOnButtonClicked(items)}
        >
          Done
        </button>
      </li>
    </>
  );
}

export default ListItem;
