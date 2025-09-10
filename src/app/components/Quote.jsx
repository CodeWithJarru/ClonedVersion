import React from 'react';
import styles from "../page.module.css";

function Quote() {
  return (
    <div className={styles.hero}>
        <div className={styles.heroContent}>
            <h2 className={styles.heading}>Quit Stressing And Get In Touch With One Of Our Reliable Roofing Exprerts</h2>
            <p className={styles.para}>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button className={styles.btn}>Contact Us</button>
        </div>
    </div>
  )
}

export default Quote
