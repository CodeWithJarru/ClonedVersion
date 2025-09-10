import React from 'react';
import styles from '../page.module.css';

const RFAFE = () => {
  return (
    <div className={styles.req}>
        <h2 className={styles.heading}>Request For A Free Estimate</h2>
        <form className={styles.reqContent}>

      <div className={styles.fs}>
        <input className={styles.input} type="text" name="name" id="name" placeholder='Name' />
        <input className={styles.input} type="text" name="address" id="address" placeholder='Address' />
        <input className={styles.input} type="text" name="email" id="email" placeholder='Email' />
      </div>
      <div className={styles.fs}>
        <input className={styles.input} type="text" name="time" id="time" placeholder='--:-- --' />
        <input className={styles.input} type="text" name="month" id="month" placeholder='mm/dd/yyyy' />
        <button className={styles.btn}>Send Request</button>
      </div>
        </form>
        <span className={styles.h}>"We won't spam you, we promise. Customer satisfaction is our priority"</span>
    </div>
  )
}

export default RFAFE
