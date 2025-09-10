import styles from "../page.module.css";

const Provide = () => {
  const services = [
    {
      id: 1,
      title: "Siding Corner",
      desc: "Aenean eget bibendum nibh, non convallis justo. Ut tempor quis augue eu rutrum.",
      img: "hero.jpg",
    },
    {
      id: 2,
      title: "Roof Repairing",
      desc: "Aenean eget bibendum nibh, non convallis justo. Ut tempor quis augue eu rutrum.",
      img: "rfafe.jpg",
    },
    {
      id: 3,
      title: "Roof Renovation",
      desc: "Aenean eget bibendum nibh, non convallis justo. Ut tempor quis augue eu rutrum.",
      img: "/a.jpg",
    },
  ];

  return (
    <section className={styles.provide}>
      <p className={styles.subheading}>What We Provide?</p>
      <h2 className={styles.heading}>
        You Have Complete Control Over Your Roof And The Savings.
      </h2>

      <div className={styles.grid}>
        {services.map((service) => (
          <div
            key={service.id}
            className={styles.card}
            style={{ backgroundImage: `url(${service.img})`, backgroundPosition: `100%` }}
          >
            <div className={styles.overlay}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="#" className={styles.link}>
                Learn more
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Provide;
