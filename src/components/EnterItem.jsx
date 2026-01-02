import styles from "./EnterItem.module.css";

function EnterItem({
  handleOnAddButtonClicked,
  handleOnInputChange,
  handleOnKeyChange,
  newItem,
}) {
  return (
    <>
      <div className={styles.displayContainer}>
        <input
          className={styles.display}
          type="text"
          placeholder="Enter any item"
          value={newItem}
          onChange={handleOnInputChange}
          onKeyDown={handleOnKeyChange}
        />
        <button className={styles.buttons} onClick={handleOnAddButtonClicked}>
          Add
        </button>
      </div>
    </>
  );
}

export default EnterItem;
