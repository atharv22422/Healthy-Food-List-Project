import styles from "./ItemsCompleted.module.css";

function ItemsCompleted({ completedItems }) {
  return (
    <div className={styles.completed}>
      {completedItems.map((item, index) => (
        <li key={index} className={`${styles.ItemRow} list-group-item`}>
          <span className={styles.kgItem}> {item}</span>
          <span className={styles.completedLabel}>Completed</span>
        </li>
      ))}
    </div>
  );
}

export default ItemsCompleted;
