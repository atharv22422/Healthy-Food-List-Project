import styles from "./ErrorMessage.module.css";
function ErrorMessage({ FoodItems }) {
  return (
    <>
      {FoodItems.length === 0 ? (
        <h2 className={styles.styling}>please Create diet list</h2>
      ) : null}
    </>
  );
}

export default ErrorMessage;
