"use client";
import styles from "../page.module.css";
import { FaClock, FaTools, FaUserCheck, FaHandshake } from "react-icons/fa";

export default function ChooseUS() {
  return (
    <section className={styles.chooseUs}>
      <div className={styles.container}>
        {/* Left Side - Image */}
        <div className={styles.imageSection}>
          <div className={styles.overlay}>
            <button className={styles.playButton}>▶</button>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className={styles.content}>
          <h5 className={styles.subHeading}>Why Choose Us?</h5>
          <h2 className={styles.heading}>Keep Calm & Roof On!</h2>
          <p className={styles.text}>
            Quisque luctus diam lacus, sed maximus turpis consequat non. Nullam
            finibus massa eu ipsum consectetur facilisis. Ut ornare condimentum
            nisi eget fringilla. Praesent tristique augue mauris, eget congue
            orci lobortis sit amet. Proin vel volutpat nunc.
          </p>

          <div className={styles.features}>
            <div className={styles.featureBox}>
              <FaClock className={styles.icon} />
              <span>24/7 Support</span>
            </div>
            <div className={styles.featureBox}>
              <FaTools className={styles.icon} />
              <span>Experienced</span>
            </div>
            <div className={styles.featureBox}>
              <FaUserCheck className={styles.icon} />
              <span>Certified Worker</span>
            </div>
            <div className={styles.featureBox}>
              <FaHandshake className={styles.icon} />
              <span>Trusted Company</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
