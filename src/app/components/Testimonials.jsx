"use client";
import styles from "../page.module.css";
import { FaUserCircle } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Johana",
      role: "Designation",
      text: "Nulla cursus luctus magna nec laoreet. Cras sem tellus, finibus eget lorem quis, pulvinar posuere urna. Nunc pharetra magna elit, ut volutpat purus bibendum eget.",
    },
    {
      name: "Jason",
      role: "Designation",
      text: "Nulla cursus luctus magna nec laoreet. Cras sem tellus, finibus eget lorem quis, pulvinar posuere urna. Nunc pharetra magna elit, ut volutpat purus bibendum eget.",
    },
    {
      name: "Arko",
      role: "Designation",
      text: "Nulla cursus luctus magna nec laoreet. Cras sem tellus, finibus eget lorem quis, pulvinar posuere urna. Nunc pharetra magna elit, ut volutpat purus bibendum eget.",
    },
  ];

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.wrapper}>
        <h5 className={styles.subTitle}>Testimonials</h5>
        <h2 className={styles.mainTitle}>Best Rated Of Our Clients</h2>

        <div className={styles.cards}>
          {testimonials.map((t, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.message}>{t.text}</p>
              <div className={styles.clientInfo}>
                <FaUserCircle className={styles.clientIcon} />
                <div>
                  <h4 className={styles.clientName}>{t.name}</h4>
                  <p className={styles.clientRole}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
