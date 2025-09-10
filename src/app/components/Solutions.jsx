import styles from "../page.module.css";

const Solutions = () => {
  return (
    <section className={styles.solutions}>
      <div className={styles.left}>
        <p className={styles.subheading}>Our Solutions</p>
        <h2 className={styles.heading}>
          Providing Calmness Using <br /> Roofing And Weatherproofing
        </h2>
        <p className={styles.text}>
          Quisque luctus diam lacus, sed maximus turpis consequat non. Nullam
          finibus massa eu ipsum consectetur facilisis. Ut ornare condimentum
          nisi eget fringilla. Praesent tristique augue mauris, eget congue orci
          lobortis sit amet. Proin vel volutpat nunc.
        </p>
      </div>

      <div className={styles.right}>
        <div className={styles.card}>
          <div className={styles.icon}>🏢</div>
          <h3>Commercial Roofing</h3>
          <p>
            Aliquam condimentum sem arcu, id varius odio fermentum sed. Quisque
            eget libero.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.icon}>🏠</div>
          <h3>Residential Roofing</h3>
          <p>
            Vivamus maximus porttitor dolor, et tempus tellus blandit vel.
            Vivamus urna nunc.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.icon}>🏭</div>
          <h3>Industrial Roofing</h3>
          <p>
            Aenean eget bibendum nibh, non convallis justo. Ut tempor quis augue
            eu rutrum.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.icon}>🏘️</div>
          <h3>Multipurpose Roofing</h3>
          <p>
            Vestibulum gravida risus quis purus vulputate molestie. Vivamus
            tempus laoreet lobortis.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
