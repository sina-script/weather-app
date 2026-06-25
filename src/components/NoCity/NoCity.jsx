import styles from "./NoCity.module.css";

function NoCity({closeModal}) {
  return (
    <div className={styles.modalScreen}>
        <img src="./public/cancel.png" alt="modal icon" />
        <h4>شهر مورد نظر شما یافت نشد</h4>
        <button className={styles.closeButton} onClick={()=>closeModal()}>بازگشت</button>
    </div>
  )
}

export default NoCity